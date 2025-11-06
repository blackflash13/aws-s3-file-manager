const express = require("express");
const router = express.Router();
const viewRoutes = require("./view");
const fileRoutes = require("./file");

router.use("/", viewRoutes);
router.use("/api/files", fileRoutes);

module.exports = router;
