import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'


import {
  createBrowserRouter,
  RouterProvider,

} from "react-router-dom";
import Root from './components/Root/Root.jsx';
import About from './pages/About.jsx';
import Blog from './pages/Blog.jsx';
import Home from './pages/Home.jsx';
import UserDetails from './user/UserDetails.jsx';


const router = createBrowserRouter([
   {
      path: "/",
      element : <Root />,
      children: [

        {
          index: true,
          element: <Home />

        },

        {
          path : "about",
          element: <About />,
          loader: () => fetch("https://jsonplaceholder.typicode.com/users")

        },

        {
          path : "blog",
          element: <Blog />

        },

        {
          path : "user/:id",
          element: <UserDetails />,
          loader: ({ params }) => 
            fetch(`https://jsonplaceholder.typicode.com/users/${params.id}`)
        }
      ]

    }
])


createRoot(document.getElementById('root')).render(
  <StrictMode>

  <RouterProvider router={router} />

  </StrictMode>
)
  
