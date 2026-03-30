'use client'
import Form from '@/view/form';
import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react'
import { FaPhoneAlt } from 'react-icons/fa';
import { IoIosContact, IoLogoWhatsapp } from "react-icons/io";
import { IoHomeOutline } from "react-icons/io5";
import { LuArchive } from "react-icons/lu";
import { MdAttachEmail, MdLanguage } from 'react-icons/md';
import { translations, Language } from './translations';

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

  const [language, setLanguage] = useState<Language>('fr');
  const t = translations[language];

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

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'fr' ? 'ar' : 'fr');
  };

  return (
      <div dir={language === 'ar' ? 'rtl' : 'ltr'}>
          {/* Language Toggle Button */}
          <button
            onClick={toggleLanguage}
            className={`fixed top-4 ${language === 'ar' ? 'left-4' : 'right-4'} z-50 bg-white border-2 border-purple-300 rounded-full p-3 shadow-lg hover:bg-purple-50 transition flex items-center gap-2`}
          >
            <MdLanguage className="text-2xl text-purple-600" />
            <span className="text-sm font-bold text-purple-600">
              {language === 'fr' ? 'عربي' : 'FR'}
            </span>
          </button>

          <div className={`w-screen h-[25vh] fixed top-0 left-0 ${alert === "0" ? 'bg-gradient-to-r from-pink-50 via-purple-200 via-50% to-pink-50' : alert === "1" ? 'bg-gradient-to-r from-green-50 via-green-200 via-50% to-green-50' : 'bg-gradient-to-r from-red-50 via-red-200 via-50% to-red-50'}  z-10 flex flex-col justify-center items-center`}>
              <h1 className='text-5xl font-bold text-gray-400 w-full text-center'>{t.title}</h1>
              <br />
              <p className={`text-lg ${alert === "0" ? 'text-gray-500' : alert === "1" ? 'text-gray-500' :  'text-red-600'} pl-8 pr-8 text-center`}>
                  {alert === "0" ? t.subtitle : t.consultMessage}
              </p>
          </div>
          {alert === "0" ? <Form id={id} onFormChange={handleFormChange} onResult={handleValidationResult} language={language}/> :
          alert === "1" ? 
          <div className='w-screen h-[66vh] absolute bottom-0 left-0 z-20  rounded-t-4xl border-t-4 border-green-500 flex flex-col items-center p-10 pt-16 mb-[12vh] bg-white overflow-x-scroll'>
              <div className='w-full h-[45%] flex items-center justify-center'>
                  <Image src={'/done.svg'} alt='alert' width={220} height={220} />
              </div>
              <div className='h-[55%] flex flex-col items-center justify-around pt-6'>
                  <p className='pl-4 pr-4 text-lg text-gray-600 text-center'>{t.paDiaLabel} : {result?.paDia} , {t.paSysLabel} : {result?.paSys}</p>
                  <p className='pl-4 pr-4 text-lg text-gray-600 text-center'>{t.poidsLabel} : {result?.poids} , {t.proteinurieLabel} : {result?.proteinurie} </p>
                  <p className='pl-4 pr-4 text-lg text-gray-600 text-center'>{t.symptomsLabel} : -
                  {trueSymptoms.map(symptom => (
                      <span key={symptom}> {symptom} -</span>
                  ))}
                  </p>
                  
                  <p className='pl-4 pr-4 text-lg text-gray-600 text-center'>{t.mouvementsFoetauxLabel} : {result?.proteinurie2}</p>
                  <br />
                  <button onClick={()=>setAlert("0")} className="btn btn-primary btn-outline w-3/4 h-14 rounded-3xl text-xl">{t.form}</button>
              </div>
          </div>
          :<div className='w-screen h-[66vh] absolute bottom-0 left-0 z-20  rounded-t-4xl border-t-4 border-red-500 flex flex-col items-center p-10 pt-16 mb-[12vh] bg-white overflow-x-scroll'>
              <div className='w-full h-[45%] flex items-center justify-center'>
                  <Image src={'/alert.svg'} alt='alert' width={300} height={300} />
              </div>
              <div className='h-[55%] flex flex-col items-center justify-around pt-6'>
                  <p className='pl-8 pr-8 text-xl text-red-400 text-center'>{alert}</p>
                  <p className='text-center text-gray-500 text-lg'>{t.contactUrgence}</p>
                  <div className='w-full flex justify-around pl-8 pr-8'>
                      <Link className='border-2 border-gray-400 rounded-full text-xl p-3 text-gray-500' href={'tel:+213659522364'}><FaPhoneAlt /></Link>
                      <Link className='border-2 border-gray-400 rounded-full text-xl p-3 text-gray-500' href={'https://wa.me/213659522364'}><IoLogoWhatsapp /></Link>
                      <Link className='border-2 border-gray-400 rounded-full text-xl p-3 text-gray-500' href={'mailto:marouaroro56@gmail.com'}><MdAttachEmail /></Link>
                  </div>
              </div>
          </div> }
          
          <div className={`w-screen h-[13vh] pt-5 flex  justify-center fixed bottom-0 left-0 z-30 bg-white`}>
              <div className={`w-[80%] h-[70%] ${alert === "0" ? 'bg-gradient-to-r from-pink-50 via-purple-200 via-50% to-pink-50 border-4 border-purple-300' : alert === "1" ? 'bg-gradient-to-r from-green-50 via-green-200 via-50% to-green-50 border-4 border-green-300' :  'bg-gradient-to-r from-red-50 via-red-200 via-50% to-red-50 border-2 border-red-600'} rounded-4xl flex items-center justify-around`}>
                  <a href={`/${id}/stat`}  className='text-2xl text-gray-400 font-bold'><LuArchive /></a>
                  <button className='text-4xl text-gray-400 font-bold' onClick={()=>{setAlert("0")}}><IoHomeOutline /></button>
                  <a href={'/help'} className='text-3xl text-gray-400 font-bold'><IoIosContact /></a>
              </div>
          </div>
      </div>
  )
}
