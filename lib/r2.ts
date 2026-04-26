import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';

const accountId = process.env.R2_ACCOUNT_ID;
const accessKeyId = process.env.R2_ACCESS_KEY_ID;
const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;
const bucket = process.env.R2_BUCKET_NAME;
const publicUrl = process.env.R2_PUBLIC_URL;

/** S3 client configured for Cloudflare R2 (server-side only). */
export function getR2Client(): S3Client | null {
  if (!accountId || !accessKeyId || !secretAccessKey) return null;
  return new S3Client({
    region: 'auto',
    endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
    credentials: { accessKeyId, secretAccessKey },
  });
}

/** Public URL for an object key. Use when bucket has public access (e.g. r2.dev subdomain). */
export function getR2PublicUrl(key: string): string | null {
  if (!publicUrl) return null;
  const base = publicUrl.replace(/\/$/, '');
  return `${base}/${key.replace(/^\//, '')}`;
}

/** Upload a file to R2 (server-side). Returns public URL if R2_PUBLIC_URL is set. */
export async function uploadToR2(
  key: string,
  body: Buffer | Uint8Array,
  contentType: string
): Promise<{ key: string; publicUrl: string | null }> {
  const client = getR2Client();
  if (!client || !bucket) throw new Error('R2 not configured: set R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET_NAME');
  await client.send(
    new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      Body: body,
      ContentType: contentType,
    })
  );
  return { key, publicUrl: getR2PublicUrl(key) };
}

export const r2 = {
  getClient: getR2Client,
  getPublicUrl: getR2PublicUrl,
  upload: uploadToR2,
};
