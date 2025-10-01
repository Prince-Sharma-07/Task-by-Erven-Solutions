import React from 'react'

export default function FeatureCard({feature}) {
  return (
    <div className='rounded-[16px] w-[592px] h-[300px] relative drop-shadow-[0px_2px_4px_-2px_rgba(0,0,0,0.6)] border-[1px] border-[#CCD1CD]'>
      <div className='absolute rounded-[16px] h-full w-full bg-gradient-to-b from-transparent via-transparent to-[#123033]'> </div>
      <img src={feature.image} alt="features" className='h-full w-full rounded-[16px] object-cover'/>
      <div className='absolute z-10 bottom-4 w-full flex flex-col text-white px-6'>
      <h3 className='font-bold text-[20px] font-[arial]'>{feature.title}</h3>
      <p className='text-white/80 text-[14px]'>{feature.description}</p>
      </div>
    </div>
  )
}
