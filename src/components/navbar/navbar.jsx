import React from "react";
import { Link } from "react-router-dom";
const Navbar= ()=>{
  return(
    <div className="bg-blue-950 p-5 h-24">
      <div className="flex justify-between items-center">
        <h1 className="font-bold text-white text-3xl cursor-pointer tracking-wide hover:text-yellow-400 ">React Learning Platform</h1>
        <ul className="flex justify-between items-center text-white  gap-8 transition-all">
          <li className="hover:text-orange-400 transition-colors hover:underline underline-offset-6 duration-300 hover:font-bold">
            <Link to='/'>Home</Link>
          </li>
          <li className="hover:text-orange-400 transition-colors hover:underline underline-offset-6 duration-300 hover:font-bold">
            <Link to ='/about'>About</Link>
          </li>
          <li className="hover:text-orange-400  transition-colors hover:underline underline-offset-6 duration-300 hover:font-bold">
            <Link to='/contact'>Contact</Link>
          </li>
          <li className="hover:text-orange-400  transition-colors hover:underline underline-offset-6 duration-300 hover:font-bold">Contact</li>
           <li className="hover:text-orange-400  transition-colors hover:underline underline-offset-6 duration-300 hover:font-bold">Login</li>
        </ul>
      </div>
    </div>
  )

}
export default Navbar