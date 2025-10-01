import heroGif from '../assets/hero.gif'

export default function HeroSection() {
  return (
    <section className='sticky top-0 left-0 min-h-screen z-0'>
      <img src={heroGif} alt="Hero_Image" className='absolute inset-0 w-full h-full object-cover' />
      <div className='absolute inset-0 bg-black/20' />
      <div className="relative z-10 flex flex-col min-h-screen text-white">
        <div className="flex-1 flex flex-col items-center justify-center gap-4">
          <div class="p-[2px] rounded-[30px] bg-gradient-to-r from-[rgb(53,241,241)] via-[#94F81A] to-[#00FF3C] shadow-[0_0_25px_-5px_rgba(21,219,68,0.5)]">
            <div className='rounded-[30px] px-[16px] py-[8px] bg-gradient-to-r from-[#00282A] to-[#033520] drop-shadow-[1px_1px_1px_rgba(0,0,0,0.6)]'>🌿Transforming Experiences Since 2020</div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold leading-tight text-center drop-shadow-[1px_1px_1px_rgba(0,0,0,0.4)]">
            <em className='font-[cormorant]'>Retreats</em> <span className='font-[arial]'> that Renew,<br />Teams that</span> <em className='font-[cormorant]'>Thrive</em>
          </h1>
          <p className="text-lg max-w-xl text-center drop-shadow-[1px_1px_1px_rgba(0,0,0,0.4)]">
            Immersive wellness, inspiring corporate offsites, community journeys, and MICE experiences—crafted by Retreats by Traveon.
          </p>
          <button
            class="bg-gradient-to-r from-[#3CB79F] to-[#99CD2E] text-white font-medium px-[48px] py-[8px] rounded-[12px] flex items-center gap-1"
          >
            Explore Retreats <img src="/arrow_right_alt.svg" alt="right_arrow" className='mt-[2px]' />
          </button>
        </div>
      </div>
    </section>
  )
}
