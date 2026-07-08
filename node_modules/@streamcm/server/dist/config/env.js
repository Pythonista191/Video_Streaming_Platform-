import { z } from 'zod';
const envSchema = z.object({
    PORT: z.string().optional(),
    DATABASE_URL: z.string().default('postgresql://postgres:postgres@localhost:5432/streamcm'),
    REDIS_URL: z.string().default('redis://localhost:6379'),
    JWT_SECRET: z.string().default('dev-secret'),
    JWT_REFRESH_SECRET: z.string().default('dev-refresh-secret'),
    S3_BUCKET: z.string().default('streamcm-assets'),
    S3_ACCESS_KEY: z.string().default('local-access'),
    S3_SECRET_KEY: z.string().default('local-secret')
});
export const env = envSchema.parse(process.env);
