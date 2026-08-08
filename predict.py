import sys
import torch
import torch.nn.functional as F
from PIL import Image
from torchvision import transforms

from models.model import create_model
from scripts.transforms import mean, std

# Set stdout encoding to UTF-8 on Windows to avoid UnicodeEncodeError when printing emojis
if sys.platform.startswith("win"):
    sys.stdout.reconfigure(encoding="utf-8")

# ==========================================
# Device
# ==========================================
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

# ==========================================
# Class Names
# ==========================================
class_names = [
    "Actinic Keratosis",
    "Basal Cell Carcinoma",
    "Dermatofibroma",
    "Melanoma",
    "Nevus",
    "Pigmented Benign Keratosis",
    "Seborrheic Keratosis",
    "Squamous Cell Carcinoma",
    "Vascular Lesion"
]

# ==========================================
# Image Transform
# ==========================================
transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=mean,
        std=std
    )
])

# ==========================================
# Load Model
# ==========================================
model = create_model().to(device)

checkpoint = torch.load(
    "best_model.pth",
    map_location=device
)

model.load_state_dict(checkpoint["model_state_dict"])

model.eval()

print("\n✅ Best model loaded successfully!")

# ==========================================
# Load Image
# ==========================================
image_path = input("\nEnter image path: ")

image = Image.open(image_path).convert("RGB")

image_tensor = transform(image)
image_tensor = image_tensor.unsqueeze(0).to(device)

# ==========================================
# Prediction
# ==========================================
with torch.no_grad():

    outputs = model(image_tensor)

    probabilities = F.softmax(outputs, dim=1)[0]

    confidence, predicted = torch.max(probabilities, 0)

disease = class_names[predicted.item()]
confidence = confidence.item() * 100

# ==========================================
# Results
# ==========================================
print("\n" + "=" * 65)
print(f"Predicted Disease : {disease}")
print(f"Confidence Score  : {confidence:.2f}%")

print("\nTop 3 Predictions")
print("-" * 65)

top3_prob, top3_idx = torch.topk(probabilities, 3)

for i in range(3):
    print(
        f"{i+1}. {class_names[top3_idx[i].item()]:35s}"
        f"{top3_prob[i].item()*100:.2f}%"
    )

print("\nAll Class Probabilities")
print("-" * 65)

for cls, prob in zip(class_names, probabilities):
    print(f"{cls:35s}: {prob.item()*100:.2f}%")

# ==========================================
# Melanoma Safety Override
# ==========================================
# MELANOMA_IDX = 3 (index of "Melanoma" in alphabetical class list)
MELANOMA_IDX = class_names.index("Melanoma")
melanoma_prob = probabilities[MELANOMA_IDX].item() * 100

MELANOMA_RISK_THRESHOLD = 25.0  # Percentage

melanoma_flagged = (disease != "Melanoma") and (melanoma_prob >= MELANOMA_RISK_THRESHOLD)

if melanoma_flagged:
    print("\n" + "!" * 65)
    print("⚠️  MELANOMA RISK ALERT")
    print(f"Melanoma probability is {melanoma_prob:.2f}% (threshold: {MELANOMA_RISK_THRESHOLD:.0f}%)")
    print("Even though the top prediction is a different condition,")
    print("melanoma cannot be ruled out. IMMEDIATE dermatologist")
    print("evaluation is strongly recommended.")
    print("!" * 65)

# ==========================================
# Recommendation
# ==========================================
print("\nRecommendation")
print("-" * 65)

if confidence >= 90:
    print("🟢 High Confidence")
    print("The AI is highly confident in its prediction.")
    print("Recommendation: Consult a dermatologist for confirmation and appropriate treatment.")

elif confidence >= 75:
    print("🟡 Moderate Confidence")
    print("The prediction is reasonably confident.")
    print("Recommendation: A dermatologist should evaluate the lesion for confirmation.")

elif confidence >= 60:
    print("🟠 Low Confidence")
    print("The AI is uncertain.")
    print("Recommendation: Do not rely solely on this prediction. Seek professional medical evaluation.")

else:
    print("🔴 Very Low Confidence")
    print("The AI could not make a reliable prediction.")
    print("Recommendation: Professional medical evaluation is strongly recommended.")

print("\nMedical Disclaimer")
print("-" * 65)
print("This AI assists in preliminary skin disease screening.")
print("It should NOT be used as a substitute for professional medical diagnosis.")
print("Always consult a qualified dermatologist for medical advice.")

print("=" * 65)