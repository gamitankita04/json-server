import React from 'react'
import Navbar from '../common/Navbar'
import { Outlet } from 'react-router-dom'

function Userlayouts() {
  return (
    <div>
      <Navbar />
       <main>
        <Outlet/>
      </main>
      <p className='center'>Footer</p>
    </div>
  )
}

export default Userlayouts
