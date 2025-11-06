# AWS S3 File Manager

Pet-project for learning AWS S3.

## 📚 About the Project

This is an project created to learn the basics of working with AWS S3. The project demonstrates the full cycle of working with an S3 bucket: from creation and configuration to performing operations through a web interface.

## 🎯 Project Goals

Learn and master:
- Creating and configuring S3 buckets
- Working with AWS SDK v3 for JavaScript
- Uploading files to S3
- Retrieving file lists from buckets
- Deleting files
- Generating pre-signed URLs for secure access
- Configuring IAM users and access permissions

## 🛠️ Technologies

- **Backend**: Node.js, Express.js
- **AWS**: S3, IAM
- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Architecture**: MVC pattern

## ✨ Features

- 📤 File upload (images, PDF, DOC/DOCX)
- 📁 View all files in gallery
- 📄 Page-based pagination (50 files per page with smart navigation)
- 🗑️ Delete files (single and bulk)
- ⚡ Optimized bulk delete (up to 1000 files in one S3 API call)
- ⬇️ Download files
- 🔍 Image preview with lightbox
- 🎯 Multi-select with bulk operations
- 📱 Responsive design

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. AWS Setup

Create an S3 bucket and IAM user with permissions.

### 3. Environment Configuration

Create a `.env` file:

```env
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
AWS_BUCKET_NAME=your_bucket_name
S3_PREFIX=files
PORT=3000
PAGINATION_LIMIT=50
```

### 4. Run

```bash
npm start
```

Open http://localhost:3000

## 📂 Project Structure

```
/
├── config/              # AWS configuration
├── controllers/         # Controllers
├── routes/              # Routes
├── services/            # S3 services
├── middleware/          # Middleware
├── public/              # Frontend files
└── server.js            # Entry point
```

## 📖 What Was Learned

### AWS S3
- ✅ Creating and configuring S3 buckets
- ✅ Setting up access policies
- ✅ Working with AWS SDK v3 (modular architecture)
- ✅ Object operations: upload, list, delete
- ✅ Batch delete operations (DeleteObjectsCommand)
- ✅ Generating pre-signed URLs
- ✅ Organizing files with prefixes
- ✅ Pagination with continuation tokens (ListObjectsV2Command)

### AWS IAM
- ✅ Creating IAM users
- ✅ Configuring access permissions
- ✅ Working with Access Keys
- ✅ Least privilege principles

### Node.js + Express
- ✅ MVC architecture
- ✅ Working with file streams
- ✅ Upload handling middleware (Multer)
