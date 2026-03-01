-- AlterTable
ALTER TABLE "ai_models" ADD COLUMN "slug" TEXT;
ALTER TABLE "ai_models" ADD COLUMN "mode" TEXT NOT NULL DEFAULT 'batch';
ALTER TABLE "ai_models" ADD COLUMN "tags" TEXT[] DEFAULT ARRAY[]::TEXT[];
ALTER TABLE "ai_models" ADD COLUMN "credits_per_min" DECIMAL(10,2);
ALTER TABLE "ai_models" ADD COLUMN "year" INTEGER;
ALTER TABLE "ai_models" ADD COLUMN "license_type" TEXT;
ALTER TABLE "ai_models" ADD COLUMN "is_public" BOOLEAN NOT NULL DEFAULT true;

-- Backfill slugs from name for any existing rows
UPDATE "ai_models" SET "slug" = LOWER(REGEXP_REPLACE(REGEXP_REPLACE("name", '[^a-zA-Z0-9]+', '-', 'g'), '(^-|-$)', '', 'g')) WHERE "slug" IS NULL;

-- Now make slug required and unique
ALTER TABLE "ai_models" ALTER COLUMN "slug" SET NOT NULL;
CREATE UNIQUE INDEX "ai_models_slug_key" ON "ai_models"("slug");
