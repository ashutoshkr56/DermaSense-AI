"""
main.py — FastAPI backend for DermaSense AI.
Run: uvicorn backend.main:app --reload --port 8000
Or:  uvicorn main:app --reload --port 8000  (from backend/ dir)
"""
import uuid
from datetime import datetime, timezone

from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from backend.schema import AnalyzeResponse, AnalysisData, ModelInfo, PredictionResult, RiskResult, SeverityItem, ExplainabilityResult, RecommendationResult
from backend.inference import predict, load_model

app = FastAPI(
    title="DermaSense AI API",
    description="AI-powered skin lesion analysis using EfficientNet-B0 + Grad-CAM",
    version="1.0.0",
)

# CORS — allow Vite dev server and production builds
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:3000",
        "http://localhost:3001",
        "http://localhost:3002",
        "http://localhost:4173",
        "http://127.0.0.1:5173",
        "http://127.0.0.1:3000",
        "http://127.0.0.1:3001",
        "http://127.0.0.1:3002",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
async def startup_event():
    load_model()
    print("[DermaSense] Backend ready.")


@app.get("/health")
def health():
    return {"status": "ok", "service": "DermaSense AI API"}


@app.post("/api/v1/analyze", response_model=AnalyzeResponse)
async def analyze(file: UploadFile = File(...)):
    # Validate file type
    if file.content_type not in ("image/jpeg", "image/jpg", "image/png", "image/webp"):
        raise HTTPException(status_code=415, detail="Unsupported image type. Use JPEG, PNG, or WebP.")

    image_bytes = await file.read()
    if len(image_bytes) > 15 * 1024 * 1024:
        raise HTTPException(status_code=413, detail="File too large. Maximum 15 MB.")

    try:
        result = predict(image_bytes)
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Inference failed: {exc}")

    now = datetime.now(timezone.utc)

    return AnalyzeResponse(
        success=True,
        request_id=result["case_id"],
        model=ModelInfo(
            name="DermaSense",
            version="v1.0",
            architecture="EfficientNet-B0 (CNN)",
            inference_ms=result["inference_ms"],
        ),
        timestamp=now.isoformat(),
        data=AnalysisData(
            prediction=PredictionResult(
                disease=result["disease"],
                shortName=result["short_name"],
                confidence=result["confidence"],
                modelVersion="DermaSense v1.0",
                scannedAt=result["scanned_at"],
                caseId=result["case_id"],
            ),
            risk=RiskResult(
                score=result["risk_score"],
                level=result["risk_level"],
                summary=result["risk_summary"],
            ),
            severity=[SeverityItem(**s) for s in result["severity"]],
            explainability=ExplainabilityResult(
                originalImage=result["original_b64"],
                heatmapImage=result["heatmap_b64"],
                method="Grad-CAM",
                focus=result["gradcam_focus"],
                caption=result["gradcam_caption"],
            ),
            recommendation=RecommendationResult(
                level=result["rec_level"],
                title=result["rec_title"],
                message=result["rec_message"],
                actions=result["rec_actions"],
            ),
        ),
    )
