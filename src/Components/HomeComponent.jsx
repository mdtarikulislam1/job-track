import React, { useEffect, useState } from 'react'
import { CiCircleCheck } from "react-icons/ci";
import { NavLink } from 'react-router';
import Jobs from './jobs';
import useSplitTextAnimation from './Animation/UsetextSplite';
import './animate.css'



export default function HomeComponent() {

//    animate

useSplitTextAnimation()
const [data,setData]=useState([])

useEffect(()=>{
       const jobs = async()=>{
      const res = await fetch('/jobs.json')
      const j = await res.json()
      setData(j)
    }
    jobs()
},[])

  return (
    <>
    <div className='bg-red-50 py-16 px-2'>
       <div className='flex flex-col md:flex-row justify-center gap-4'>
        <div>
           <h1 className='font-bold text-4xl md:text-6xl animate-me'>
           Start Building <br /> Your <span className='text-green-500'>Dream Career <br /></span> with Jobstack
           </h1>
           <p className='my-4 split'>Find Jobs, Employment & Career Opportunities. Some of the companies <br /> we've helped recruit excellent applicants over the years.</p>
           <div className='flex bg-gray-100 p-4 rounded-md mb-8'>
           <input className='w-full py-3 rounded-l-md bg-white border-0 focus:outline-none focus:border-none px-5' type="search" />
           <input className='bg-green-500 px-6 text-white text-xl rounded-r-md' type="submit" value="Submit" />
           </div>
           <p>Popular Searches : <span className='text-gray-400'>Designer, Developer, Web, IOS, PHP Senior Engineer</span></p>
        </div>
        <div>
       <img
       className='w-96 mb-3 shadow-2xl rounded-xl rotate-in'
      src="https://i.ibb.co.com/YTZyHmXR/istockphoto-1407840013-612x612.jpg"
       alt="office photo"
        />
     <img
      className='w-96 mb-3 rounded-xl shadow-2xl rotate-in'
      src="https://i.ibb.co.com/274qLZqC/istockphoto-1486287149-612x612.jpg"
      alt="office photo"
     />
     </div>

       </div>

    </div>

    <div className='my-16 flex flex-col md:flex-row gap-3 justify-center items-center mx-2'>
        <div>
            <img className='rounded-lg rotate-in' src="https://i.ibb.co.com/hJP2YsDm/istockphoto-998851318-612x612.jpg" alt="boos" />
        </div>
        <div>
            <h2 className='font-md text-4xl split'>Millions of jobs. <br />
            Find the one that's right for you.</h2>
            <p className='text-xl py-4 text-gray-500'>Search all the open positions on the web. Get your own personalized salary <br /> estimate. Read reviews on over 30000+ companies worldwide.</p>
            <ul>
                <li className='flex items-center gap-2 text-gray-400'> <CiCircleCheck  className='text-green-500 text-2xl font-extrabold'/> Digital Marketing Solutions for Tomorrow</li>
                <li className='flex items-center gap-2 text-gray-400 py-1'><CiCircleCheck  className='text-green-500 text-2xl font-extrabold'/> Our Talented & Experienced Marketing Agency</li>
                <li className='flex items-center gap-2 text-gray-400 pb-6'><CiCircleCheck  className='text-green-500 text-2xl font-extrabold'/> Create your own skin to match your brand</li>
            </ul>
            <NavLink to="/contact"><button className='bg-green-700 px-6 py-2 rounded-md hover:bg-green-500 text-white text-xl font-md animate-bounce'>Contact us</button></NavLink>
        </div>
    </div>
    <div className='my-16'>
        <h3 className='text-center font-semibold text-2xl'>Popular Jobs</h3>
        <p className='text-center text-gray-500 pt-3'>Search all the open positions on the web. Get your own personalized salary <br />estimate. Read reviews on over 30000+ companies worldwide.</p>
    </div>
    <div className='flex justify-center mx-2'>
    <Jobs data={data}/>
    </div>
    </>
  )
}
