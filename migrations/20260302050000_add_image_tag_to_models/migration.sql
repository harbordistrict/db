-- Add image_tag to ai_models for Docker image reference
ALTER TABLE "ai_models" ADD COLUMN IF NOT EXISTS "image_tag" TEXT;
