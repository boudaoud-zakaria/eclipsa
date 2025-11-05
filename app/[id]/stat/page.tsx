import { PrismaClient } from '@prisma/client'
import StatisticsClient from './StatisticsClient'

export default async function Page({ params }: { params: { id: string } }) {
    const prisma = new PrismaClient()
    const dataValues = await prisma.patientAssessment.findMany({
        where: {
            accountId: params.id
        }
    })

    // Convert dates to strings for client component
    const serializedData = dataValues.map(data => ({
        ...data,
        createdAt: data.createdAt.toISOString(),
        updatedAt: data.updatedAt.toISOString()
    }))

    return <StatisticsClient initialData={serializedData} />
}