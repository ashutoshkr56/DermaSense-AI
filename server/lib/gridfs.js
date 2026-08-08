/**
 * GridFS bucket singleton.
 *
 * Call init(db) once after Mongoose connects, then getBucket() anywhere.
 * Stores all attachment files in the `attachments` GridFS bucket in Atlas.
 */

let bucket = null

function init(db) {
  const { GridFSBucket } = require("mongodb")
  bucket = new GridFSBucket(db, { bucketName: "attachments" })
  console.log("[DermaSense Records] GridFS bucket ready.")
}

function getBucket() {
  if (!bucket) throw new Error("GridFS bucket not initialized yet.")
  return bucket
}

module.exports = { init, getBucket }
