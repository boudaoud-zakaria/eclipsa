"use client"
import { useState, useTransition} from 'react';
import Image from 'next/image';
import SimpleQrScanner from './simpleQrScanner';
import validate from '@/model/validate';


export default function Home() {

  const [status , setStatus] = useState(false);
  const [codePatient, setCodePatient] = useState<string>('');
  const [validation , setValidation] = useState(true)
  const [,startTransition] = useTransition()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async()=>{
      const res = await validate(codePatient);
      if(res !== '0'){
        window.location.href = `/${res}`;
      } else {
        setValidation(false)
        setCodePatient('');
        // alert('Code patient incorrect');
      }
    })
  }

  return (
    <div className='w-screen h-screen flex flex-col justify-center items-center bg-white'>
      <div className='w-full h-[15%] flex justify-center items-center text-purple-500 text-5xl font-bold bg-gradient-to-r from-pink-50 via-pink-200 via-50% to-pink-50 border-b-4 border-purple-300'>
        <h1>Eclipsa</h1>
      </div>
      {
        !status && (
          <div className='w-full h-[35%] flex justify-center items-center'>
            <Image src='/login.png' alt='Description of the image' className='w-[80%]' width={200} height={200} />
          </div>
        )
      }
      <div className={`${status ? 'h-[85%]' : 'h-[50%]'} w-full flex flex-col justify-center items-center relative bottom-10`}>
        {
          status === false? (
            <form className='h-[80%] w-[80%] flex flex-col  justify-center items-center' onSubmit={handleSubmit}>
              {
                validation === true ? (
                  <p className='text-3xl text-gray-400 font-bold text-center'> se connecter</p>
                ):(
                  <p className=' text-red-400 font-bold text-center'> code patient incorrecte </p>
                )
              }
            <br />
            <input type="number" placeholder="code patient" className='input w-[80%] rounded-3xl bg-white border-2 border-gray-400 pl-3 text-gray-400 text-center text-xl h-14'
            onChange={(e) => setCodePatient(e.target.value)}
            value={codePatient}
            required
            />
            {/* <br /> */}
            <br />
            <button className='h-12 bg-gradient-to-r from-pink-100 mt-4 via-purple-400 via-50% to-pink-100 rounded-3xl shadow-2xl w-[80%] text-xl' type="submit">Valider</button>
            {/* <br /> */}
            {/* <button className='h-12 bg-gradient-to-r mt-5 from-pink-100 via-purple-400 via-50% to-pink-100 rounded-3xl shadow-2xl w-[80%] text-xl' onClick={()=>setStatus(true)} >QR code</button> */}
            </form>
          ) : (
            <div className='h-[100%] max-h-full w-[100%]  flex flex-col justify-around items-center pt-20'>
              <p className='text-4xl text-gray-400 font-bold'>QR code</p>
              {/* <br /> */}
              <SimpleQrScanner />
              {/* <br /> */}
              <button className='h-14 bg-gradient-to-r from-pink-100 via-purple-400 via-50% to-pink-100 rounded-3xl shadow-2xl w-[80%] text-xl' onClick={()=>setStatus(false)}>code patient</button>
            </div>
          )
        }

      </div>
    </div>
  );
}
