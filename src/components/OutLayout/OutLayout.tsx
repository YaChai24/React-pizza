import React from 'react'
import { Outlet } from "react-router-dom";

import { Header } from '../Header'


const OutLayout: React.FC = () => {
  return (
    <div className="wrapper">
       <Header />
       <div className="content">
         <Outlet />
       </div>
    </div>
  )
}

export default OutLayout;
