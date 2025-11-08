// services/s3Service.js
const { GetObjectCommand, PutObjectCommand, } = require("@aws-sdk/client-s3");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");
const { s3Client } = require("../config/aws.config");

const BUCKET_NAME = "pre-signed-prac";

// Generate URL for downloading/viewing file
async function getObjectUrl(key, additionalParams = {}) {
  const command = new GetObjectCommand({
    Bucket: BUCKET_NAME,
    Key: key,
    ResponseContentDisposition: additionalParams.ResponseContentDisposition || 'attachment',
    ResponseContentType: additionalParams.ResponseContentType || 'application/octet-stream'
  });
  const url = await getSignedUrl(s3Client, command, { expiresIn: 3600 });
  return url;
}

// Generate URL for uploading file
async function putObject(filename, contentType) {
  const command = new PutObjectCommand({
    Bucket: BUCKET_NAME,
    Key: `uploads/${filename}`,
    ContentType: contentType,
  });
  const url = await getSignedUrl(s3Client, command);
  return url;
}


module.exports = { getObjectUrl, putObject };
