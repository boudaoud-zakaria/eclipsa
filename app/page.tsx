"use client"
import {React , useStat, useState} from 'react';
import Image from 'next/image';
import SimpleQrScanner from './simpleQrScanner';

export default function Home() {

  const [status , setStatus] = useState(false);

  

  return (
    <div className='w-screen h-screen flex flex-col justify-center items-center bg-white'>
      <div className='w-full h-[15%] flex justify-center items-center text-purple-500 text-6xl font-bold bg-gradient-to-r from-pink-50 via-pink-200 via-50% to-pink-50 border-b-4 border-purple-300'>
        <h1>Eclipsa</h1>
      </div>
      <div className='w-full h-[35%] flex justify-center items-center'>
        <Image src='/login.png' alt='Description of the image' className='w-[80%]' width={200} height={200} />
      </div>
      <div className='h-[50%] w-full flex flex-col justify-center items-center relative bottom-10'>
        {
          status === false? (
            <>
            <p className='text-4xl text-gray-400 font-bold h-[20%]'> se connecter</p>
            <input type="number" placeholder="code patient" className="input" className='h-14 w-[70%] rounded-3xl bg-white border-2 border-gray-400 pl-3 text-gray-400 text-center text-xl' />
            <br />
            <br />
            <button className='h-14 bg-gradient-to-r from-pink-100  via-purple-400 via-50% to-pink-100 rounded-3xl shadow-2xl w-[70%] text-2xl'>Valider</button>
            <br />
            <button className='h-14 bg-gradient-to-r from-pink-100 via-purple-400 via-50% to-pink-100 rounded-3xl shadow-2xl w-[70%] text-2xl' onClick={()=>setStatus(true)} >QR code</button>
            </>
          ) : (
            <div className='h-[80%] w-[80%]  flex flex-col justify-center items-center '>
              <SimpleQrScanner />
              <br />
              <button className='h-14 bg-gradient-to-r from-pink-100 via-purple-400 via-50% to-pink-100 rounded-3xl shadow-2xl w-[70%] text-2xl' onClick={()=>setStatus(false)}>code patient</button>
            </div>
          )
        }

      </div>
    </div>
  );
}
