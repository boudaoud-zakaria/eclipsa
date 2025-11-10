'use client'
import Link from 'next/link'
import React, { useState } from 'react'
import { AiOutlineClose } from 'react-icons/ai'
import { IoIosContact } from 'react-icons/io'
import { IoCheckmarkDoneOutline, IoHomeOutline } from 'react-icons/io5'
import { LuArchive } from 'react-icons/lu'
import { MdLanguage } from 'react-icons/md'

// Translations for the statistics page
const translations = {
    fr: {
        title: 'Eclipsa',
        subtitle: 'historique de suivi',
        viewAllResults: 'voir tous les résultats',
        tensionArterielle: 'Tension artérielle',
        paDia: 'pa Dia',
        paSys: 'pa Sys',
        poids: 'Poids',
        proteinurie: 'Protéinurie',
        symptoms: 'Symptomes',
        cephalees: 'cephalees',
        nausees: 'nausees',
        troubles: 'troubles',
        brulures: 'brulures',
        mouvementsFoetaux: 'Mouvements foetaux',
        at: 'à'
    },
    ar: {
        title: 'إكليبسا',
        subtitle: 'سجل المتابعة',
        viewAllResults: 'عرض جميع النتائج',
        tensionArterielle: 'ضغط الدم',
        paDia: 'الانبساطي',
        paSys: 'الانقباضي',
        poids: 'الوزن',
        proteinurie: 'البروتين في البول',
        symptoms: 'الأعراض',
        cephalees: 'صداع',
        nausees: 'غثيان',
        troubles: 'اضطرابات بصرية',
        brulures: 'حرقة المعدة',
        mouvementsFoetaux: 'حركات الجنين',
        at: 'في'
    }
} as const;

type Language = keyof typeof translations;

type SerializedAssessment = {
    id: string
    accountId: string
    paSys: string
    paDia: string
    poids: number
    proteinurie: string
    cephalees: boolean
    nausees: boolean
    troubles: boolean
    brulures: boolean
    proteinurie2: string
    createdAt: string
    updatedAt: string
}

type Props = {
    initialData: SerializedAssessment[]
}

export default function StatisticsClient({ initialData }: Props) {
    const [language, setLanguage] = useState<Language>('fr');
    const t = translations[language];

    const rigthOrderData = [...initialData].reverse()

    const toggleLanguage = () => {
        setLanguage(prev => prev === 'fr' ? 'ar' : 'fr');
    };

    return (
        <main dir={language === 'ar' ? 'rtl' : 'ltr'}>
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

            <div className={`w-screen h-[25vh] fixed top-0 left-0 bg-gradient-to-r from-pink-50 via-purple-200 via-50% to-pink-50 z-10 flex flex-col justify-center items-center`}>
                <h1 className='text-5xl font-bold text-gray-400 w-full text-center'>{t.title}</h1>
                <br />
                <p className={`text-lg text-gray-500 pl-8 pr-8 text-center`}>
                    {t.subtitle}
                </p>
            </div>

            <div className='h-[66vh] absolute w-full bottom-0 left-0 z-20 rounded-t-4xl border-t-4 border-purple-300 flex flex-col items-center p-10 pt-16 mb-[12vh] bg-white overflow-y-scroll'>
                <p className='text-center w-full text-purple-400 font-bold text-2xl relative bottom-4'>{t.viewAllResults}</p>
                {
                    rigthOrderData.map((data) => {
                        const date = new Date(data.createdAt);
                        return (
                            <div key={data.id} className={`m-10 border-2 text-gray-400 border-gray-400 shadow-xl rounded-3xl mb-2 mt-5 p-5 w-full ${Number(data.paSys) >= 140 || Number(data.paDia) >= 90 || data.proteinurie === "+++" ? 'bg-gradient-to-r from-red-50 via-red-200 via-50% to-red-50' : 'bg-gradient-to-r from-green-50 via-green-200 via-50% to-green-50'} `}>
                                <ul className='w-full text-center'>
                                    <li className='text-gray-400 text-xl font-bold'>
                                        {date.getDate()} / {date.getMonth() + 1} / {date.getFullYear()} {t.at} {date.getHours()}:{date.getMinutes().toString().padStart(2, '0')}
                                    </li>
                                    <hr className='mt-2 mb-5 text-gray-500 text-lg' />
                                    <li className="text-gray-500 text-xl ">{t.tensionArterielle}</li>
                                    <li className="text-gray-500 text-xl mb-2 ">
                                        {t.paDia} : {data.paDia} --- {t.paSys} : {data.paSys}
                                    </li>
                                    <li className="text-gray-500 text-xl mb-2">{t.poids} : {data.poids}</li>
                                    <li className="text-gray-500 text-xl mb-2">
                                        {t.proteinurie} : <span className='text-2xl font-bold'>{data.proteinurie}</span>
                                    </li>
                                    <li className="text-gray-500 text-xl ">{t.symptoms}</li>
                                    <li className="text-gray-500 text-xl flex justify-center gap-2">
                                        {t.cephalees} : 
                                        <span className='relative top-1 text-2xl text-gray-500'>
                                            {data.cephalees ? (<IoCheckmarkDoneOutline />) : <AiOutlineClose />}
                                        </span>
                                    </li>
                                    <li className="text-gray-500 text-xl flex justify-center gap-2">
                                        {t.nausees} : 
                                        <span className='relative top-1 text-2xl text-gray-500'>
                                            {data.nausees ? (<IoCheckmarkDoneOutline />) : <AiOutlineClose />}
                                        </span>
                                    </li>
                                    <li className="text-gray-500 text-xl flex justify-center gap-2">
                                        {t.troubles} : 
                                        <span className='relative top-1 text-2xl text-gray-500'>
                                            {data.troubles ? (<IoCheckmarkDoneOutline />) : <AiOutlineClose />}
                                        </span>
                                    </li>
                                    <li className="text-gray-500 text-xl mb-2 flex justify-center gap-2">
                                        {t.brulures} : 
                                        <span className='relative top-1 text-2xl text-gray-500'>
                                            {data.brulures ? (<IoCheckmarkDoneOutline />) : <AiOutlineClose />}
                                        </span>
                                    </li>
                                    <li className="text-gray-500 text-xl ">
                                        {t.mouvementsFoetaux} <span className='text-2xl font-bold'>{data.proteinurie2}</span>
                                    </li>
                                </ul>
                            </div>
                        )
                    })
                }
            </div>

            <div className={`w-screen h-[13vh] pt-5 flex justify-center fixed bottom-0 left-0 z-30 bg-white`}>
                <div className={`w-[80%] h-[70%] bg-gradient-to-r from-pink-50 via-purple-200 via-50% to-pink-50 border-4 border-purple-300 rounded-4xl flex items-center justify-around`}>
                    <button className='text-2xl text-gray-400 font-bold'><LuArchive /></button>
                    <Link href={`/${rigthOrderData[0].accountId}`} className='text-4xl text-gray-400 font-bold'><IoHomeOutline /></Link>
                    <button className='text-3xl text-gray-400 font-bold'><IoIosContact /></button>
                </div>
            </div>
        </main>
    )
}