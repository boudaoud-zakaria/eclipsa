/*
  Warnings:

  - You are about to drop the `account` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `accountId` to the `PatientAssessment` table without a default value. This is not possible if the table is not empty.

*/
-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "account";
PRAGMA foreign_keys=on;

-- CreateTable
CREATE TABLE "Account" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "codePatient" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "isAdmin" BOOLEAN NOT NULL DEFAULT false
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_PatientAssessment" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "accountId" TEXT NOT NULL,
    "paSys" TEXT NOT NULL,
    "paDia" TEXT NOT NULL,
    "poids" INTEGER NOT NULL,
    "proteinurie" TEXT NOT NULL,
    "cephalees" BOOLEAN NOT NULL DEFAULT false,
    "nausees" BOOLEAN NOT NULL DEFAULT false,
    "troubles" BOOLEAN NOT NULL DEFAULT false,
    "brulures" BOOLEAN NOT NULL DEFAULT false,
    "proteinurie2" TEXT NOT NULL,
    CONSTRAINT "PatientAssessment_accountId_fkey" FOREIGN KEY ("accountId") REFERENCES "Account" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_PatientAssessment" ("brulures", "cephalees", "createdAt", "id", "nausees", "paDia", "paSys", "poids", "proteinurie", "proteinurie2", "troubles", "updatedAt") SELECT "brulures", "cephalees", "createdAt", "id", "nausees", "paDia", "paSys", "poids", "proteinurie", "proteinurie2", "troubles", "updatedAt" FROM "PatientAssessment";
DROP TABLE "PatientAssessment";
ALTER TABLE "new_PatientAssessment" RENAME TO "PatientAssessment";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE UNIQUE INDEX "Account_codePatient_key" ON "Account"("codePatient");
