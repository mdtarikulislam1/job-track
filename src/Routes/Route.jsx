import React from 'react'
import { createBrowserRouter } from 'react-router'
import Home from '../Components/Home'
import HomeComponent from '../Components/HomeComponent'
import Applyd from '../Components/Applyd'
import Contact from '../Components/Contact'
import Login from '../Authentication/Login'
import Register from '../Authentication/Register'
import Details from '../Components/Details'
import Error from '../Components/Error'

export  const Route = createBrowserRouter([
  {
    path:"/",
    Component:Home,
    errorElement: <Error />,
    children:[
      {
        path:"/",
        Component:HomeComponent
      },
      {
        path:"/applyd",
        Component:Applyd
      },
      {
        path:"/contact",
        Component:Contact
      },
      {
        path:"/login",
        Component:Login
      },
      {
        path:"/register",
        Component:Register
      },
      {
        path:"/details/:id",
        element:<Details></Details>,
        loader:()=>fetch('/jobs.json')
      },
     
    ]
  }
])