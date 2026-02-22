-- DropIndex
DROP INDEX "user_email_idx";

-- AlterTable
ALTER TABLE "User" ALTER COLUMN "email" DROP NOT NULL;
