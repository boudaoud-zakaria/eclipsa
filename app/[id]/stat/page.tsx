import { PatientAssessment, PrismaClient } from '@prisma/client'
import React from 'react'
import { IoIosContact } from 'react-icons/io'
import { IoHomeOutline } from 'react-icons/io5'
import { LuArchive } from 'react-icons/lu'

export default async function page({ params }: { params: { id: string } }) {

    const prisma = new PrismaClient()
    const dataValues = await prisma.patientAssessment.findMany({
        where : {
            accountId : params.id
        }
    })


    return (
        <main>
            <div className={`w-screen h-[25vh] fixed top-0 left-0 bg-gradient-to-r from-pink-50 via-purple-200 via-50% to-pink-50 z-10 flex flex-col justify-center items-center`}>
                <h1 className='text-5xl font-bold text-gray-400 w-full text-center'>Eclipsa</h1>
                <br />
                <p className={`text-lg text-gray-500 pl-8 pr-8 text-center`}>
                    vous devez consulter les urgences
                </p>
            </div>
            <div className='w-screen h-[66vh] absolute bottom-0 left-0 z-20  rounded-t-4xl border-t-4 border-purple-300 flex flex-col items-center p-10 pt-16 mb-[12vh] bg-white overflow-x-scroll'>
                {
                    (await dataValues)?.map((data : PatientAssessment)=>(
                        <div key={data.id} className='m-10 border-2 text-gray-700 border-gray-500 rounded-3xl mb-2 mt-5 p-5 w-full '>
                            <ul>
                                <li>{data.createdAt.getDate()} / {data.createdAt.getMonth()} / {data.createdAt.getFullYear()}  at {data.createdAt.getHours()}:{data.createdAt.getMinutes()} </li>
                                <hr className='mt-2 mb-2' />
                                <li>{data.paDia}</li>
                                <li>{data.paSys}</li>
                                <li>{data.poids}</li>
                                <li>{data.proteinurie}</li>
                                <li>{data.proteinurie2}</li>
                            </ul>
                        </div>
                    ))
                }
            </div>
            <div className={`w-screen h-[13vh] pt-5 flex  justify-center fixed bottom-0 left-0 z-30 bg-white`}>
                <div className={`w-[80%] h-[70%] bg-gradient-to-r from-pink-50 via-purple-200 via-50% to-pink-50 border-4 border-purple-300 rounded-4xl flex items-center justify-around`}>
                    <a   className='text-2xl text-gray-400 font-bold'><LuArchive /></a>
                    <button className='text-4xl text-gray-400 font-bold'><IoHomeOutline /></button>
                    <button className='text-3xl text-gray-400 font-bold'><IoIosContact /></button>
                </div>
            </div>
        </main>
    )
}
