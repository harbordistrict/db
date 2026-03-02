-- Add avatar_url to organizations
ALTER TABLE "organizations" ADD COLUMN IF NOT EXISTS "avatar_url" TEXT;

-- Add org_id to credit_ledger
ALTER TABLE "credit_ledger" ADD COLUMN IF NOT EXISTS "org_id" TEXT;
ALTER TABLE "credit_ledger" ADD CONSTRAINT "credit_ledger_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("id") ON DELETE SET NULL ON UPDATE CASCADE;
