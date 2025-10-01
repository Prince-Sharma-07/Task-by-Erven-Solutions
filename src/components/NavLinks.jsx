import { ChevronDown } from 'lucide-react'
import React from 'react'

export default function NavLinks() {
    return (
        <ul className='flex gap-[36px] items-center'>
            <li>Packages</li>
            <li className='flex items-center gap-1'>Our Programs <ChevronDown className='size-5'/></li>
            <li>About Us</li>
            <li>Blogs</li>
        </ul>
    )
}
