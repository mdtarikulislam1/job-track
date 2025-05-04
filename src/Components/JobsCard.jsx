import React from 'react'
import { FaStar } from "react-icons/fa6";
import { MdOutlineVerified } from "react-icons/md";
import { CiLocationOn } from "react-icons/ci";


export default function Jobscard({job}) {
const {logo,website,jobs,name}=job
const {description,title,salary,location}=jobs[0]
console.log(job)
  return (
    <div className='border-2 p-2 md:p-4 rounded-lg border-gray-300 bg-gray-50 hover:shadow-2xl'>
    <div className='flex items-center justify-between'>
       <div className='flex items-center gap-1'>
       <a href={website}>
       <img src={logo} />
       </a>
       <p>{name}</p>
       </div>
       <button className='bg-green-600 text-white font-semibold hover:bg-green-700 rounded-md py-2 px-5'>View Details</button>
    </div>
    <div className='flex items-center justify-between mt-8'>
        <div>
        <h4 className='font-bold text-2xl pb-2'>{title}</h4>
        <p className='text-gray-500 text-wrap'>{description}</p>
        </div>
        <div>
        <p className='text-gray-500 font-semibold text-nowrap'><span className='text-green-500'>Tk</span>  {salary}</p>
        </div>
    </div>
    <div className='flex justify-between items-center bg-gray-100 p-3 mt-6'>
   <div className='flex items-center'>
   <MdOutlineVerified  className='text-green-500'/>
   <FaStar  className='text-yellow-500'/>
   <FaStar  className='text-yellow-500'/>
   <FaStar  className='text-yellow-500'/>
   <FaStar  className='text-yellow-500'/>
   <FaStar  className='text-yellow-500'/>
   <p className='text-gray-500'>4.9</p>
   </div>
   <div className='flex items-center'>
   <CiLocationOn  className='text-green-500 text-2xl'/>
    <p className='text-gray-500'>{location}</p>
   </div>
    </div>
    </div>
  )
}
