'use client'
import { createContext, useContext, useState } from 'react';


type ContextProps = {
  Data:TDataProps;
  setData: React.Dispatch<React.SetStateAction<TDataProps>>;
};
const DataContext=createContext<ContextProps| null>(null)


export const DataProvider=({children}:{children:React.ReactNode})=>{
   const [Data,setData]=useState<TDataProps>({
        input: undefined,
        actualInput: '',
        output: undefined,
        isValidData: false,
        theme: "dark",
    })
    return (
        <DataContext.Provider value={{Data,setData}}>
            {children}
        </DataContext.Provider>
    )
}

export default DataContext;


export const useData=()=>{
    const ctx = useContext(DataContext);

  if (!ctx) {
    throw new Error("useData must be used within a DataProvider");
  }

return ctx;

}