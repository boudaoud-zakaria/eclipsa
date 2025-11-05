import { PatientAssessment } from '@prisma/client'
import React from 'react'
import { AiOutlineClose } from 'react-icons/ai';
import { IoMdClose } from 'react-icons/io';
import { IoCheckmarkDoneOutline } from 'react-icons/io5';


export interface FullResultProps {
    data: PatientAssessment[];
    codePatient: string;
    changeStatus: (newData: number) => void;
    codePatient2: string;
}

export default function FullResult({ data , codePatient , changeStatus , codePatient2 }: FullResultProps) {

    let counter : number = -1
    for (let i = 0; i < data.length; i++) {
        if( data[i].accountId === codePatient){
            counter++;
        }
        
    }

    return (
        <div className='w-full h-full flex flex-col items-center'>
            <div className='flex items-center justify-between w-full'>
                <div className='w-3/4'>
                    <p className='mb-3 text-2xl font-bold text-gray-500'>CP : {codePatient2}</p>
                    <h1 className='text-5xl font-bold text-violet-400'>{counter === -1 ? (<span className="loading loading-ring loading-md"></span>) : (counter +1)} <span className='text-xl font-medium relative bottom-3 text-gray-500'>Résultats</span></h1>
                </div>
                <div className='w-[20%] ml-[5%] rounded-full border-2 border-violet-400 h-16 flex items-center justify-center bg-violet-100' onClick={()=>{changeStatus(1)}}>
                    <IoMdClose className='text-3xl text-violet-400 font-bold ' />
                </div>
            </div>
            <br />
            <hr className='w-full border-2 border-gray-200' />
            <br />
            <div className='w-full flex flex-col items-center justify-between pb-8'>
            {
            data.map((data : PatientAssessment)=> codePatient === data.accountId && (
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
        </div>
    )
}
