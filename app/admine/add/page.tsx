"use client"
import fetchAccount from '@/model/fetch'
import { addAccount, deleteAccountPatient } from '@/model/validate'
import React, { useEffect, useState, useTransition } from 'react'
import { IoMdClose } from 'react-icons/io'

type account = {
    id: string,
    codePatient: string
}

export default function page() {

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [accountData, setAccountData] = useState<account[]>([])
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [codePatient, setCodePatient] = useState<string>('');
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [validation , setValidation] = useState(true)
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [isPending, startTransition] = useTransition()

  // eslint-disable-next-line react-hooks/rules-of-hooks
  useEffect(() => {
    // Fetch data when component mounts
    const fetchData = async () => {
        startTransition(async () => {
            const accountPatientData = await fetchAccount()
            setAccountData(accountPatientData)
            
        })
    }
    fetchData()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async()=>{
      const res = await addAccount(codePatient);
      if(res !== '0'){
        window.location.href = `/admine/add`;
      } else {
        setValidation(false)
        setCodePatient('');
        // alert('Code patient incorrect');
      }
    })
  }

  const deleteAccount = (id: string) => {
    console.log("id data " , id);
    startTransition(async()=>{
      const res = await deleteAccountPatient(id);
      if(res !== '0'){
        window.location.href = `/admine/add`;
      } else {

        // alert('Code patient incorrect');
      }
    })
  }

  return (
    <main>
      <div className={`w-screen h-[25vh] fixed top-0 left-0 bg-gradient-to-r from-green-50 via-green-200 via-50% to-green-50 z-10 flex flex-col justify-center items-center`}>
          <h1 className='text-5xl font-bold text-gray-400 w-full text-center'>Eclipsa</h1>
          <br />
          <p className={`text-lg text-gray-500 pl-8 pr-8 text-center`}>
              gestion des comptes patients
          </p>
      </div>
      <div className=' h-[78vh] absolute w-full bottom-0 left-0 z-20 rounded-t-4xl border-t-4 border-green-300 flex flex-col items-center justify-center p-10 mt-[22vh] bg-white overflow-x-scroll'>
      <div className='w-full h-full'>
        <form className='flex flex-col items-center justify-between w-full' onSubmit={handleSubmit}>
            {
              validation === true ? (
                <p className='w-full text-3xl text-gray-300 font-bold text-center'>Ajouter un compte</p>
              ):(
                <p className=' text-red-400 text-2xl font-bold text-center'> code patient incorrecte </p>
              )
            }
            <br />
            <input type="number" placeholder="code patient" className='input w-[80%] rounded-3xl bg-white border-2 border-gray-400 pl-3 text-gray-400 text-center text-xl h-14'
            onChange={(e) => setCodePatient(e.target.value)}
            value={codePatient}
            required
            />
            <br />
            <button type='submit' className='btn w-[80%] rounded-3xl btn-accent text-white font-bold text-xl h-14'>
                Ajouter
            </button>
            <br />
        </form>
        <br />
        <hr className='w-full border-2 border-gray-200' />
        <br />
        {isPending ? (
            <div className='h-[78vh] absolute w-full bottom-0 left-0 z-20 rounded-t-4xl border-t-4 border-blue-300 flex flex-col items-center justify-center p-10 mt-[22vh] bg-white'>
                <span className="loading text-gray-500 w-[30%] loading-ring "></span>
            </div>
        ):(
        <div className='flex flex-col items-center w-full overflow-x-scroll pb-10'>
            {
                accountData.map((item, index) => (
                    <div key={index} className='m-10 text-gray-400shadow-xl rounded-xl mb-2 mt-5 p-5 w-full bg-green-50 border-2 border-green-400'>
                        <div className='w-full text-center'>
                            <div 
                                className='text-gray-400 text-2xl font-bold shadow-lg flex items-center justify-between '
                            >
                                <span>{item.codePatient}</span>
                                <div className='w-[20%] ml-[5%] rounded-full border-2 border-violet-400 h-16 flex items-center justify-center bg-violet-100' onClick={() => {deleteAccount(item.id)}}>
                                    <IoMdClose className='text-3xl text-violet-400 font-bold ' />
                                </div>
                            </div>
                        </div>
                    </div>
                ))
            }
        </div>
        )}
    </div>
    </div>
    </main>
  )
}
