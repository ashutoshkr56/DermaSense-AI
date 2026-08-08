/**
 * Analysis History Routes — /health-records/analysis
 *
 * Replaces the old attachment-based logic with automatic save of AI scans.
 * Uses MongoDB GridFS for both image thumbnails and generated PDF reports.
 */

const express = require("express")
const router = express.Router()
const mongoose = require("mongoose")
const { Readable } = require("stream")

const AnalysisHistory = require("../models/AnalysisHistory")
const { uploadSingle } = require("../middleware/upload")
const { getBucket } = require("../lib/gridfs")
const { generateReportPDF } = require("../lib/pdfGenerator")

// ─── Helper: upload buffer → GridFS, return file ObjectId ─────────────────────

function uploadToGridFS(bucket, buffer, filename, contentType) {
  return new Promise((resolve, reject) => {
    const uploadStream = bucket.openUploadStream(filename, {
      contentType,
    })

    const readable = Readable.from(buffer)
    readable.pipe(uploadStream)

    uploadStream.on("finish", () => resolve(uploadStream.id))
    uploadStream.on("error", reject)
  })
}

// ─── Helper: delete a file from GridFS ────────────────────────────────────────

async function deleteFromGridFS(bucket, fileId) {
  if (!fileId) return
  try {
    await bucket.delete(new mongoose.Types.ObjectId(fileId))
  } catch (err) {
    console.warn(`[GridFS] Failed to delete file ${fileId}: ${err.message}`)
  }
}

// ─── POST /health-records/analysis — Save report ─────────────────────────────

router.post("/analysis", uploadSingle("file"), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, error: "No skin image file provided." })
    }

    if (!req.body.report) {
      return res.status(400).json({ success: false, error: "No report metadata provided." })
    }

    const metadata = JSON.parse(req.body.report)
    const {
      caseId,
      disease,
      confidence,
      severity,
      riskLevel,
      aiSummary,
      recommendations,
    } = metadata

    if (!caseId || !disease || !confidence || !severity || !riskLevel || !aiSummary || !recommendations) {
      return res.status(400).json({ success: false, error: "Incomplete report metadata." })
    }

    // Check if duplicate case ID exists
    const duplicate = await AnalysisHistory.findOne({ caseId })
    if (duplicate) {
      return res.status(409).json({ success: false, error: `Report with Case ID ${caseId} already exists.` })
    }

    const bucket = getBucket()

    // 1. Upload original skin image to GridFS
    const imageFileId = await uploadToGridFS(
      bucket,
      req.file.buffer,
      req.file.originalname,
      req.file.mimetype
    )

    // 2. Generate and Upload Clinical PDF to GridFS
    const pdfBuffer = await generateReportPDF({
      caseId,
      analysisDate: new Date(),
      disease,
      confidence,
      severity,
      riskLevel,
      aiSummary,
      recommendations,
    })

    const pdfFileId = await uploadToGridFS(
      bucket,
      pdfBuffer,
      `dermasense-report-${caseId}.pdf`,
      "application/pdf"
    )

    // 3. Save History Record to database
    const historyItem = await AnalysisHistory.create({
      caseId,
      analysisDate: new Date(),
      imageFileId,
      pdfFileId,
      disease,
      confidence,
      severity,
      riskLevel,
      aiSummary,
      recommendations,
      rawReport: metadata.rawReport || metadata,
    })

    return res.status(201).json({
      success: true,
      message: "Analysis report automatically saved to past records history.",
      historyItem,
    })
  } catch (err) {
    next(err)
  }
})

// ─── GET /health-records/analysis — Fetch timeline list ──────────────────────

router.get("/analysis", async (req, res, next) => {
  try {
    const { disease, severity, date } = req.query
    const query = {}

    // Disease search (case-insensitive substring)
    if (disease) {
      query.disease = { $regex: disease, $options: "i" }
    }

    // Severity filter
    if (severity && severity !== "All") {
      query.severity = severity
    }

    // Date filter
    if (date) {
      const searchDate = new Date(date)
      if (!isNaN(searchDate.getTime())) {
        const startOfDay = new Date(searchDate.setHours(0, 0, 0, 0))
        const endOfDay = new Date(searchDate.setHours(23, 59, 59, 999))
        query.analysisDate = { $gte: startOfDay, $lte: endOfDay }
      }
    }

    const history = await AnalysisHistory.find(query).sort({ analysisDate: -1 })
    return res.json({ success: true, history })
  } catch (err) {
    next(err)
  }
})

// ─── GET /health-records/analysis/:id/image — Stream original image ─────────

router.get("/analysis/:id/image", async (req, res, next) => {
  try {
    const item = await AnalysisHistory.findById(req.params.id)
    if (!item) {
      return res.status(404).json({ success: false, error: "History record not found." })
    }

    const bucket = getBucket()
    res.set("Content-Type", "image/jpeg") // fallback mime type
    res.set("Cache-Control", "private, max-age=86400")

    const stream = bucket.openDownloadStream(item.imageFileId)
    stream.on("error", () => {
      if (!res.headersSent) {
        res.status(404).json({ success: false, error: "Lesion image not found." })
      }
    })
    stream.pipe(res)
  } catch (err) {
    next(err)
  }
})

// ─── GET /health-records/analysis/:id/pdf — Stream PDF report ───────────────

router.get("/analysis/:id/pdf", async (req, res, next) => {
  try {
    const item = await AnalysisHistory.findById(req.params.id)
    if (!item) {
      return res.status(404).json({ success: false, error: "History record not found." })
    }

    const bucket = getBucket()
    const forceDownload = req.query.dl === "1"
    
    res.set("Content-Type", "application/pdf")
    res.set(
      "Content-Disposition",
      `${forceDownload ? "attachment" : "inline"}; filename="dermasense-report-${item.caseId}.pdf"`
    )
    res.set("Cache-Control", "private, max-age=3600")

    const stream = bucket.openDownloadStream(item.pdfFileId)
    stream.on("error", () => {
      if (!res.headersSent) {
        res.status(404).json({ success: false, error: "PDF report file not found." })
      }
    })
    stream.pipe(res)
  } catch (err) {
    next(err)
  }
})

// ─── DELETE /health-records/analysis/:id — Delete history record ─────────────

router.delete("/analysis/:id", async (req, res, next) => {
  try {
    const item = await AnalysisHistory.findById(req.params.id)
    if (!item) {
      return res.status(404).json({ success: false, error: "History record not found." })
    }

    const bucket = getBucket()
    
    // Delete files in GridFS
    await deleteFromGridFS(bucket, item.imageFileId)
    await deleteFromGridFS(bucket, item.pdfFileId)

    // Delete document in DB
    await AnalysisHistory.findByIdAndDelete(req.params.id)

    return res.json({ success: true, message: "Skin analysis report permanently deleted." })
  } catch (err) {
    next(err)
  }
})

module.exports = router
