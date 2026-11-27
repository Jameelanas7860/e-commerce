import { assets } from "../assets/assets"

const Navbar = ({setToken}) => {
  return (
    <div className="flex items-center justify-between px-4 py-3">
      <img className="w-28" src={assets.logo} alt="Logo" />
      <button onClick={()=>setToken('')} className="bg-gray-600 text-white px-5 py-2 sm:px-7 sm:py-2 rounded-full cursor-pointer">
        Logout
      </button>
    </div>
  )
}

export default Navbar