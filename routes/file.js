const express = require("express");
const router = express.Router();
const FileController = require("../controllers/FileController");
const upload = require("../middleware/uploadMiddleware");

router.get("/", FileController.getAllFiles);
router.post("/", upload.single("image"), FileController.uploadFile);
router.post("/bulk-delete", FileController.bulkDeleteFiles);
router.delete("/:key(*)", FileController.deleteFile);

module.exports = router;
