require("dotenv").config();
const express = require("express");
const routes = require("./routes");
const {
  handleMulterError,
  handleGeneralError,
} = require("./middleware/errorMiddleware");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.use(routes);

app.use(handleMulterError);
app.use(handleGeneralError);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`AWS Region: ${process.env.AWS_REGION}`);
  console.log(`S3 Bucket: ${process.env.AWS_BUCKET_NAME}`);
});
