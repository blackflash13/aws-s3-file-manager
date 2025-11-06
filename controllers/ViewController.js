const path = require("path");

exports.getGalleryPage = (req, res) => {
  res.sendFile(path.join(__dirname, "..", "public", "gallery.html"));
};

exports.getUploadPage = (req, res) => {
  res.sendFile(path.join(__dirname, "..", "public", "upload.html"));
};
