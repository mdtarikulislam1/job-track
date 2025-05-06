import React from 'react'
import { useLoaderData, useParams } from 'react-router'
import { CiLocationOn } from "react-icons/ci";



export default function Details() {
const detail = useLoaderData()
const {id}=useParams()
const singlejob = detail.find(jobs=>jobs.id==id)
console.log(singlejob)

const {logo,name,jobs,website,industry,location}=singlejob
const {bannerimage,sallery}=jobs[0]
// console.log(sallery)
// console.log(singlejob.jobs)
console.log(jobs)


// console.log(detail)


  return (
    <div className="max-w-5xl mx-auto shadow-md rounded-lg p-6 my-10"  style={{ backgroundImage: `url(${''})` }}>
      <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
        <img
          src={logo}
          alt="Company Logo"
          className="w-24 h-24 object-contain"
        />
        <div>
          <h1 className="text-3xl font-bold mb-2">{name}</h1>
          <p className="text-gray-600 text-lg">{location}<span className='bg-amber-100 py-1 px-2 rounded-md'>{industry}</span></p>
          <p className="text-blue-600 hover:underline"><a href={website} target="_blank" rel="noopener noreferrer">Visit Website</a></p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-gray-50 p-4 rounded">
          <p><span className="font-semibold flex">Location: {location} <CiLocationOn  className='text-green-500 text-2xl'/></span></p>
          <p><span className="font-semibold">Salary: {jobs.sallery}</span>asdgh sagd </p>
          <p><span className="font-semibold">Job Type:</span> a sad uids </p>
        </div>
        <div className="bg-gray-50 p-4 rounded">
          <p className="font-semibold mb-2">Requirements:</p>
          <ul className="list-disc ml-5 text-gray-700">
           
          {/* {
            requirements.map(req => <li>{req}</li>)
          } */}
          </ul>
        </div>
      </div>

      <div className="mt-6">
        <p className="font-semibold mb-2">Job Description:</p>
        <p className="text-gray-700 leading-relaxed">ijsdhu sadiu iusd</p>
      </div>

      <div className="mt-6 text-center">
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-md">
          Apply Now
        </button>
      </div>
    </div>
  )
}
