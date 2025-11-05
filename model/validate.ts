"use server"

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient()


export default async function validate(codePatient: string): Promise<string> {
    try {
        // First, check if the account exists
        console.log("Code patient:", codePatient);
        
        const account = await prisma.account.findUnique({
            where: {
                codePatient: codePatient,
            }
        });

        console.log("Account found:", account);

        if (!account) {
            return '0';
        }

        const patient = await prisma.patientAssessment.findFirst({
            where: {
                accountId: account.id,
            }
        });

        console.log("Patient found:", patient);
        
        return account?.id.toString() || '0';
    } catch (error) {
        console.error("Error creating assessment:", error);
        return "0";
    } finally {
        await prisma.$disconnect();
    }
}

export async function addAccount(code: string): Promise<string> {
    try {
        console.log("Validating code:", code);
        const data = {
            codePatient : code, 
            status : 'normal'    
        }

        const account = await prisma.account.create({
            data: data
        });

        if(account) return "1"

    } catch (error) {
        console.error("Error creating assessment:", error);
        return "0";
    } finally {
        await prisma.$disconnect();
    }
    return '0'
}

export async function deleteAccountPatient(id: string): Promise<string> {
    try {
        const account = await prisma.account.delete({
            where: {
                id: id,
            }
        });

        if(account) return "1"

    } catch (error) {
        console.error("Error creating assessment:", error);
        return "0";
    } finally {
        await prisma.$disconnect();
    }
    return '0'
}