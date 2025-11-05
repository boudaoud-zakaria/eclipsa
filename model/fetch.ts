"use server"

import { PatientAssessment, PrismaClient } from "@prisma/client";

const prisma = new PrismaClient()

type account = {
    id : string,
    codePatient: string
}
export interface AccountModel {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    codePatient: string;
    status: string;
    isAdmin: boolean;
    assessments?: PatientAssessmentModel[]; // Optional because we may not always include it
}

// Interface for PatientAssessment model
export interface PatientAssessmentModel {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    accountId: string;
    account?: AccountModel; // Optional because we may not always include it
    paSys: string;
    paDia: string;
    poids: number;
    proteinurie: string;
    cephalees: boolean;
    nausees: boolean;
    troubles: boolean;
    brulures: boolean;
    proteinurie2: string;
}


export default async function fetchAccount(): Promise<account[]> {
    try {
        const result = await prisma.account.findMany({
            select: {
                id: true,
                codePatient: true
            }
        });

        console.log("result " , result);
        
        // Return the array of account objects as expected by the return type
        return result;
    } catch (error) {
        console.error("Error fetching accounts:", error);
        return [];
    } finally {
        await prisma.$disconnect();
    }
}

export async function fetchPatientData() : Promise<PatientAssessment[]> {
    try {
        const result = await prisma.patientAssessment.findMany();
        
        // Map the array of objects to an array of strings
        return result;
    } catch (error) {
        console.error("Error fetching accounts:", error);
        return [];
    } finally {
        await prisma.$disconnect();
    }
}

export async function fullData() : Promise<PatientAssessmentModel[]> {
    try {
        const result = await prisma.patientAssessment.findMany({
            include: {
                account: true, // Include account details if needed
            },
            orderBy: {
                createdAt: 'desc', // Get the newest assessments first
            },
        });
        
        // Map the array of objects to an array of strings
        return result;
    } catch (error) {
        console.error("Error fetching accounts:", error);
        return [];
    } finally {
        await prisma.$disconnect();
    }
}

