
const Button = ({name}: {name: string}) => {
  return (
   <div>
     <button className="border border-gray-600 px-2 py-1 rounded text-white hover:bg-gray-700 transition">{name}</button>
   </div>
  )
}

export default Button