import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './navbar/navbar'
import Themes from './themes/themes'
const Applayout = () => {
  return (
    <div>
      app layout
      <Navbar/>
      <Outlet/>
      <Themes/>
    </div>
  )
}

export default Applayout
