import { Minus, Plus } from 'lucide-react';
import React, { useState } from 'react'

export default function QACard({ faq }) {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className='flex flex-col gap-3 justify-between'>
            <div className='flex justify-between w-full'>
                <p className='font-medium'>{faq.Q}</p>
                {isOpen ? <Minus onClick={() => setIsOpen(!isOpen)} /> : <Plus onClick={() => setIsOpen(!isOpen)} />}
            </div>
            {isOpen ?
                <div>
                    <div className='text-left bg-[#0E6C7F]/10 p-[16px]'>
                        {faq.A}
                    </div>
                    <hr className='text-[#CDD9E3]' />
                </div>
                :
                ""
            }
            {!isOpen && <hr className='text-[#CDD9E3]' />}
        </div>
    )
}
