import React, { useEffect } from 'react'
import Navber from './Navber'
import { Outlet } from 'react-router'
import Footer from './Footer'

export default function Home() {
  useEffect(() => {
    document.title = 'Home';
  }, []);
  return (
   <>
   <Navber/>
   <div className='min-h-[calc(100vh-302px)]'>
   <Outlet/>
   </div>
   <Footer/>
   </>
  )
}
