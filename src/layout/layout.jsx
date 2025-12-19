import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <div>
      <div style={{display:"flex",gap:"20px"}}>
        <Link to="/">TodCategori</Link>
        <Link to="/todoTodos">TodTodos</Link>
        </div>
      <Outlet/>
    </div>
  )
}

export default Layout
