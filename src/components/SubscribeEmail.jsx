
export default function SubscribeEmail() {
  return (
    <div className='relative flex justify-center items-center h-[164px] w-full'>
      <img src="/subscribe-bg.jpg" alt=""  className='absolute h-full w-full object-cover'/>
        <form className='relative z-10 flex gap-2 w-[40%] p-[8px] rounded-md bg-white/40 backdrop-blur-xs'>
            <label htmlFor="" className='bg-white flex p-2 gap-2 rounded-md flex-1 items-center'>
            <img src="/email.svg" alt="" height={24} width={24}/>
            <input type="text" placeholder='Enter your email address' className='flex-1 border-none outline-none'/>
            </label>
            <button className='bg-[#077A56] rounded-md p-2 px-4 text-white font-medium'>Join To <em className='font-[cormorant]'>Subscribe!</em></button>
        </form>
    </div>
  )
}
