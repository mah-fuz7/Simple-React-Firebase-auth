import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Home from './pages/Home';
import Login from './pages/Login';
import RootLayout from './Layouts/Root';
import Register from './pages/Register';
import Signin from './pages/Signin';

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [{
      path: "/home",
      Component: Home,
    },
    {
      path: "/login",
      Component:Login,
    },
    {
      path:"register",
      Component:Register
    },
    {
      path:'/Signin',
      Component:Signin,

    }
  ]
  },
]);



createRoot(document.getElementById('root')).render(
  <StrictMode>
 <RouterProvider router={router} />,
  </StrictMode>,
)
