-- Remove modality from ai_models
ALTER TABLE "ai_models" DROP COLUMN IF EXISTS "modality";

-- Add new model fields
ALTER TABLE "ai_models" ADD COLUMN IF NOT EXISTS "long_description" TEXT;
ALTER TABLE "ai_models" ADD COLUMN IF NOT EXISTS "examples" JSONB NOT NULL DEFAULT '[]';
ALTER TABLE "ai_models" ADD COLUMN IF NOT EXISTS "runtime_config" JSONB;
ALTER TABLE "ai_models" ADD COLUMN IF NOT EXISTS "version" TEXT;
ALTER TABLE "ai_models" ADD COLUMN IF NOT EXISTS "website_url" TEXT;
ALTER TABLE "ai_models" ADD COLUMN IF NOT EXISTS "paper_url" TEXT;
ALTER TABLE "ai_models" ADD COLUMN IF NOT EXISTS "huggingface_url" TEXT;

-- Add new job fields
ALTER TABLE "jobs" ADD COLUMN IF NOT EXISTS "actual_credits" DECIMAL(10, 2);
ALTER TABLE "jobs" ADD COLUMN IF NOT EXISTS "runtime_seconds" INTEGER;
ALTER TABLE "jobs" ADD COLUMN IF NOT EXISTS "error_message" TEXT;
ALTER TABLE "jobs" ADD COLUMN IF NOT EXISTS "queued_at" TIMESTAMP(3);
