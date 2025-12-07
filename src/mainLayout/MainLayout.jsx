import React from 'react'
import Navbar from '../components/Navbar'
import { Outlet } from 'react-router-dom'

const MainLayout = () => {
  return (
    <div className=' bg-gray-900  h-screen '>
      <Navbar />
      <Outlet />
    </div>
  )
}

export default MainLayout