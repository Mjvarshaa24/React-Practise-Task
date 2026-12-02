import React from 'react'
import {NavLink} from 'react-router-dom'
import {Outlet} from 'react-router-dom'

const Dashboard = () => {
  return (
    <div className="dashboard">
            <aside className="side">
                <h2>My Dashboard</h2>
                <NavLink to="/dashboard">Overview</NavLink>
                <NavLink to="/dashboard/profile">Profile</NavLink>
                <NavLink to="/dashboard/settings">Settings</NavLink>
            </aside>
                <main className="content"> 
                    <Outlet />
                </main>
                
          
    </div>
  )
}

export default Dashboard