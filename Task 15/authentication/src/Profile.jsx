import React from 'react'
import { useNavigate } from 'react-router-dom'

const Profile = () => {
    const navigate=useNavigate();
    const handleLogout=()=>{
        localStorage.removeItem("LoggedIn")
        navigate('/login')
    }
  return (
    <div className="profile">
        <h1>Welcome</h1>
        <h2>Profile Page</h2>
        <p>Email:student@gmail.com</p>

        <button onClick={handleLogout}>Logout</button>

    </div>
  )
}

export default Profile