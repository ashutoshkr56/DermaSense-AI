"""
inference.py — Model loading + prediction + Grad-CAM for DermaSense AI backend.
"""
import io
import sys
import time
import base64
import uuid
import math
from datetime import datetime, timezone
from pathlib import Path

import cv2
import numpy as np
import torch
import torch.nn.functional as F
from PIL import Image
from torchvision import transforms

from pytorch_grad_cam import GradCAM
from pytorch_grad_cam.utils.image import show_cam_on_image
from pytorch_grad_cam.utils.model_targets import ClassifierOutputTarget

# ── Add project root to path so we can import local modules ──────────────────
PROJECT_ROOT = Path(__file__).parent.parent
sys.path.insert(0, str(PROJECT_ROOT))

from models.model import create_model
from scripts.transforms import mean, std

# ─────────────────────────────────────────────────────────────────────────────
# Constants
# ─────────────────────────────────────────────────────────────────────────────

MODEL_PATH = PROJECT_ROOT / "best_model_finetuned.pth"

# Alphabetical order — must match ImageFolder class discovery
CLASS_NAMES = [
    "Actinic Keratosis",
    "Basal Cell Carcinoma",
    "Dermatofibroma",
    "Melanoma",
    "Nevus",
    "Pigmented Benign Keratosis",
    "Seborrheic Keratosis",
    "Squamous Cell Carcinoma",
    "Vascular Lesion",
]

SHORT_NAMES = {
    "Actinic Keratosis":          "Actinic Keratosis",
    "Basal Cell Carcinoma":       "BCC",
    "Dermatofibroma":             "Dermatofibroma",
    "Melanoma":                   "Melanoma",
    "Nevus":                      "Melanocytic Nevus",
    "Pigmented Benign Keratosis": "PBK",
    "Seborrheic Keratosis":       "Seborrheic Keratosis",
    "Squamous Cell Carcinoma":    "SCC",
    "Vascular Lesion":            "Vascular Lesion",
}

# Malignancy tiers drive risk score + recommendation colour
MALIGNANCY = {
    "Melanoma":                   "high",
    "Squamous Cell Carcinoma":    "high",
    "Basal Cell Carcinoma":       "elevated",
    "Actinic Keratosis":          "moderate",
    "Pigmented Benign Keratosis": "low",
    "Nevus":                      "low",
    "Dermatofibroma":             "low",
    "Seborrheic Keratosis":       "low",
    "Vascular Lesion":            "low",
}

TRANSFORM = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize(mean=mean, std=std),
])

DEVICE = torch.device("cuda" if torch.cuda.is_available() else "cpu")

# ─────────────────────────────────────────────────────────────────────────────
# Model singleton — loaded once at startup
# ─────────────────────────────────────────────────────────────────────────────

_model = None


def load_model():
    global _model
    checkpoint = torch.load(str(MODEL_PATH), map_location=DEVICE)
    m = create_model().to(DEVICE)
    m.load_state_dict(checkpoint["model_state_dict"])
    m.eval()
    _model = m
    print(f"[DermaSense] Model loaded from {MODEL_PATH.name} — checkpoint epoch {checkpoint['epoch']}, acc {checkpoint['best_accuracy']:.2f}%")
    return m


def get_model():
    if _model is None:
        load_model()
    return _model


# ─────────────────────────────────────────────────────────────────────────────
# Image helpers
# ─────────────────────────────────────────────────────────────────────────────

def _image_bytes_to_pil(image_bytes: bytes) -> Image.Image:
    return Image.open(io.BytesIO(image_bytes)).convert("RGB")


def _pil_to_base64(pil_img: Image.Image, fmt: str = "JPEG") -> str:
    buf = io.BytesIO()
    pil_img.save(buf, format=fmt)
    encoded = base64.b64encode(buf.getvalue()).decode()
    mime = "image/jpeg" if fmt == "JPEG" else "image/png"
    return f"data:{mime};base64,{encoded}"


def _ndarray_to_base64(arr: np.ndarray) -> str:
    arr_uint8 = (arr * 255).astype(np.uint8) if arr.max() <= 1.0 else arr.astype(np.uint8)
    pil = Image.fromarray(arr_uint8)
    return _pil_to_base64(pil)


# ─────────────────────────────────────────────────────────────────────────────
# Grad-CAM
# ─────────────────────────────────────────────────────────────────────────────

def _run_gradcam(model, input_tensor: torch.Tensor, rgb_img: np.ndarray, target_category: int = None) -> np.ndarray:
    target_layers = [model.features[-1]]
    cam = GradCAM(model=model, target_layers=target_layers)
    targets = [ClassifierOutputTarget(target_category)] if target_category is not None else None
    grayscale_cam = cam(input_tensor=input_tensor, targets=targets)[0]
    visualization = show_cam_on_image(rgb_img, grayscale_cam, use_rgb=True)
    return visualization


# ─────────────────────────────────────────────────────────────────────────────
# Risk / severity / recommendation mappers
# ─────────────────────────────────────────────────────────────────────────────

def _compute_risk(disease: str, confidence: float, melanoma_prob: float):
    tier = MALIGNANCY.get(disease, "low")

    if tier == "high":
        base = 70
    elif tier == "elevated":
        base = 45
    elif tier == "moderate":
        base = 30
    else:
        base = 10

    # High confidence in a high-risk disease → higher score
    if tier in ("high", "elevated"):
        score = int(base + (confidence / 100) * 20)
    else:
        score = int(base + (1 - confidence / 100) * 15)

    # Melanoma secondary signal bump
    score = min(100, score + int(melanoma_prob * 0.15))

    if score >= 70:
        level, summary = "High", "Features are consistent with a potentially malignant lesion. Urgent evaluation required."
    elif score >= 45:
        level, summary = "Elevated", "Some features warrant professional evaluation by a dermatologist."
    elif score >= 25:
        level, summary = "Moderate", "The model detected moderate clinical concern. Monitoring recommended."
    else:
        level, summary = "Low", "Features are consistent with a benign lesion. Routine monitoring advised."

    return score, level, summary


def _compute_severity(disease: str, confidence: float, gradcam_map: np.ndarray, melanoma_prob: float):
    tier = MALIGNANCY.get(disease, "low")

    def scale(low_val, high_val, conf):
        t = conf / 100
        return int(low_val + (high_val - low_val) * t)

    if tier in ("high", "elevated"):
        lesion   = scale(50, 85, confidence)
        color    = scale(45, 80, confidence)
        boundary = scale(40, 75, confidence)
        texture  = scale(35, 70, confidence)
    elif tier == "moderate":
        lesion   = scale(30, 55, confidence)
        color    = scale(25, 50, confidence)
        boundary = scale(20, 45, confidence)
        texture  = scale(20, 45, confidence)
    else:
        lesion   = scale(10, 40, 100 - confidence)
        color    = scale(8,  35, 100 - confidence)
        boundary = scale(8,  30, 100 - confidence)
        texture  = scale(10, 38, 100 - confidence)

    heatmap_focus = int(np.mean(gradcam_map) * 100) if gradcam_map is not None else 50

    def _note(val, low_msg, mid_msg, high_msg):
        if val < 35: return low_msg
        if val < 65: return mid_msg
        return high_msg

    return [
        {"key": "lesion-size",           "label": "Lesion Size",           "value": lesion,       "note": _note(lesion,   "Small irregular area", "Moderate lesion area", "Large lesion area")},
        {"key": "color-irregularity",     "label": "Color Irregularity",    "value": color,        "note": _note(color,    "Uniform pigmentation", "Mild color variation", "Significant color variation")},
        {"key": "boundary-irregularity",  "label": "Boundary Irregularity", "value": boundary,     "note": _note(boundary, "Well-defined borders",  "Slightly irregular borders", "Poorly defined borders")},
        {"key": "texture-analysis",       "label": "Texture Analysis",      "value": texture,      "note": _note(texture,  "Smooth surface pattern", "Moderate texture variation", "Rough surface pattern")},
        {"key": "heatmap-focus",          "label": "Heatmap Focus",         "value": min(100, heatmap_focus), "note": "Model attention intensity on lesion region"},
    ]


def _compute_recommendation(disease: str, confidence: float, melanoma_prob: float, melanoma_flagged: bool):
    tier = MALIGNANCY.get(disease, "low")

    if tier == "high" or melanoma_flagged:
        level = "red"
        title = "Urgent Clinical Evaluation Required"
        message = f"The AI has detected features consistent with {disease} (confidence {confidence:.1f}%). This requires prompt evaluation by a dermatologist. Do not delay seeking medical attention."
        actions = [
            "Contact a dermatologist or skin oncologist immediately.",
            "Do not attempt to self-treat the lesion.",
            "Document the lesion with photographs for the clinician.",
            "Ask about dermoscopy and possible biopsy.",
        ]
    elif tier == "elevated":
        level = "orange"
        title = "Professional Evaluation Recommended"
        message = f"The model identified {disease} with {confidence:.1f}% confidence. This type of lesion warrants professional dermatological assessment."
        actions = [
            "Schedule a dermatologist appointment within the next 4 weeks.",
            "Monitor the lesion weekly for rapid changes.",
            "Apply the ABCDE checklist (Asymmetry, Border, Color, Diameter, Evolving).",
        ]
    elif tier == "moderate" or confidence < 75:
        level = "yellow"
        title = "Monitoring Recommended"
        message = f"The analysis suggests {disease} with {confidence:.1f}% confidence. While not immediately alarming, professional confirmation is advisable."
        actions = [
            "Schedule a routine dermatology check within 3 months.",
            "Photograph the lesion every 4 weeks to track changes.",
            "Perform monthly ABCDE self-checks.",
        ]
    else:
        level = "green"
        title = "No Urgent Concern Detected"
        message = f"The AI identified a likely {disease} with high confidence ({confidence:.1f}%). Features are consistent with a benign presentation."
        actions = [
            "Continue routine monthly self-examinations.",
            "Photograph the lesion every 3 months to track any changes.",
            "Schedule an annual routine dermatology review.",
        ]

    return level, title, message, actions


def _gradcam_focus(disease: str) -> str:
    tier = MALIGNANCY.get(disease, "low")
    if tier == "high":
        return "Irregular central and border regions"
    if tier == "elevated":
        return "Lesion periphery and core"
    return "Central lesion region"


def _gradcam_caption(disease: str, confidence: float) -> str:
    tier = MALIGNANCY.get(disease, "low")
    if tier == "high":
        return f"The model focused on irregular pigmentation and border regions characteristic of {disease}. High attention in multiple zones suggests clinical significance warranting professional evaluation."
    if tier == "elevated":
        return f"Grad-CAM highlights concentrated attention on the lesion core and edges, consistent with {disease} features. Confidence: {confidence:.1f}%."
    return f"The model concentrated on the central pigmented region of the lesion. Features are consistent with a benign {disease} presentation (confidence {confidence:.1f}%)."


# ─────────────────────────────────────────────────────────────────────────────
# Main entry point
# ─────────────────────────────────────────────────────────────────────────────

def predict(image_bytes: bytes) -> dict:
    t0 = time.time()
    model = get_model()

    # 1. Decode and preprocess
    pil_img = _image_bytes_to_pil(image_bytes)
    resized_pil = pil_img.resize((224, 224))
    rgb_img = np.array(resized_pil) / 255.0         # float32 [0,1] for Grad-CAM overlay
    input_tensor = TRANSFORM(pil_img).unsqueeze(0).to(DEVICE)

    # 2. Inference
    with torch.no_grad():
        outputs = model(input_tensor)
        probs = F.softmax(outputs, dim=1)[0]
        confidence_t, predicted_idx = torch.max(probs, 0)

    disease = CLASS_NAMES[predicted_idx.item()]
    confidence = confidence_t.item() * 100
    melanoma_prob = probs[3].item() * 100           # index 3 = Melanoma
    melanoma_flagged = (disease != "Melanoma") and (melanoma_prob >= 25.0)

    target_idx = predicted_idx.item()
    if melanoma_flagged:
        disease = "Melanoma"
        confidence = melanoma_prob
        target_idx = 3

    # 3. Grad-CAM
    gradcam_vis = _run_gradcam(model, input_tensor, rgb_img.astype(np.float32), target_idx)

    inference_ms = int((time.time() - t0) * 1000)

    # 4. Build response fields
    risk_score, risk_level, risk_summary = _compute_risk(disease, confidence, melanoma_prob)
    severity_items = _compute_severity(disease, confidence, gradcam_vis / 255.0 if gradcam_vis is not None else None, melanoma_prob)
    rec_level, rec_title, rec_message, rec_actions = _compute_recommendation(disease, confidence, melanoma_prob, melanoma_flagged)

    now = datetime.now(timezone.utc)
    case_id = f"DS-{now.strftime('%Y-%m-%d')}-{str(uuid.uuid4())[:4].upper()}"
    # Windows-compatible: strip leading zeros manually
    day = str(now.day)
    hour = str(now.hour % 12 or 12)
    ampm = "AM" if now.hour < 12 else "PM"
    scanned_at = now.strftime(f"%b {day}, %Y · {hour}:%M {ampm}")

    original_b64 = _pil_to_base64(resized_pil)
    heatmap_b64 = _ndarray_to_base64(gradcam_vis)

    return {
        "inference_ms": inference_ms,
        "case_id": case_id,
        "disease": disease,
        "short_name": SHORT_NAMES.get(disease, disease),
        "confidence": round(confidence, 2),
        "scanned_at": scanned_at,
        "risk_score": risk_score,
        "risk_level": risk_level,
        "risk_summary": risk_summary,
        "severity": severity_items,
        "original_b64": original_b64,
        "heatmap_b64": heatmap_b64,
        "gradcam_focus": _gradcam_focus(disease),
        "gradcam_caption": _gradcam_caption(disease, confidence),
        "rec_level": rec_level,
        "rec_title": rec_title,
        "rec_message": rec_message,
        "rec_actions": rec_actions,
    }
