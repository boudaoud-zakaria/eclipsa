import React from 'react'
import { AiOutlineClose } from 'react-icons/ai';
import { IoMdClose } from 'react-icons/io';
import { IoCheckmarkDoneOutline } from 'react-icons/io5';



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

type AllPatientProps = {
    changeStatus: (newData: number, patientCode?: string ,patientCode2?: string ) => void,
    data: PatientAssessmentModel[]
    type: string
}



export default function TypeResult({ changeStatus, data , type }: AllPatientProps) {
    
    const isToday = (date: Date) => {
        const today = new Date();
        return date.getDate() === today.getDate() &&
            date.getMonth() === today.getMonth() &&
            date.getFullYear() === today.getFullYear();
    };

    const todayData = data.filter(item => isToday(new Date(item.createdAt)));

    let counter2 : number = -1
    let counter3 : number = -1
    for (let i = 0; i < data.length; i++) {
        if(Number(data[i].paSys) < 140 && Number(data[i].paDia) < 90 && data[i].proteinurie !== "+++"){
            counter2++;
        }
    }
    for (let i = 0; i < data.length; i++) {
        if(Number(data[i].paSys) > 140 || Number(data[i].paDia) > 90 || data[i].proteinurie === "+++"){
            counter3++;
        }
    }

    const Show = ()=>{
        return(
            <>
            <div className='flex items-center justify-between w-full'>
                <div className='w-3/4'>
                    <p className='mb-3 text-xl font-bold text-gray-500'>Résultats d`aujourd`hui</p>
                    <h1 className='text-5xl font-bold text-yellow-400'>{todayData.length}<span className='text-xl font-medium relative bottom-3 text-gray-500 ml-2'>résultat</span></h1>
                </div>
                <div className='w-[20%] ml-[5%] rounded-full border-2 border-yellow-400 h-16 flex items-center justify-center bg-yellow-100' onClick={()=>{changeStatus(0)}}>
                    <IoMdClose className='text-3xl text-yellow-400 font-bold ' />
                </div>
            </div>
            <br />
            <hr className='w-full border-2 border-gray-200' />
            <br />
            <div className='w-full flex flex-col items-center justify-between pb-8'>
            {
            todayData.map((data : PatientAssessmentModel)=>  (
                <div key={data.id} className={`m-10 border-2 text-gray-400 border-gray-400 shadow-xl rounded-3xl mb-2 mt-5 p-5 w-full ${Number(data.paSys) > 140 || Number(data.paDia) > 90 || data.proteinurie === "+++" ? 'bg-gradient-to-r from-red-50 via-red-200 via-50% to-red-50' : 'bg-gradient-to-r from-green-50 via-green-200 via-50% to-green-50'} `}>
                    <ul className='w-full text-center'>
                        <li className="text-gray-500 text-xl font-bold">{data.account?.codePatient}</li>
                        <hr className='mt-2 mb-5 text-gray-500 text-lg' />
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
        </div></>
        )
    }
    
    const Show2 = ()=>{
        return(
            <>
            <div className='flex items-center justify-between w-full'>
                <div className='w-3/4'>
                    <p className='mb-3 text-2xl font-bold text-gray-500'>Resultats corrects</p>
                    <h1 className='text-5xl font-bold text-green-400'>{counter2 +1}<span className='text-xl font-medium relative bottom-3 text-gray-500 ml-2'>résultat</span></h1>
                </div>
                <div className='w-[20%] ml-[5%] rounded-full border-2 border-green-400 h-16 flex items-center justify-center bg-green-100' onClick={()=>{changeStatus(0)}}>
                    <IoMdClose className='text-3xl text-green-400 font-bold ' />
                </div>
            </div>
            <br />
            <hr className='w-full border-2 border-gray-200' />
            <br />
            <div className='w-full flex flex-col items-center justify-between pb-8'>
            {
            data.map((data : PatientAssessmentModel)=> Number(data.paSys) < 140 && Number(data.paDia) < 90 && data.proteinurie !== "+++" && (
                <div key={data.id} className={`m-10 border-2 text-gray-400 border-gray-400 shadow-xl rounded-3xl mb-2 mt-5 p-5 w-full bg-gradient-to-r from-green-50 via-green-200 via-50% to-green-50 `}>
                    <ul className='w-full text-center'>
                        <li className="text-gray-500 text-xl font-bold">{data.account?.codePatient}</li>
                        <hr className='mt-2 mb-5 text-gray-500 text-lg' />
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
        </div></>
        )
    }

    const Show3 = ()=>{
        return(
            <>
            <div className='flex items-center justify-between w-full'>
                <div className='w-3/4'>
                    <p className='mb-3 text-2xl font-bold text-gray-500'>Ces graves</p>
                    <h1 className='text-5xl font-bold text-red-400'>{counter3 +1 }<span className='text-xl font-medium relative bottom-3 text-gray-500 ml-2'>résultat</span></h1>
                </div>
                <div className='w-[20%] ml-[5%] rounded-full border-2 border-red-400 h-16 flex items-center justify-center bg-red-100' onClick={()=>{changeStatus(0)}}>
                    <IoMdClose className='text-3xl text-red-400 font-bold ' />
                </div>
            </div>
            <br />
            <hr className='w-full border-2 border-gray-200' />
            <br />
            <div className='w-full flex flex-col items-center justify-between pb-8'>
            {
            data.map((data : PatientAssessmentModel)=> (Number(data.paSys) > 140 || Number(data.paDia) > 90 || data.proteinurie === "+++") && (
                <div key={data.id} className={`m-10 border-2 text-gray-400 border-gray-400 shadow-xl rounded-3xl mb-2 mt-5 p-5 w-full bg-gradient-to-r from-red-50 via-red-200 via-50% to-red-50 `}>
                    <ul className='w-full text-center'>
                        <li className="text-gray-500 text-xl font-bold">{data.account?.codePatient}</li>
                        <hr className='mt-2 mb-5 text-gray-500 text-lg' />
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
        </div></>
        )
    }

    return (
        <div className="w-full h-full flex flex-col items-center">
            {
                type === '1' ? (<Show />):
                type === '2' ? (<Show2 />):
                (<Show3 />)
            }
        </div>
    )
}
