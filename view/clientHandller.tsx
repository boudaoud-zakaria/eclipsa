'use client'
import Form from '@/view/form';
import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react'
import { FaPhoneAlt } from 'react-icons/fa';
import { IoIosContact, IoLogoWhatsapp } from "react-icons/io";
import { IoHomeOutline } from "react-icons/io5";
import { LuArchive } from "react-icons/lu";
import { MdAttachEmail } from 'react-icons/md';

type dataType = {
    id : string;
}
export default function ClientHandller({id} : dataType) {

  type dataResult = {
      id : string,
      paSys : string,
      paDia : string,
      poids : number,
      proteinurie : string,
      symptoms: {
          cephalees: boolean;
          nausees: boolean;
          troubles: boolean;
          brulures: boolean;
      },
      proteinurie2 : string
  }


  const [alert , setAlert] = useState("0")
  const [result , setResult] = useState<dataResult>()

  const handleFormChange = (data: string) => {
      setAlert(data);
  };

  const handleValidationResult = (data: dataResult) => {
      setResult(data);
  };

  const trueSymptoms = Object.entries(result?.symptoms || '')
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  .filter(([_, value]) => value)
  .map(([key]) => key);

  return (
      <div>
          <div className={`w-screen h-[25vh] fixed top-0 left-0 ${alert === "0" ? 'bg-gradient-to-r from-pink-50 via-purple-200 via-50% to-pink-50' : alert === "1" ? 'bg-gradient-to-r from-green-50 via-green-200 via-50% to-green-50' : 'bg-gradient-to-r from-red-50 via-red-200 via-50% to-red-50'}  z-10 flex flex-col justify-center items-center`}>
              <h1 className='text-5xl font-bold text-gray-400 w-full text-center'>Eclipsa</h1>
              <br />
              <p className={`text-lg ${alert === "0" ? 'text-gray-500' : alert === "1" ? 'text-gray-500' :  'text-red-600'} pl-8 pr-8 text-center`}>
                  {alert === "0" ? 'veuillez saisir toutes les données corrects pour votre suivi' : 'vous devez consulter les urgences'}
              </p>
          </div>
          {alert === "0" ? <Form id={id} onFormChange={handleFormChange} onResult={handleValidationResult}/> :
          alert === "1" ? 
          <div className='w-screen h-[66vh] absolute bottom-0 left-0 z-20  rounded-t-4xl border-t-4 border-green-500 flex flex-col items-center p-10 pt-16 mb-[12vh] bg-white overflow-x-scroll'>
              <div className='w-full h-[45%] flex items-center justify-center'>
                  <Image src={'/done.svg'} alt='alert' width={220} height={220} />
              </div>
              <div className='h-[55%] flex flex-col items-center justify-around pt-6'>
                  <p className='pl-4 pr-4 text-lg text-gray-600 text-center'>pa dia : {result?.paDia} , pa sys : {result?.paSys}</p>
                  <p className='pl-4 pr-4 text-lg text-gray-600 text-center'>Poids : {result?.poids} , protéinurie : {result?.proteinurie} </p>
                  <p className='pl-4 pr-4 text-lg text-gray-600 text-center'>Symptômes : -
                  {trueSymptoms.map(symptom => (
                      <span key={symptom}> {symptom} -</span>
                  ))}
                  </p>
                  {/* <p className='pl-8 pr-8 text-lg text-gray-600 text-center'>brulures : {result?.symptoms.brulures} , cephalees : {result?.symptoms.cephalees} </p>
                  <p className='pl-8 pr-8 text-lg text-gray-600 text-center'>nausees : {result?.symptoms.nausees} , troubles : {result?.symptoms.troubles} </p> */}
                  
                  <p className='pl-4 pr-4 text-lg text-gray-600 text-center'>Mouvements fœtaux : {result?.proteinurie2}</p>
                  <br />
                  <button onClick={()=>setAlert("0")} className="btn btn-primary btn-outline w-3/4 h-14 rounded-3xl text-xl">Formulaire</button>
              </div>
          </div>
          :<div className='w-screen h-[66vh] absolute bottom-0 left-0 z-20  rounded-t-4xl border-t-4 border-red-500 flex flex-col items-center p-10 pt-16 mb-[12vh] bg-white overflow-x-scroll'>
              <div className='w-full h-[45%] flex items-center justify-center'>
                  <Image src={'/alert.svg'} alt='alert' width={300} height={300} />
              </div>
              <div className='h-[55%] flex flex-col items-center justify-around pt-6'>
                  <p className='pl-8 pr-8 text-xl text-red-400 text-center'>{alert}</p>
                  {/* <br /> */}
                  <p className='text-center text-gray-500 text-lg'>contact d`urgence</p>
                  {/* <br /> */}
                  <div className='w-full flex justify-around pl-8 pr-8'>
                      <Link className='border-2 border-gray-400 rounded-full text-xl p-3 text-gray-500' href={''}><FaPhoneAlt /></Link>
                      <Link className='border-2 border-gray-400 rounded-full text-xl p-3 text-gray-500' href={''}><IoLogoWhatsapp /></Link>
                      <Link className='border-2 border-gray-400 rounded-full text-xl p-3 text-gray-500' href={''}><MdAttachEmail /></Link>
                  </div>
              </div>
          </div> }
          
          <div className={`w-screen h-[13vh] pt-5 flex  justify-center fixed bottom-0 left-0 z-30 bg-white`}>
              <div className={`w-[80%] h-[70%] ${alert === "0" ? 'bg-gradient-to-r from-pink-50 via-purple-200 via-50% to-pink-50 border-4 border-purple-300' : alert === "1" ? 'bg-gradient-to-r from-green-50 via-green-200 via-50% to-green-50 border-4 border-green-300' :  'bg-gradient-to-r from-red-50 via-red-200 via-50% to-red-50 border-2 border-red-600'} rounded-4xl flex items-center justify-around`}>
                  <a href={`/${id}/stat`}  className='text-2xl text-gray-400 font-bold'><LuArchive /></a>
                  <button className='text-4xl text-gray-400 font-bold' onClick={()=>{setAlert("0")}}><IoHomeOutline /></button>
                  <button className='text-3xl text-gray-400 font-bold'><IoIosContact /></button>
              </div>
          </div>
      </div>
  )
}
