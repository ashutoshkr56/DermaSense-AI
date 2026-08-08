from pydantic import BaseModel
from typing import List


class ModelInfo(BaseModel):
    name: str
    version: str
    architecture: str
    inference_ms: int


class PredictionResult(BaseModel):
    disease: str
    shortName: str
    confidence: float
    modelVersion: str
    scannedAt: str
    caseId: str


class RiskResult(BaseModel):
    score: int
    level: str  # Low | Moderate | Elevated | High
    summary: str


class SeverityItem(BaseModel):
    key: str
    label: str
    value: int   # 0‑100
    note: str


class ExplainabilityResult(BaseModel):
    originalImage: str   # base64 data URI
    heatmapImage: str    # base64 data URI
    method: str
    focus: str
    caption: str


class RecommendationResult(BaseModel):
    level: str           # green | yellow | orange | red
    title: str
    message: str
    actions: List[str]


class AnalysisData(BaseModel):
    prediction: PredictionResult
    risk: RiskResult
    severity: List[SeverityItem]
    explainability: ExplainabilityResult
    recommendation: RecommendationResult


class AnalyzeResponse(BaseModel):
    success: bool
    request_id: str
    model: ModelInfo
    timestamp: str
    data: AnalysisData
