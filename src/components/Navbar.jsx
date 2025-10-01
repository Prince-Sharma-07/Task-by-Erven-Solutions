import ContactButton from './ContactButton'
import NavLinks from './NavLinks'

export default function Navbar() {
    return (
        <nav className='w-full px-[10px] py-[16px] absolute z-10 text-white bg-gradient-to-b from-[#000000] to-[#000000]/0'>
            <div className='flex justify-between items-center mx-48'>
                <img src="/logo.svg" alt="logo_image" />
                <div className="flex items-center gap-[36px]">
                    <NavLinks />
                    <ContactButton />
                </div>
            </div>
        </nav>
    )
}
