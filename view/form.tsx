'use client'
import createAssessment from '@/model/insert';
import React, { useState, useTransition } from 'react'
import { translations, Language } from './translations';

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

type dataSaving = {
    accountId : string,
    paSys : string,
    paDia : string,
    poids : number,
    proteinurie : string,
    cephalees: boolean;
    nausees: boolean;
    troubles: boolean;
    brulures: boolean;
    proteinurie2 : string
}

type FormProps = {
    id: string;
    onFormChange: (data: string) => void;
    onResult: (data: dataResult) => void;
    language: Language;
};

export default function Form({ id, onFormChange , onResult, language }: FormProps) {

    const t = translations[language];


    const [selected, setSelected] = useState('');
    const [selected2, setSelected2] = useState('');
    const [poids, setPoids] = useState(30);
    const [paSys, setPaSys] = useState('');
    const [paDia, setPaDia] = useState('');
    const [symptoms, setSymptoms] = useState({
        cephalees: false,
        nausees: false,
        troubles: false,
        brulures: false,
    });

    const [,startTransition] = useTransition()

    const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, checked } = e.target;
        setSymptoms(prev => ({
            ...prev,
            [name]: checked
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const data = {
            id,
            paSys,
            paDia,
            poids,
            proteinurie: selected,
            symptoms,
            proteinurie2: selected2,
        };

        const newAssessmentInsetr:dataSaving = {
            accountId : id,
            paSys,
            paDia,
            poids,
            proteinurie: selected,
            cephalees : symptoms.cephalees,
            nausees : symptoms.nausees,
            troubles : symptoms.troubles,
            brulures : symptoms.brulures,
            proteinurie2: selected2,
        }

        startTransition(async ()=>{
            const result = await createAssessment(newAssessmentInsetr)
            if (result) {
                onResult(data);
                
                // Process the alert logic
                if (Number(paSys) > 140 && Number(paDia) < 90)
                    onFormChange(`Tension artérielle : ( pa sys ) est plus que 140 !${selected === "+++" ? ' avec protéinurie = +++ !':selected === "++" ? ' avec protéinurie = ++ !':''}`)
                else if (Number(paDia) >= 90 && Number(paSys) < 140)
                    onFormChange(`Tension artérielle : ( pa dia ) est plus que 90 ! ${selected === "+++" ? ' avec protéinurie = +++ !':selected === "++" ? ' avec protéinurie = ++ !':''}`)
                else if (Number(paDia) >= 90 && Number(paSys) >= 140)
                    onFormChange(`Tension artérielle : ( pa dia ) est plus que 90 et ( pa sys ) plus que 140 ! ${selected === "+++" ? ' avec protéinurie = +++ !':selected === "++" ? ' avec protéinurie = ++ !':''}`)
                else if (selected === "+++" && Number(paDia) < 90 && Number(paSys) < 140)
                    onFormChange(`protéinurie est plus que : +++ !`)
                else if (selected === "++" && Number(paDia) < 90 && Number(paSys) < 140)
                    onFormChange(`protéinurie est plus que : ++ !`)
                else if (selected2 === "-")
                    onFormChange(`mouvement foetaux : - !`)
                else 
                    onFormChange("1")
            } else {
                alert(t.insertError)
            }
            
        })

    };

    const options = [
        { label: '-', value: '-' },
        { label: '+', value: '+' },
        { label: '++', value: '++' },
        { label: '+++', value: '+++' },
    ];

    const options2 = [
        { label: '-', value: '-' },
        { label: '+', value: '+' },
    ];

    const SelectRadio = () => (
        <div className={`flex ${language === 'ar' ? 'space-x-reverse' : ''} space-x-4`}>
            {options.map((option) => (
                <label key={option.value}>
                    <input
                        type="radio"
                        name="rating1"
                        value={option.value}
                        checked={selected === option.value}
                        onChange={() => setSelected(option.value)}
                        className="hidden"
                        required
                    />
                    <div className={`cursor-pointer px-4 py-2 rounded-xl border w-14 text-center text-lg text-gray-600
                        ${selected === option.value ? 'bg-green-100 text-gray-600 border-green-400' : 'bg-white text-gray-700 border-gray-300'}
                        transition`}>
                        {option.label}
                    </div>
                </label>
            ))}
        </div>
    );

    const SelectRadio2 = () => (
        <div className="flex justify-center">
            {options2.map((option) => (
                <label key={option.value} className={`${language === 'ar' ? 'ml-2 mr-2' : 'ml-2 mr-2'} text-xl`}>
                    <input
                        type="radio"
                        name="rating2"
                        value={option.value}
                        checked={selected2 === option.value}
                        onChange={() => setSelected2(option.value)}
                        className="hidden w-24 text-xl"
                        required
                    />
                    <div className={`cursor-pointer px-4 py-2 rounded-xl border text-center text-xl text-gray-600 w-24
                        ${selected2 === option.value ? 'bg-green-100 text-gray-600 border-green-400' : 'bg-white text-gray-700 border-gray-300'}
                        transition`}>
                        {option.label}
                    </div>
                </label>
            ))}
        </div>
    );

    return (
        <form onSubmit={handleSubmit} className='w-screen h-[66vh] absolute bottom-0 left-0 z-20  rounded-t-4xl border-t-4 border-purple-300 flex flex-col items-center p-10 pt-16 mb-[12vh] bg-white overflow-x-scroll'>
            <div className='w-full'>
                <hr className=' border-gray-300 w-full' />
                <div className=' text-gray-600  flex items-center justify-center'>
                    <p className='bg-white p-3 text-lg font-bold relative bottom-7'>{t.tensionArterielle}</p>
                </div>
                <div className='flex justify-around'>
                    <input
                        type="number"
                        placeholder={t.paSys}
                        value={paSys}
                        required
                        onChange={(e) => setPaSys(e.target.value)}
                        className='rounded-4xl border-2 border-gray-300 h-14 pl-5 w-[40%] text-gray-400' />
                    <input
                        type="number"
                        placeholder={t.paDia}
                        value={paDia}
                        required
                        onChange={(e) => setPaDia(e.target.value)}
                        className='rounded-4xl border-2 border-gray-300 h-14 pl-5 w-[40%] text-gray-400' />
                </div>
            </div>

            <br />
            <br />
            <div className='w-full'>
                <hr className=' border-gray-300 w-full' />
                <div className=' text-gray-600  flex items-center justify-center'>
                    <p className='bg-white p-3 text-lg font-bold relative bottom-7'>{t.poids}</p>
                </div>
                <p className='text-gray-500 text-lg relative bottom-3 w-full text-center'>{t.poidsValue} : {poids}</p>
                <input
                    type="range"
                    min={20}
                    max={120}
                    value={poids}
                    required
                    onChange={(e) => setPoids(Number(e.currentTarget.value))}
                    className="range text-blue-300 [--range-bg:gray] [--range-thumb:pink] [--range-fill:0]" />
            </div>

            <br />
            <br />
            <div>
                <hr className=' border-gray-300 w-full' />
                <div className=' text-gray-600  flex items-center justify-center'>
                    <p className='bg-white p-3 text-lg font-bold relative bottom-7'>{t.proteinurie}</p>
                </div>
                <p className='text-gray-400 text-lg relative bottom-3 w-full text-center'>{t.chooseOne}</p>
                <SelectRadio />
            </div>

            <br />
            <br />
            <div className='w-full'>
                <hr className=' border-gray-300 w-full' />
                <div className=' text-gray-400  flex items-center justify-center'>
                    <p className='bg-white p-3 text-lg font-bold relative bottom-7'>{t.symptoms}</p>
                </div>
                <div className='w-full flex justify-center '>
                    <div className={`flex flex-col ${language === 'ar' ? 'items-end' : 'items-start'} w-[70%]`}>
                        <label className="fieldset-label text-gray-700 pb-3 flex items-center gap-2 w-full">
                            <input type="checkbox" name="cephalees" checked={symptoms.cephalees} onChange={handleCheckboxChange} className="checkbox checkbox-primary" />
                            <span>{t.cephalees}</span>
                        </label>
                        <label className={`fieldset-label text-gray-700 pb-3 ${language === 'ar' ? 'w-full' : 'w-[110%]'} flex items-center gap-2`}>
                            <input type="checkbox" name="nausees" checked={symptoms.nausees} onChange={handleCheckboxChange} className="checkbox checkbox-primary" />
                            <span>{t.nausees}</span>
                        </label>
                        <label className="fieldset-label text-gray-700 pb-3 flex items-center gap-2 w-full">
                            <input type="checkbox" name="troubles" checked={symptoms.troubles} onChange={handleCheckboxChange} className="checkbox checkbox-primary" />
                            <span>{t.troubles}</span>
                        </label>
                        <label className="fieldset-label text-gray-700 flex items-center gap-2 w-full">
                            <input type="checkbox" name="brulures" checked={symptoms.brulures} onChange={handleCheckboxChange} className="checkbox checkbox-primary" />
                            <span>{t.brulures}</span>
                        </label>
                    </div>
                </div>

                <br />
                <br />
                <div>
                    <hr className=' border-gray-300 w-full' />
                    <div className=' text-gray-600  flex items-center justify-center'>
                        <p className='bg-white p-3 text-lg font-bold relative bottom-7'>{t.mouvementsFoetaux}</p>
                    </div>
                    <p className='text-gray-400 text-lg relative bottom-3 w-full text-center'>{t.chooseOne}</p>
                    <SelectRadio2 />
                </div>

                <br />
                <br />
                <div className='flex justify-center'>
                    <button type="submit" className="btn btn-primary w-3/4 h-14 rounded-3xl text-xl">{t.save}</button>
                </div>
            </div>
        </form>
    )
}