/* eslint-disable no-unused-vars */
import React from 'react'

import { Link ,Outlet} from 'react-router-dom'
const Dashboard = () => {
  return (
    <div>
     <h1>This is the Dashboard</h1>
     <Link to="/profile">
       Go to Profile
     </Link><br></br>
        <Link to="/settings">
         Go to Settings
        </Link>
        <Outlet />
    </div>
  )
}

export default Dashboard
