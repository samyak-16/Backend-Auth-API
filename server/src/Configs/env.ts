import { z } from 'zod';
import dotenv from 'dotenv';

dotenv.config();

const envSchema = z.object({
  MONGO_URL: z.string().nonempty(),
  PORT: z.string().optional(),
  NODE_ENV: z.enum(['development', 'production', 'test']),
});

let parsedEnv;
try {
  parsedEnv = envSchema.parse(process.env);
} catch (err) {
  console.error('❌ Invalid environment variables:', err);
  process.exit(1); // stop the process safely
}

export const env = {
  mongoUrl: parsedEnv.MONGO_URL,
  port: parsedEnv.PORT ? Number(parsedEnv.PORT) : 3000,
  nodeEnv: parsedEnv.NODE_ENV,
};
