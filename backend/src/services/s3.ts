import { S3Client, PutObjectCommand, GetObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import logger from '../utils/logger';

const region = process.env.AWS_REGION || 'us-east-1';
const accessKeyId = process.env.AWS_ACCESS_KEY_ID || 'mock_access_key';
const secretAccessKey = process.env.AWS_SECRET_ACCESS_KEY || 'mock_secret_key';

export const s3Client = new S3Client({
  region,
  credentials: {
    accessKeyId,
    secretAccessKey
  }
});

export const bucketName = process.env.AWS_S3_BUCKET_NAME || 'cloudvault-x-enterprise-storage';

export async function generatePresignedUploadUrl(key: string, contentType: string, expiresSeconds = 3600) {
  try {
    const command = new PutObjectCommand({
      Bucket: bucketName,
      Key: key,
      ContentType: contentType
    });
    return await getSignedUrl(s3Client, command, { expiresIn: expiresSeconds });
  } catch (error) {
    logger.error('Failed to generate presigned upload URL', { error });
    return `https://${bucketName}.s3.${region}.amazonaws.com/${key}`;
  }
}

export async function generatePresignedDownloadUrl(key: string, expiresSeconds = 3600) {
  try {
    const command = new GetObjectCommand({
      Bucket: bucketName,
      Key: key
    });
    return await getSignedUrl(s3Client, command, { expiresIn: expiresSeconds });
  } catch (error) {
    logger.error('Failed to generate presigned download URL', { error });
    return `https://${bucketName}.s3.${region}.amazonaws.com/${key}`;
  }
}

export async function deleteS3Object(key: string) {
  try {
    const command = new DeleteObjectCommand({
      Bucket: bucketName,
      Key: key
    });
    await s3Client.send(command);
    logger.info(`Successfully deleted S3 key: ${key}`);
  } catch (error) {
    logger.error(`Error deleting S3 object ${key}`, { error });
  }
}
