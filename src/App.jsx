import React from 'react'
import MainLayout from './components/Layout/MainLayout'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './pages/Home'
import FetchOld from './pages/FetchOld'
import FetchRQ from './pages/FetchRQ'

// create a router wrapper so header and footer will be constant on every page...
const router = createBrowserRouter([
  {
    path:"/",
    element: <MainLayout/>,
    children: [
      {
        path:"/",
        element:<Home/>,
      },
      {
        path:"/trad",
        element:<FetchOld/>,
      },
      {
        path:"/rq",
        element:<FetchRQ/>,
      },
    ]
  }
])
const App = () => {
 return <RouterProvider router={router}>

  </RouterProvider>
}

export default App
