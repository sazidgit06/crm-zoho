import React from 'react'
import Drawer from '../Drawer/Drawer'
import { Outlet } from 'react-router-dom'

export default function Root() {
  return (
    <div className='flex'>
      <Drawer></Drawer>
      <Outlet></Outlet>
    </div>
  )
}
