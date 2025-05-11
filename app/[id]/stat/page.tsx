import { PatientAssessment, PrismaClient } from '@prisma/client'
import Link from 'next/link'
import React from 'react'
import { AiOutlineClose } from 'react-icons/ai'
import { IoIosContact } from 'react-icons/io'
import { IoCheckmarkDoneOutline, IoHomeOutline } from 'react-icons/io5'
import { LuArchive } from 'react-icons/lu'

export default async function page({ params }: { params: { id: string } }) {

    const prisma = new PrismaClient()
    const dataValues = await prisma.patientAssessment.findMany({
        where : {
            accountId : params.id
        }
    })

    const rigthOrderData = dataValues.reverse()


    return (
        <main>
            <div className={`w-screen h-[25vh] fixed top-0 left-0 bg-gradient-to-r from-pink-50 via-purple-200 via-50% to-pink-50 z-10 flex flex-col justify-center items-center`}>
                <h1 className='text-5xl font-bold text-gray-400 w-full text-center'>Eclipsa</h1>
                <br />
                <p className={`text-lg text-gray-500 pl-8 pr-8 text-center`}>
                    Liste de controle quotidienne
                </p>
            </div>
            <div className=' h-[66vh] absolute bottom-0 left-0 z-20  rounded-t-4xl border-t-4 border-purple-300 flex flex-col items-center p-10 pt-16 mb-[12vh] bg-white overflow-x-scroll'>
                <p className='text-center w-full text-purple-400 font-bold text-2xl relative bottom-4'>voir tous les résultats</p>
                {
                    (await rigthOrderData)?.map((data : PatientAssessment)=>(
                        <div key={data.id} className={`m-10 border-2 text-gray-400 border-gray-400 shadow-xl rounded-3xl mb-2 mt-5 p-5 w-full ${Number(data.paSys) > 140 || Number(data.paDia) > 90 || data.proteinurie === "+++" ? 'bg-gradient-to-r from-red-50 via-red-200 via-50% to-red-50' : 'bg-gradient-to-r from-green-50 via-green-200 via-50% to-green-50'} `}>
                            <ul className='w-full text-center'>
                                <li className='text-gray-400 text-xl font-bold'>{data.createdAt.getDate()} / {data.createdAt.getMonth()} / {data.createdAt.getFullYear()}  at {data.createdAt.getHours()}:{data.createdAt.getMinutes()} </li>
                                <hr className='mt-2 mb-5 text-gray-500 text-lg' />
                                <li className="text-gray-500 text-xl ">Tension artérielle</li>
                                <li className="text-gray-500 text-xl mb-2 ">pa Dia : {data.paDia} --- pa Sys : {data.paSys}</li>
                                <li className="text-gray-500 text-xl mb-2">Poids : {data.poids}</li>
                                <li className="text-gray-500 text-xl mb-2">Protéinurie : <span className='text-2xl font-bold'>{data.proteinurie}</span></li>
                                <li className="text-gray-500 text-xl ">Symptomes</li>
                                <li className="text-gray-500 text-xl flex justify-center">cephalees : <span className='relative top-1 text-2xl text-gray-500'>{data.cephalees.valueOf() ? (<IoCheckmarkDoneOutline />) : <AiOutlineClose />}</span></li>
                                <li className="text-gray-500 text-xl flex justify-center">nausees : <span className='relative top-1 text-2xl text-gray-500'>{data.nausees.valueOf() ? (<IoCheckmarkDoneOutline />) : <AiOutlineClose />}</span></li>
                                <li className="text-gray-500 text-xl flex justify-center">troubles : <span className='relative top-1 text-2xl text-gray-500'>{data.troubles.valueOf() ? (<IoCheckmarkDoneOutline />) : <AiOutlineClose />}</span></li>
                                <li className="text-gray-500 text-xl mb-2 flex justify-center">brulures : <span className='relative top-1 text-2xl text-gray-500'>{data.brulures.valueOf() ? (<IoCheckmarkDoneOutline />) : <AiOutlineClose />}</span></li>
                                <li className="text-gray-500 text-xl ">Mouvements foetaux <span className='text-2xl font-bold'>{data.proteinurie2}</span></li>
                            </ul>
                        </div>
                    ))
                }
            </div>
            <div className={`w-screen h-[13vh] pt-5 flex  justify-center fixed bottom-0 left-0 z-30 bg-white`}>
                <div className={`w-[80%] h-[70%] bg-gradient-to-r from-pink-50 via-purple-200 via-50% to-pink-50 border-4 border-purple-300 rounded-4xl flex items-center justify-around`}>
                    <button   className='text-2xl text-gray-400 font-bold'><LuArchive /></button>
                    <Link href={`/${params.id}`} className='text-4xl text-gray-400 font-bold'><IoHomeOutline /></Link>
                    <button className='text-3xl text-gray-400 font-bold'><IoIosContact /></button>
                </div>
            </div>
        </main>
    )
}
