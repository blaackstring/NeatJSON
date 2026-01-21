import { Book, Check, CircleSmall, DownloadIcon, Lightbulb, Minimize, Moon, Sun, Upload, ZapIcon } from 'lucide-react';
import React from 'react'

interface UploadWithButtonProps {
    handleFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    isValidData: boolean;
    theme: "vs-dark" | "light";
    handleFormat: (type: number) => void;
    handleCompact: (type: number) => void;
    downloadfile: () => void;
    setData:React.Dispatch<React.SetStateAction<DataProps>>
}


const UploadWithButton = ({theme,setData,handleFileChange,isValidData,downloadfile ,handleFormat,handleCompact}: UploadWithButtonProps) => {
    const Buttons = [{
        name: "Validate",
        onClick: () => handleFormat(2),
        icon: <Check className="w-6 h-4" />
    },
    {
        name: "Format",
        onClick: () => handleFormat(2),
        icon: <Book className="w-6 h-4" />
    },
    {
        name: "Download",
        onClick: () => downloadfile(),
        icon: <DownloadIcon className="w-6 h-4" />
    },
    {
        name: 'Compact',
        onClick: () => handleCompact(0),
        icon: <span className="w-6 h-4"><ZapIcon className="w-6 h-4" /></span>
    }
    ]
    return (
        <div className="w-full mb-3 flex text-xs flex-row text-white   justify-center gap-4    items-center" >


            <label className="cursor-pointer w-fit p bg-black/50 border border-gray-600 lg:px-4 py-2 px-3 text-xs lg:text-base flex flex-row items-center justify-center gap-2 hover:bg-blue-200 transition-all duration-300 hover:text-black text-white rounded">
                <Upload className="w-4 h-4" />
                <span className="hidden lg:block text-xs">Upload file</span>
                <input type="file" className="hidden" accept=".json" onChange={(e) => handleFileChange(e)} />
            </label>

            <div className="lg:flex lg:gap-10 gap-2 grid grid-cols-2 lg:flex-row items-center justify-center ">
                {Buttons.map((button, index) => (
                    <button key={index} onClick={button.onClick}
                        className={` cursor-pointer bg-black/50 border p-3 border-gray-600 lg:px-3 py-1 text-xs lg:text-base flex flex-row items-center justify-center gap-2 hover:bg-blue-200 transition-all duration-300 hover:text-black  text-white rounded ${isValidData ? 'bg-green-500' : 'bg-red-500'} ${!isValidData && button.name === 'Download' ? 'hidden' : ''}`}
                    ><span>
                            {button.icon}
                        </span>
                        <span className="hidden lg:block">{button.name}</span>
                    </button>
                ))}
            </div>
             <label className="cursor-pointer w-fit  bg-black/50 border border-gray-600 lg:px-4 py-2 px-3 text-xs lg:text-base flex flex-row items-center justify-center gap-5  transition-all duration-300 hover:text-black text-white rounded">
                <Sun className={`w-4 h-4 ${theme == "light" ? "text-yellow-500" : "text-gray-500"}`} onClick={() => setData((prev) => ({ ...prev, theme: "light" }))} />
          
                <Moon className={`w-4 h-4 ${theme == "vs-dark" ? "text-yellow-500" : "text-gray-500"}`} onClick={() => setData((prev) => ({ ...prev, theme: "vs-dark" }))} />
            
            </label>

        </div>
    )
}

export default UploadWithButton