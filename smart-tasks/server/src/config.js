import 'dotenv/config';
import { z } from 'zod';

const schema = z.object({
    NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
    PORT: z.coerce.number().int().default(3000),
    MONGODB_URI: z.string().min(1),
    REDIS_URL: z.string().default('redis://localhost:6379'),
    // JWT_ACCESS_SECRET: z.string().min(32, 'Must be at least 32 characters'),
    // ENCRYPTION_KEY: z.string().regex(/^[0-9a-f]{64}$/, 'Must be 64 hex characters'),
    // ALLOWED_ORIGINS: z
    // .string()
    // .default('http://localhost:5173')
    // .transform((value) => value.split(',').map((origin) => origin.trim())),
    APP_URL: z.string().default('http://localhost:5173'),
    UPLOAD_DIR: z.string().default('./uploads'),
    GOOGLE_CLIENT_ID: z.string().optional(),
    GOOGLE_CLIENT_SECRET: z.string().optional(),
    GOOGLE_REDIRECT_URI: z.string().optional()
})

const parsed = schema.safeParse(process.env);

if(!parsed.success) {
    console.error('Invalid environment variables:');
  for (const issue of parsed.error.issues) {
    console.error(`  ${issue.path.join('.')}: ${issue.message}`);
  }
  process.exit(1);
}

export const config = parsed.data;