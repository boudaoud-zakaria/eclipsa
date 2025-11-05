"use client"
import fetchAccount, { fetchPatientData, fullData } from '@/model/fetch'
import AllPatient from '@/view/allPatient'
import FullResult from '@/view/fullResult'
import TypeResult from '@/view/typeResult'
import { PatientAssessment } from '@prisma/client'
import React, { useEffect, useState, useTransition } from 'react'
import { AiOutlineArrowRight } from 'react-icons/ai'

type account = {
    id: string,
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

export default function Page() {
    const [page, setPage] = useState(0)
    const [isPending, startTransition] = useTransition()
    const [accountData, setAccountData] = useState<account[]>([])
    const [patientData, setPatientData] = useState<PatientAssessment[]>([])
    const [fullDataResult, setFullDataResult] = useState<PatientAssessmentModel[]>([])
    const [selectedPatientCode, setSelectedPatientCode] = useState<string>("")
    const [selectedPatientCode2, setSelectedPatientCode2] = useState<string>("")
    // const [todayData, setTodayData] = useState<PatientAssessmentModel[]>([])
    
    const changeStatus = (newData: number, patientCode?: string ,patientCode2?: string ) => {
        setPage(newData)
        if (patientCode) {
            setSelectedPatientCode(patientCode)
        }
        if (patientCode2) {
            setSelectedPatientCode2(patientCode2)
        }
    }

    useEffect(() => {
        // Fetch data when component mounts
        const fetchData = async () => {
            startTransition(async () => {
                const accountPatientData = await fetchAccount()
                setAccountData(accountPatientData)
                
                // If we have patients and no selected patient yet, select the first one by default
                if (accountPatientData.length > 0 && !selectedPatientCode) {
                    setSelectedPatientCode(accountPatientData[0].id)
                }
                if (accountPatientData.length > 0 && !selectedPatientCode2) {
                    setSelectedPatientCode2(accountPatientData[0].codePatient)
                }
            })
        }

        const fetchDataPatient = async () => {
            startTransition(async () => {
                const patientDataResult = await fetchPatientData()
                setPatientData(patientDataResult)
            })
        }

        const all = async () => {
            startTransition(async () => {
                const patientDataResult = await fullData()
                setFullDataResult(patientDataResult)
            })
        }
        
        fetchData()
        fetchDataPatient()
        all()

    // const isToday = (date: Date) => {
    //     const today = new Date();
    //     return date.getDate() === today.getDate() &&
    //         date.getMonth() === today.getMonth() &&
    //         date.getFullYear() === today.getFullYear();
    // };

    // const todayData = data.filter(item => isToday(new Date(item.createdAt)));
    // setTodayData(fullDataResult.filter(item => isToday(new Date(item.createdAt))))

    }, [selectedPatientCode , selectedPatientCode2])

    const Stat = () => {
        return (
            <div className="w-full flex items-center flex-col text-gray-500">
                <div className='flex items-center justify-between w-full'>
                    <div className='w-3/4'>
                        <p className='mb-3 text-xl font-bold'>Tous les patients</p>
                        <h1 className='text-5xl font-bold text-violet-400'>{accountData.length} <span className='text-xl font-medium relative bottom-3 text-gray-500'>patient</span></h1>
                    </div>
                    <div className='w-[20%] ml-[5%] rounded-full border-2 border-violet-400 h-[78%] flex items-center justify-center bg-violet-100' onClick={()=>{setPage(1)}}>
                        <AiOutlineArrowRight className='text-3xl text-violet-400 font-bold ' />
                    </div>
                </div>

                <br />
                <hr className='border-2 border-gray-200 w-full' />
                <br />

                <div className='flex items-center justify-between w-full'>
                    <div className='w-3/4'>
                        <p className='mb-3 text-xl font-bold'>Résultats d`aujourd`hui</p>
                        <h1 className='text-5xl font-bold text-yellow-400'>1<span className='text-xl font-medium relative bottom-3 pl-3 text-gray-500'>résultat</span></h1>
                    </div>
                    <div className='w-[20%] ml-[5%] rounded-full border-2 border-yellow-400 h-[78%] flex items-center justify-center bg-yellow-100' onClick={()=>{setPage(2)}}>
                        <AiOutlineArrowRight className='text-3xl text-yellow-400 font-bold ' />
                    </div>
                </div>

                <br />
                <hr className='border-2 border-gray-200 w-full' />
                <br />

                <div className='flex items-center justify-between w-full'>
                    <div className='w-3/4'>
                        <p className='mb-3 text-xl font-bold'>Resultats corrects</p>
                        <h1 className='text-5xl font-bold text-green-400'>7 <span className='text-xl font-medium relative bottom-3 text-gray-500'>résultat</span></h1>
                    </div>
                    <div className='w-[20%] ml-[5%] rounded-full border-2 border-green-400 h-[78%] flex items-center justify-center bg-green-100' onClick={()=>{setPage(3)}}>
                        <AiOutlineArrowRight className='text-3xl text-green-400 font-bold ' />
                    </div>
                </div>

                <br />
                <hr className='border-2 border-gray-200 w-full' />
                <br />

                <div className='flex items-center justify-between w-full'>
                    <div className='w-3/4'>
                        <p className='mb-3 text-xl font-bold'>Ces graves</p>
                        <h1 className='text-5xl font-bold text-red-400'>5 <span className='text-xl font-medium relative bottom-3 text-gray-500'>résultat</span></h1>
                    </div>
                    <div className='w-[20%] ml-[5%] rounded-full border-2 border-red-400 h-[78%] flex items-center justify-center bg-red-100' onClick={()=>{setPage(4)}}>
                        <AiOutlineArrowRight className='text-3xl text-red-400 font-bold ' />
                    </div>
                </div>
            </div>
        )
    }

    return (
        <main>
            <div className={`w-screen h-[25vh] fixed top-0 left-0 bg-gradient-to-r from-blue-50 via-blue-200 via-50% to-blue-50 z-10 flex flex-col justify-center items-center`}>
                <h1 className='text-5xl font-bold text-gray-400 w-full text-center'>Eclipsa</h1>
                <br />
                <p className={`text-lg text-gray-500 pl-8 pr-8 text-center`}>
                    Suivi les patientes
                </p>
            </div>
            {isPending ? (
                <div className='h-[78vh] absolute w-full bottom-0 left-0 z-20 rounded-t-4xl border-t-4 border-blue-300 flex flex-col items-center justify-center p-10 mt-[22vh] bg-white'>
                    <span className="loading text-gray-500 w-[30%] loading-ring "></span>
                </div>
            ):(
            <div className=' h-[78vh] absolute w-full bottom-0 left-0 z-20 rounded-t-4xl border-t-4 border-blue-300 flex flex-col items-center justify-center p-10 mt-[22vh] bg-white overflow-x-scroll'>
                {isPending ? (
                    <div>Loading...</div>
                ) : (
                    page === 0 ? (
                        <Stat />
                    ) : page === 1 ? (
                        <AllPatient changeStatus={changeStatus} data={accountData} />
                    ) : page === 2 ? (
                        <TypeResult changeStatus={changeStatus} data={fullDataResult} type='1' />
                    ) : page === 3 ? (
                        <TypeResult changeStatus={changeStatus} data={fullDataResult} type='2' />
                    ) : page === 4 ? (
                        <TypeResult changeStatus={changeStatus} data={fullDataResult} type='3' />
                    ) : (
                        <FullResult 
                            data={patientData} 
                            codePatient={selectedPatientCode} 
                            changeStatus={changeStatus} 
                            codePatient2={selectedPatientCode2} 
                        />
                    )
                )}
            </div>
            )}
        </main>
    )
}