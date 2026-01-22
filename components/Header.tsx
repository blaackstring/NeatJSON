'use client'
import Link from 'next/link'
import { HeaderColors, HeaderData } from '@/constants/constants'
import Dark_Light from './Dark_Light'
import { useData } from '@/context/Context'



const Header = () => {
  const {Data,setData}=useData()
  
  return (
      <header className={`border-b border-gray-500 mb-10 flex pl-7 bg-[${HeaderColors.main}]`}>
            <nav className="container w-full mx-auto flex flex-row items-center bg justify-around pr-5 h-16">
              <div className="flex flex-2">
                <Link href="/" >
                  <span  style={{
        }} className={`text-2xl title-colors font-bold font-mono`}>{`{ ${HeaderData.title} }`}</span>
                </Link>
              </div>
              <div className="flex flex-row items-center gap-3 text-xs lg:text-base">
               {/* <Button name="Login" />
               <Button name="Sign Up" /> */}
               <Dark_Light />
                <Link href={HeaderData.links[1].href} className={`px-2 py-1   transition `}>
                  {HeaderData.links[1].title}
                </Link>
              </div>
            </nav>
          </header>
  )
}

export default Header