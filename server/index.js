/**
 * DermaSense Records API — index.js
 *
 * Express server that handles health-record attachment CRUD.
 * Files are stored in MongoDB Atlas via GridFS.
 * Runs alongside the FastAPI AI backend (port 8000) on port 3001.
 *
 * Start: node index.js  (or: npm run dev  with nodemon)
 */

require("dotenv").config()

const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")
const { init: initGridFS } = require("./lib/gridfs")

const attachmentRoutes = require("./routes/attachment")

const app = express()
const PORT = process.env.PORT || 3001

// ─── Middleware ───────────────────────────────────────────────────────────────

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:3000",
      "http://127.0.0.1:5173",
      "http://127.0.0.1:3000",
    ],
    credentials: true,
  })
)

app.use(express.json())

// ─── Routes ───────────────────────────────────────────────────────────────────

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "DermaSense Records API" })
})

app.use("/health-records", attachmentRoutes)

// ─── Global error handler ─────────────────────────────────────────────────────

app.use((err, _req, res, _next) => {
  const status = err.status || 500
  const message = err.message || "Internal server error"
  console.error(`[Error] ${status}: ${message}`)
  res.status(status).json({ success: false, error: message })
})

// ─── Database + Server startup ────────────────────────────────────────────────

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/dermasense"

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    // Init GridFS AFTER the connection is established
    initGridFS(mongoose.connection.db)
    console.log("[DermaSense Records] MongoDB Atlas connected.")
    app.listen(PORT, () => {
      console.log(`[DermaSense Records] API server running on port ${PORT}`)
    })
  })
  .catch((err) => {
    console.error(
      "[DermaSense Records] MongoDB connection failed:",
      err.message
    )
    process.exit(1)
  })
