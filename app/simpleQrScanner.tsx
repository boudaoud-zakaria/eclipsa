'use client'
import React, { useEffect, useState, useTransition } from 'react'
import { Html5QrcodeScanner } from 'html5-qrcode'
import './qrStyles.css'
import validate from '@/model/validate'

export default function SimpleQrScanner() {

    const [scanResult , setScanResult] = useState('')
    const [,startTransition] = useTransition()

    useEffect(()=>{
        const scanner = new Html5QrcodeScanner('reader', {
            qrbox: {
                width: 200,
                height: 200,
            },
            fps: 5,
        }, false) // 👈 third argument: verbose
    
        interface SuccessCallback {
            (result: string): void;
        }
    
        const success: SuccessCallback = function (result) {
            scanner.clear();
            setScanResult(result);
            // alert(result);
            startTransition(async()=>{
                const res = await validate(scanResult);
                if(res !== '0'){
                    window.location.href = `/${res}`;
                } else {
                    setScanResult('');
                    alert('Code patient incorrect');
                }
            })
        };
    
        interface ErrorCallback {
            (err: string): void;
        }
    
        const error: ErrorCallback = function (err) {
            console.warn(err);
        };
    
        scanner.render(success , error);
    }, [scanResult]);


    return (
        <div className='App text-center w-[80%] text-black'>
            {scanResult !== '' 
            ? (<div>success scanning : {scanResult}</div>)
            : (<div className='p-10' id="reader"></div>)
            }
        </div>
    )
}
