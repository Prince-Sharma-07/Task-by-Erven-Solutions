
export default function VideoCard() {
    return (
        <div className='h-[480px] rounded-2xl relative flex items-center justify-center'>
            <img src="/content-bg.png" alt="" className='h-full w-full object-cover rounded-2xl' />
            <div className='absolute inset-0 bg-gradient-to-b from-[#000000]/20 via-[#000000]/0 to-[#000000]/60 rounded-2xl'></div>
           
            <div className='p-4 absolute top-0 h-full w-full flex flex-col justify-between text-white items-center'>
                <div></div>
                <button><img src="/video-btn.svg" alt="" /></button>
                <div className='flex gap-3 items-center '>
                    <img height={50} width={50} src="/Mahendra_Pratap_Singh.png" alt="" className='rounded-full object-cover object-top-left h-[50px] w-[50px]' />
                    <div className='flex flex-col'>
                    <h2>Mahendra Pratap Singh</h2>
                    <p>Retired Bank Manager</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
