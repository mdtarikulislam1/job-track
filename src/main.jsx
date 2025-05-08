import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {RouterProvider} from"react-router";
import { Route } from './Routes/Route';
import AuthContext from './Firebase/AuthContext';



createRoot(document.getElementById('root')).render(
  <StrictMode>

 <AuthContext>
 <RouterProvider router={Route} >
</RouterProvider>
 </AuthContext>
  </StrictMode>
)
