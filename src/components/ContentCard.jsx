import React from 'react'

export default function ContentCard() {
  return (
    <div className='w-[300px] h-[400px] relative rounded-2xl'>
      <img src="/content-bg.png" alt="" className='h-full w-full object-cover rounded-2xl' />
      <div className='absolute inset-0 bg-gradient-to-b from-[#000000]/60 via-[#000000]/0 to-[#000000]/60 rounded-2xl'></div>
      <div className='p-4 absolute top-0 h-full w-full flex flex-col justify-between text-white items-center'>
        <div className='text-center flex flex-col gap-1'>
          <div className='text-[14px]'>Flipkart BBD 2024 | wellness festival</div>
          <h2 className='text-[18px] leading-6'>4 years of Spreading Joy at Flipkart during BBD sale</h2>
        </div>
        <button className='flex items-center gap-1 bg-white/30 backdrop-blur-xs rounded-2xl px-[16px] py-[4px] border-1'>View Details <img src="/arrow_right_alt.svg" alt="" /></button>
      </div>
    </div>
  )
}
