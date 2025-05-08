import React, { useEffect, useState } from 'react'
import { SlArrowRightCircle } from "react-icons/sl";
import Jobscard from './Jobscard';
import OurMission from './OurMission';
import AOS from 'aos';
import 'aos/dist/aos.css';
export default function Jobs({data}) {
    
const [view,setView]=useState([])
const [viewall,setViewall]=useState(false)
useEffect(()=>{

  if(viewall){
    setView(data)
  }
  else{
    setView(data.slice(0,12))
  }
},[data,viewall])

useEffect(() => {
  AOS.init({ duration: 1000 });
}, []);

  return (
    <div>

  <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 mx-auto w-11/12 lg:w-full xl:w-99%'>
    {
      view.map((job)=><Jobscard job={job} key={job.id}></Jobscard>)
    }
  </div>

  <div onClick={()=>{
    setViewall(all=>!all)
    if(viewall){
      window.scrollTo(0,0)
    }
  }} className='flex justify-center my-28'>
  <div className="relative group inline-block pb-1">
  <span className="text-lg hover:text-green-500">{viewall?'Less Then':<div className='flex items-center gap-2 hover:text-green-500'>
    <p>See More Companies</p>
    <SlArrowRightCircle />
  </div>}</span>
  <span className="absolute left-0 bottom-0 h-[2px] w-0 bg-green-500 transition-all duration-500 group-hover:w-full"></span>
</div>
  </div>
  <div>
    <OurMission></OurMission>
  </div>
    </div>
  )
}
