// import fetchAccount from '@/model/fetch';
// import React, { useEffect, useState, useTransition } from 'react'
// import Link from 'next/link'
import { IoMdClose } from 'react-icons/io'

type account = {
    id: string,
    codePatient: string
}

// Updated props type with modified changeStatus function signature
type AllPatientProps = {
    changeStatus: (newData: number, patientCode?: string ,patientCode2?: string ) => void,
    data: account[]
}



export default function AllPatient({ changeStatus, data }: AllPatientProps) {
    return (
        <div className='w-full h-full'>
            <div className='flex items-center justify-between w-full'>
                <div className='w-3/4'>
                    <p className='mb-3 text-2xl font-bold text-gray-500'>Tous les patients</p>
                    <h1 className='text-5xl font-bold text-violet-400'>{data.length} <span className='text-xl font-medium relative bottom-3 text-gray-500'>Patient</span></h1>
                </div>
                <div className='w-[20%] ml-[5%] rounded-full border-2 border-violet-400 h-16 flex items-center justify-center bg-violet-100' onClick={() => {changeStatus(0)}}>
                    <IoMdClose className='text-3xl text-violet-400 font-bold ' />
                </div>
            </div>
            <br />
            <hr className='w-full border-2 border-gray-200' />
            <br />
            <div className='flex flex-col items-center w-full overflow-x-scroll'>
                {
                    data.map((item, index) => (
                        <div key={index} className='m-10 text-gray-400 shadow-xl rounded-xl mb-2 mt-5 p-5 w-full bg-violet-50 border-2 border-violet-400'>
                            <div className='w-full text-center'>
                                <button 
                                    onClick={() => changeStatus(5, item.id , item.codePatient)} 
                                    className='text-gray-400 text-2xl font-bold shadow-lg'
                                >
                                    {item.codePatient}
                                </button>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}