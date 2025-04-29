"use server"

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient()

type dataSaving = {
    accountId: string,
    paSys: string,
    paDia: string,
    poids: number,
    proteinurie: string,
    cephalees: boolean;
    nausees: boolean;
    troubles: boolean;
    brulures: boolean;
    proteinurie2: string
}

export default async function createAssessment(newAssessment: dataSaving): Promise<boolean> {
    try {
        console.log("data : " , newAssessment);
        
        // First, check if the account exists
        const account = await prisma.account.findUnique({
            where: {
                id: newAssessment.accountId
            }
        });

        if (!account) {
            console.error(`Account with ID ${newAssessment.accountId} not found`);
            return false;
        }

        // If account exists, create the assessment
        const result = await prisma.patientAssessment.create({
            data: newAssessment
        });
        
        console.log("Assessment created:", result);
        return true;
    } catch (error) {
        console.error("Error creating assessment:", error);
        return false;
    } finally {
        await prisma.$disconnect();
    }
}