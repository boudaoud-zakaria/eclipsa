"use client"
import React, { useState } from 'react';
import { QrReader } from 'react-qr-reader';

export default function Home() {
  const [data, setData] = useState('No result');
  return (
    <div>
      <h2>Scan QR Code</h2>
      <div style={{ width: '300px', margin: '0 auto' }}>
        <QrReader
          constraints={{ facingMode: 'environment' }}
          onResult={(result, error) => {
            if (result) {
              setData(result?.getText);
            }
            
            if (error) {
              console.info(error);
            }
          }}
          // style={{ width: '100%' }}
          className='w-full'
        />
      </div>
      <p>Scanned data: {data}</p>
    </div>
  );
}
