const fileService = require("../services/fileService");

exports.getAllFiles = async (req, res) => {
  try {
    const limit =
      parseInt(req.query.limit) || parseInt(process.env.PAGINATION_LIMIT) || 50;
    const continuationToken = req.query.continuationToken || null;

    const result = await fileService.listFiles(limit, continuationToken);

    res.json({
      success: true,
      count: result.total,
      files: result.files,
      pagination: {
        limit: limit,
        hasMore: result.hasMore,
        nextToken: result.nextToken,
      },
    });
  } catch (error) {
    console.error("Error fetching files:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.uploadFile = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    const result = await fileService.uploadFile(
      req.file.buffer,
      req.file.originalname,
      req.file.mimetype,
    );

    res.json({
      success: true,
      message: "File uploaded successfully",
      key: result.key,
    });
  } catch (error) {
    console.error("Error uploading file:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.deleteFile = async (req, res) => {
  try {
    const key = req.params.key;

    if (!key) {
      return res.status(400).json({
        success: false,
        message: "File key is required",
      });
    }

    await fileService.deleteFile(key);

    res.json({
      success: true,
      message: "File deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting file:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.bulkDeleteFiles = async (req, res) => {
  try {
    const { keys } = req.body;

    if (!keys || !Array.isArray(keys) || keys.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Array of file keys is required",
      });
    }

    const result = await fileService.bulkDeleteFiles(keys);

    res.json({
      success: true,
      message: `Deleted ${result.successCount} of ${keys.length} files`,
      successCount: result.successCount,
      failCount: result.failCount,
      results: result.results,
    });
  } catch (error) {
    console.error("Error bulk deleting files:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
