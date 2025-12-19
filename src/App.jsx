import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './layout/layout'
import TodCategori from './pages/todCategori'
import TodoTodos from './pages/todoTodos'
import Infopage from './pages/infopage'
import Infobyid from './pages/infobyid'

const App = () => {
  const router=createBrowserRouter([
    {
      path:"/",
      element:<Layout/>,
      children:[
        {
          index:true,
          element:<TodCategori/>
        },
        {
          path:"/todoTodos",
          element:<TodoTodos/>
        },
        {
          path:"/infopage/:id",
          element:<Infopage/>
        },
        {
          path:"/infobyid/:id",
          element:<Infobyid/>
        }
      ]
    }
  ])
  return <RouterProvider router={router}/> 
}
export default App

