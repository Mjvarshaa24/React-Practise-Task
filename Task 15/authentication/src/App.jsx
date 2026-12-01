import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './Login'
import Profile from './Profile'
import './style.css'

const App = () => {
  const LoggedIn=localStorage.getItem("LoggedIn")
  
  const checklogin=()=>{
        if(LoggedIn==="true"){
          return <Profile />
        }
        else{
          return <Navigate to="/login"/>
        }
  }
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login />}></Route>
      <Route path="/login" element={<Login />}></Route>
      <Route path="/profile" element={<Profile />}></Route>
      <Route path="*" element={<h2>404 Not Found</h2>}></Route>
    </Routes>
    </BrowserRouter>
  )
}

export default App
