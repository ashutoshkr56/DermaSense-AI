/**
 * Multer upload middleware (Multer 2.x compatible).
 *
 * Uses memory storage so the file buffer can be streamed directly to
 * Cloudinary without writing to disk.
 *
 * Validation:
 *  - Allowed MIME types: PDF, JPG, JPEG, PNG
 *  - Maximum file size: 10 MB
 */

const multer = require("multer");

const ALLOWED_MIME_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/jpg",
  "image/png",
];

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

// In Multer 2.x fileFilter still uses the same cb(error, accept) signature.
const fileFilter = (_req, file, cb) => {
  if (ALLOWED_MIME_TYPES.includes(file.mimetype)) {
    cb(null, true);
  } else {
    const err = new multer.MulterError("LIMIT_UNEXPECTED_FILE", file.fieldname);
    err.message = `Unsupported file type: ${file.mimetype}. Allowed: PDF, JPG, JPEG, PNG.`;
    cb(err);
  }
};

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_FILE_SIZE_BYTES },
  fileFilter,
});

// Wrap multer to map MulterError codes → clean HTTP responses.
const uploadSingle = (fieldName) => (req, res, next) => {
  upload.single(fieldName)(req, res, (err) => {
    if (!err) return next();

    if (err instanceof multer.MulterError) {
      if (err.code === "LIMIT_FILE_SIZE") {
        return res
          .status(413)
          .json({ success: false, error: "File too large. Maximum size is 10 MB." });
      }
      if (err.code === "LIMIT_UNEXPECTED_FILE") {
        return res
          .status(415)
          .json({ success: false, error: err.message });
      }
    }

    // Unknown error — pass to global handler
    next(err);
  });
};

module.exports = { uploadSingle };
