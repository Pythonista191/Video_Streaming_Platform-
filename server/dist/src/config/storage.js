export const storageConfig = {
    bucket: process.env.S3_BUCKET ?? 'streamcm-assets',
    accessKey: process.env.S3_ACCESS_KEY ?? 'local-access',
    secretKey: process.env.S3_SECRET_KEY ?? 'local-secret'
};
