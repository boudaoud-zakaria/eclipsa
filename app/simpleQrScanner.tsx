'use client'
import React, { useEffect, useState } from 'react'
import { Html5QrcodeScanner } from 'html5-qrcode'
import './qrStyles.css'

export default function SimpleQrScanner() {

    const [scanResult , setScanResult] = useState('')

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
        };
    
        interface ErrorCallback {
            (err: string): void;
        }
    
        const error: ErrorCallback = function (err) {
            console.warn(err);
        };
    
        scanner.render(success , error);
    }, []);


    return (
        <div className='App text-center w-[80%] text-black'>
            <p className='text-4xl text-gray-400 font-bold'>QR code</p>
            <br />
            {scanResult !== '' 
            ? (<div>success scanning : {scanResult}</div>)
            : (<div className='p-10' id="reader"></div>)
            }
        </div>
    )
}
