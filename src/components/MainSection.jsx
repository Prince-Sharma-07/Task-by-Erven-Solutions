import React from 'react'
import WaveBottom from './WaveBottom'
import OrganisationsSlider from './OrganisationsSlider'
import FeaturedSection from './FeaturedSection'

export default function MainSection() {

    return (
        <div>
            <WaveBottom />
            <div className='bg-white flex flex-col gap-8 items-center pb-8'>
                <h2 className="text-[#8DA39C] text-[20px]"><strong className='font-[arial]'>Loved</strong> <em className='font-[cormorant]'>by</em> <strong className='font-[arial]'>Leading</strong> <em className='font-[cormorant]'>Organizations</em></h2>
                <OrganisationsSlider />
            </div>
            <FeaturedSection />
        </div>
    )
}
