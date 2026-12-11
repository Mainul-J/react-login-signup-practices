import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter } from 'react-router'
import Root from './layout/root/Root.jsx'
import Home from './components/Home/Home.jsx'
import { RouterProvider } from 'react-router/dom'
import Login from './components/Login/Login.jsx'
import Register from './components/Register/Register.jsx'
import SignUp from './components/SiginUp/SignUp.jsx'



const router = createBrowserRouter ([
  {
    path:'/',
    Component : Root,
    children: [
      {index:true,Component:Home},
      {path:'login',Component:Login},
      {path:'register',Component:Register},
      {path:'signUp',Component:SignUp},
    ]
  }
])


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
