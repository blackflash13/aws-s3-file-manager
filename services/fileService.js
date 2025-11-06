const {
  PutObjectCommand,
  ListObjectsV2Command,
  DeleteObjectCommand,
  GetObjectCommand,
  DeleteObjectsCommand,
} = require("@aws-sdk/client-s3");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");
const crypto = require("crypto");
const { s3Client, bucketName } = require("../config/aws");

const s3Prefix = process.env.S3_PREFIX
  ? process.env.S3_PREFIX.endsWith("/")
    ? process.env.S3_PREFIX
    : `${process.env.S3_PREFIX}/`
  : "files/";

async function uploadFile(fileBuffer, fileName, mimeType) {
  const uuid = crypto.randomUUID();
  const fileExtension = fileName.split(".").pop().toLowerCase();

  const newFileName = `${uuid}.${fileExtension}`;
  const uploadParams = {
    Bucket: bucketName,
    Key: `${s3Prefix}${newFileName}`,
    Body: fileBuffer,
    ContentType: mimeType,
  };

  try {
    const command = new PutObjectCommand(uploadParams);

    await s3Client.send(command);

    return {
      success: true,
      key: uploadParams.Key,
      message: "File uploaded successfully",
    };
  } catch (error) {
    console.error("Error uploading file:", error);
    throw new Error(`Failed to upload file: ${error.message}`);
  }
}

async function listFiles(limit = 50, continuationToken = null) {
  const listParams = {
    Bucket: bucketName,
    Prefix: s3Prefix,
    MaxKeys: limit,
  };

  if (continuationToken) {
    listParams.ContinuationToken = continuationToken;
  }

  try {
    const command = new ListObjectsV2Command(listParams);
    const result = await s3Client.send(command);

    if (!result.Contents || result.Contents.length === 0) {
      return {
        files: [],
        nextToken: null,
        hasMore: false,
        total: 0,
      };
    }

    const files = await Promise.all(
      result.Contents.map(async (item) => {
        const fileName = item.Key.split("/").pop();
        const fileExtension = fileName.split(".").pop().toLowerCase();
        const fileType = getFileType(fileExtension);

        return {
          key: item.Key,
          name: fileName,
          size: item.Size,
          lastModified: item.LastModified,
          url: await getSignedFileUrl(item.Key),
          type: fileType,
          extension: fileExtension,
        };
      }),
    );

    return {
      files: files,
      nextToken: result.NextContinuationToken || null,
      hasMore: result.IsTruncated || false,
      total: result.KeyCount || 0,
    };
  } catch (error) {
    console.error("Error listing files:", error);
    throw new Error(`Failed to list files: ${error.message}`);
  }
}

async function deleteFile(key) {
  const deleteParams = {
    Bucket: bucketName,
    Key: key,
  };

  try {
    const command = new DeleteObjectCommand(deleteParams);
    await s3Client.send(command);

    return {
      success: true,
      message: "File deleted successfully",
    };
  } catch (error) {
    console.error("Error deleting file:", error);
    throw new Error(`Failed to delete file: ${error.message}`);
  }
}

async function getSignedFileUrl(key) {
  const command = new GetObjectCommand({
    Bucket: bucketName,
    Key: key,
  });

  try {
    return getSignedUrl(s3Client, command, { expiresIn: 3600 });
  } catch (error) {
    console.error("Error generating signed URL:", error);
    throw new Error(`Failed to generate signed URL: ${error.message}`);
  }
}

function getFileType(extension) {
  const imageExtensions = ["jpg", "jpeg", "png", "gif", "webp"];
  const documentExtensions = ["pdf", "doc", "docx"];

  if (imageExtensions.includes(extension)) {
    return "image";
  } else if (documentExtensions.includes(extension)) {
    return "document";
  }
  return "unknown";
}

async function bulkDeleteFiles(keys) {
  if (!keys || keys.length === 0) {
    return {
      successCount: 0,
      failCount: 0,
      results: [],
    };
  }

  const objects = keys.map((key) => ({ Key: key }));

  const deleteParams = {
    Bucket: bucketName,
    Delete: {
      Objects: objects,
      Quiet: false,
    },
  };

  try {
    const command = new DeleteObjectsCommand(deleteParams);
    const result = await s3Client.send(command);

    const deleted = result.Deleted || [];
    const errors = result.Errors || [];

    return {
      successCount: deleted.length,
      failCount: errors.length,
      results: {
        deleted: deleted.map((item) => item.Key),
        errors: errors.map((item) => ({
          key: item.Key,
          code: item.Code,
          message: item.Message,
        })),
      },
    };
  } catch (error) {
    console.error("Error bulk deleting files:", error);
    throw new Error(`Failed to bulk delete files: ${error.message}`);
  }
}

module.exports = {
  uploadFile,
  listFiles,
  deleteFile,
  bulkDeleteFiles,
  getSignedFileUrl,
};
