import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes';
import React, { useEffect, useState } from 'react'



const Dark_Light = () => {

  const [mounted, setMounted] = useState(false);
	const { themes, setTheme ,resolvedTheme} = useTheme();

	useEffect(() => {
		setMounted(true);
	}, []);

	if (!mounted) {
		return null;
	}



  return (
    <div>
           <label onClick={()=>setTheme(resolvedTheme==='light'?'dark':'light')}  className="cursor-pointer w-fit    border-gray-600 lg:px-4 py-2 px-3 text-xs lg:text-base flex flex-row items-center justify-center gap-5  transition-all duration-300  ">
          {resolvedTheme === 'dark' ? (
            <div className="flex flex-row items-center gap-2 text-yellow-500">
              <Sun size={16} />
              <span>Light</span>
            </div>
          ) : (
            <div className="flex flex-row items-center gap-2 text-blue-800">
              <Moon size={16} />
              <span>Dark</span>
            </div>
          )}


                </label>
    </div>
  )
}

export default Dark_Light
