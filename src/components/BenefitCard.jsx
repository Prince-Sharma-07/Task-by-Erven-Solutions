import React from 'react'

export default function BenefitCard({benefit}) {
  return (
    <div className='flex flex-col gap-3 h-[200px] w-[390px] px-[12px] py-[16px] items-center'>   
        <img src={benefit.image} alt="" height={64} width={64} className='image'/>
        <div className='flex flex-col gap-1 items-center'>
        <strong className='font-[arial] text-[20px]'>{benefit.title}</strong>
        <p className='text-[16px] text-[#505A57] text-center'>{benefit.description}</p>
        </div>
    </div>
  )
}
