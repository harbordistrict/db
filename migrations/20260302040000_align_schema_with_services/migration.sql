-- User: rename name → display_name, add avatar_url
ALTER TABLE "users" RENAME COLUMN "name" TO "display_name";
ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "avatar_url" TEXT;

-- Organization: add created_by
ALTER TABLE "organizations" ADD COLUMN IF NOT EXISTS "created_by" TEXT;

-- OrgRole: add viewer
ALTER TYPE "OrgRole" ADD VALUE IF NOT EXISTS 'viewer';

-- OrgMembership: add joined_at
ALTER TABLE "org_memberships" ADD COLUMN IF NOT EXISTS "joined_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- OrgInvitation: add email, invited_by, accepted_at
ALTER TABLE "org_invitations" ADD COLUMN IF NOT EXISTS "email" TEXT;
ALTER TABLE "org_invitations" ADD COLUMN IF NOT EXISTS "invited_by" TEXT;
ALTER TABLE "org_invitations" ADD COLUMN IF NOT EXISTS "accepted_at" TIMESTAMP(3);

-- UserFavorite: add created_at
ALTER TABLE "user_favorites" ADD COLUMN IF NOT EXISTS "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- JobStatus: add timed_out
ALTER TYPE "JobStatus" ADD VALUE IF NOT EXISTS 'timed_out';

-- Job: add runtime_override, estimated_credits
ALTER TABLE "jobs" ADD COLUMN IF NOT EXISTS "runtime_override" JSONB;
ALTER TABLE "jobs" ADD COLUMN IF NOT EXISTS "estimated_credits" DECIMAL(10, 2);

-- CreditTxType: add JOB_CHARGE, TOP_UP
ALTER TYPE "CreditTxType" ADD VALUE IF NOT EXISTS 'JOB_CHARGE';
ALTER TYPE "CreditTxType" ADD VALUE IF NOT EXISTS 'TOP_UP';

-- JobComment: add org_id, parent_id with foreign keys
ALTER TABLE "job_comments" ADD COLUMN IF NOT EXISTS "org_id" TEXT;
ALTER TABLE "job_comments" ADD COLUMN IF NOT EXISTS "parent_id" TEXT;
ALTER TABLE "job_comments" ADD CONSTRAINT "job_comments_org_id_fkey" FOREIGN KEY ("org_id") REFERENCES "organizations"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "job_comments" ADD CONSTRAINT "job_comments_parent_id_fkey" FOREIGN KEY ("parent_id") REFERENCES "job_comments"("id") ON DELETE SET NULL ON UPDATE CASCADE;
