import React, { use, useEffect, useState } from 'react'
import { ImCross } from "react-icons/im";
import { CiLocationOn } from "react-icons/ci";
import { useLoaderData, useNavigate, useParams } from 'react-router';
import { Auth } from '../Firebase/AuthContext';

export default function Details() {
   useEffect(() => {
      document.title = 'Company';
    }, []);
  const [job,setJob]=useState({})
  const navigate = useNavigate();
  const {user}=use(Auth)
  const [showModal, setShowModal] = useState(false);

  const detail = useLoaderData()
  const { id } = useParams()
  const singlejob = detail.find(jobs => jobs.id == id)

  const { jobs, website, location } = singlejob
  

  const handleShowModal=(id)=>{
 const jobdetails = jobs.find(j=>j.id==id)
 setJob(jobdetails)
    if(user&&user?.email){
      setShowModal(true)
    }
    else{
      navigate('/login')
    }
  }
  return (
    <div><div className=' mx-auto my-4'>
    {
     jobs.map(job=> <div className='bg-gray-50 mb-5 rounded-lg p-5' key={job.id}>
       <div className='flex flex-col justify-center items-center gap-5 md:flex-row'>
         <div>
           <img className='w-96 h-48 rounded-lg' src={job.bannerImage} alt="" />
         </div>
         <div className='flex flex-col justify-center items-start'>
       <p className='font-bold text-2xl mt-2'>{job.title}</p>
       <p className='text-lg text-gray-500'>{job.salary}</p>
       <p>{job.jobType}</p>
       <div className="mt-6 text-center">
         <button
           onClick={()=>handleShowModal(job.id)}
           className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-md"
         >
           Details
         </button>
       </div>
         </div>
       </div>
     </div>)
    }
//      {showModal && (
         <div className="fixed inset-0 bg-opacity-50 flex justify-center items-center z-50">
           <div className="bg-white p-6 rounded-lg shadow-lg relative w-[90%] md:w-[400px]">
           <h2 className="text-xl font-bold mb-4">More Details</h2>
             <div className='flex flex-col md:flex-row items-start gap-5'>
               <div>
                 <p className='text-xl font-bold text-gray-600'>{job.title}</p>
                 <p>{job.salary}</p>
                 <p className='flex items-center'><CiLocationOn  className='pr-2 text-green-600 text-4xl'/>{location}</p>
               </div>
               <div>
                 <ul>
                   <p className='text-xl text-gray-500 font-bold'>Requirements</p>
                 {
                   job.requirements.map((req,index)=> <li key={index}>{req}</li>)
                 }
                 </ul>
               </div>
             </div>
            
             <button
               onClick={() => setShowModal(false)}
               className="absolute top-2 right-3 text-gray-600 text-2xl hover:text-red-500"
             >
              <ImCross />
             </button>
             {/* <p className='pt-3'>{job.description}</p> */}
            <a target="_blank" href={website}> <button className='btn mt-2'>Apply</button></a>
           </div>
           
         </div>
       )}
   </div>
     </div>
  )}