import React from 'react'

export default function ReviewCard() {
  return (
    <div className='rounded-md flex flex-col gap-4 p-4 pb-8 w-[323px] items-center bg-white border-[1px] border-[#CCD9E3]'>
        <div className='flex flex-col gap-3 items-center'>
        <img height={50} width={50} src="/Mahendra_Pratap_Singh.png" alt="" className='rounded-full object-cover object-top-left h-[50px] w-[50px]'/>
        <h2>Mahendra Pratap Singh</h2>
        <p>Retired Bank Manager, (Lucknow)</p>
         </div>
        <img src="/stars.svg" alt="" />
        <blockquote className='text-sm'>“Our group of five friends travelled to Pattaya and Bangkok—proof that adventure has no age! Traveon handled every detail with care: smooth transfers, clean and central hotels, and thoughtfully paced days. It was joyful, comfortable, and truly memorable.”</blockquote>
    </div>
  )
}
