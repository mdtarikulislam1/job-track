import React from 'react'
import { FaStar } from "react-icons/fa6";
import { MdOutlineVerified } from "react-icons/md";
import { CiLocationOn } from "react-icons/ci";
import { NavLink } from 'react-router';


export default function Jobscard({job}) {
const {logo,name,id}=job


  return (
    <div className='p-2 md:p-4 rounded-lg shadow-lg bg-gray-50 transition duration-500 ease-in-out transform hover:scale-105 hover:shadow-2xl'>
    <div className='flex items-center justify-between'>
       <div className='flex items-center gap-1'>
       <NavLink to={`/details/${id}`}> <img className='w-10 h-10 p-1 border-2 border-gray-400 rounded-full' src={logo} /></NavLink>
       <a>
      
       </a>
       <p>{name}</p>
       </div>
       
    </div>
    <div className='flex items-center justify-between mt-8'>
       
        
    </div>
    <div className=' bg-gray-100 p-3 mt-6'>
   <div className='flex items-center'>
   <MdOutlineVerified  className='text-green-500'/>
   <FaStar  className='text-yellow-500'/>
   <FaStar  className='text-yellow-500'/>
   <FaStar  className='text-yellow-500'/>
   <FaStar  className='text-yellow-500'/>
   <FaStar  className='text-yellow-500'/>
   <p className='text-gray-500'>4.9</p>
   </div>
   
    </div>
    </div>
    
  )
}
