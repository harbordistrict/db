-- Add inputs/params/outputs JSON columns to ai_models
ALTER TABLE "ai_models" ADD COLUMN "inputs" JSONB NOT NULL DEFAULT '[]';
ALTER TABLE "ai_models" ADD COLUMN "params" JSONB NOT NULL DEFAULT '[]';
ALTER TABLE "ai_models" ADD COLUMN "outputs" JSONB NOT NULL DEFAULT '[]';
