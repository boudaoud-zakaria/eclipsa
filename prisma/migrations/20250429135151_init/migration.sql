-- CreateTable
CREATE TABLE "account" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "codePatient" TEXT NOT NULL,
    "role" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "PatientAssessment" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "paSys" TEXT NOT NULL,
    "paDia" TEXT NOT NULL,
    "poids" INTEGER NOT NULL,
    "proteinurie" TEXT NOT NULL,
    "cephalees" BOOLEAN NOT NULL DEFAULT false,
    "nausees" BOOLEAN NOT NULL DEFAULT false,
    "troubles" BOOLEAN NOT NULL DEFAULT false,
    "brulures" BOOLEAN NOT NULL DEFAULT false,
    "proteinurie2" TEXT NOT NULL
);
