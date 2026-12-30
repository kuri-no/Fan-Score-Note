-- DropIndex
DROP INDEX "Player_apiId_key";

-- AlterTable
ALTER TABLE "Player" ADD COLUMN     "isCoach" BOOLEAN NOT NULL DEFAULT false;

-- CreateIndex
CREATE UNIQUE INDEX "Player_apiId_isCoach_key" ON "Player"("apiId", "isCoach");
