import React from 'react'
import { NavLink } from 'react-router'

export default function Navber() {
  return (
    <div className='sticky top-0 z-50'>
       <div className="navbar bg-base-100 shadow-sm md:px-10">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
     <li><NavLink to="/" className={({isActive})=>isActive?'font-semibold text-xl text-green-500':''}>Home</NavLink></li>
      <li><NavLink to="/applyd" className={({isActive})=>isActive?'font-semibold text-xl text-green-500':''}>Apployed</NavLink></li>
      <li><NavLink to="/contact" className={({isActive})=>isActive?'font-semibold text-xl text-green-500':''}>Contact</NavLink></li>
      </ul>
    </div>
    <div className='flex gap-2 items-center'>
        <img className='hidden md:flex w-14 h-14' src="https://i.ibb.co.com/3Y7BbjTy/download.png" alt="logo" />
    <a className="font-semibold text-2xl">Jobs <span className='text-green-500'>Track</span></a>
    </div>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="flex items-center gap-6">
      <li><NavLink to="/" className={({isActive})=>isActive?'font-semibold text-xl text-green-500':''}>Home</NavLink></li>
      <li><NavLink to="/applyd" className={({isActive})=>isActive?'font-semibold text-xl text-green-500':''}>Applyd</NavLink></li>
      <li><NavLink to="/contact" className={({isActive})=>isActive?'font-semibold text-xl text-green-500':''}>Contact</NavLink></li>
    </ul>
  </div>
  <div className="navbar-end flex gap-4">
   <NavLink to="/login" className={({isActive})=>isActive?'font-semibold text-xl text-green-500':''}>Login</NavLink>
   <NavLink to="/register" className={({isActive})=>isActive?'font-semibold text-xl text-green-500':''}>Register</NavLink>
  </div>
</div>
    </div>
  )
}
