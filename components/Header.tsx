import Link from 'next/link'
import React from 'react'
import Button from './Button'
import { HeaderColors, HeaderData } from '@/constants/constants'



const Header = () => {
  return (
      <header className={`border-b border-gray-500 mb-10 flex pl-7 bg-[${HeaderColors.main}]`}>
            <nav className="container w-full mx-auto flex flex-row items-center bg justify-around pr-5 h-16">
              <div className="flex flex-2">
                <Link href="/">
                  <span className={`text-[${HeaderColors.title}] text-2xl font-bold font-mono`}>{`{ ${HeaderData.title} }`}</span>
                </Link>
              </div>
              <div className="flex flex-row items-center gap-3 text-xs lg:text-base">
               <Button name="Login" />
               <Button name="Sign Up" />
                <Link href={HeaderData.links[1].href} className={`px-2 py-1 rounded text-white hover:bg-gray-700 transition`}>
                  {HeaderData.links[1].title}
                </Link>
              </div>
            </nav>
          </header>
  )
}

export default Header