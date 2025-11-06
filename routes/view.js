const express = require("express");
const router = express.Router();
const ViewController = require("../controllers/ViewController");

router.get("/", ViewController.getGalleryPage);
router.get("/upload", ViewController.getUploadPage);

module.exports = router;
