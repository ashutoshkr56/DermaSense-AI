/**
 * AnalysisHistory Mongoose model.
 *
 * Stores full AI-generated clinical skin analysis report history.
 * Assumes a single-user system.
 */

const mongoose = require("mongoose");

const AnalysisHistorySchema = new mongoose.Schema(
  {
    caseId: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
    },
    analysisDate: {
      type: Date,
      default: Date.now,
    },
    imageFileId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true, // Reference to original skin image stored in GridFS
    },
    pdfFileId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true, // Reference to generated clinical report PDF stored in GridFS
    },
    disease: {
      type: String,
      required: true,
      trim: true,
    },
    confidence: {
      type: Number,
      required: true,
    },
    severity: {
      type: String,
      required: true, // Mild | Moderate | Severe
      enum: ["Mild", "Moderate", "Severe"],
    },
    riskLevel: {
      type: String,
      required: true, // Low | Moderate | Elevated | High
    },
    aiSummary: {
      type: String,
      required: true,
    },
    recommendations: {
      type: [String],
      required: true,
    },
    rawReport: {
      type: Object,
      required: true, // Complete report JSON to restore visual state
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

module.exports = mongoose.model("AnalysisHistory", AnalysisHistorySchema);
