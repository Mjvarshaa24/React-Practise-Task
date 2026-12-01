import React from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Login from './Login'
import Profile from './Profile'
import './style.css'

const App = () => {
  const LoggedIn=localStorage.getItem("LoggedIn")
   
  
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login />}></Route>
      <Route path="/login" element={<Login />}></Route>
      <Route path="/profile" element={LoggedIn==="true"?<Profile />:<Navigate to='/login'/>}></Route>
      <Route path="*" element={<h3>404 Not Found</h3>}></Route>
    </Routes>
    </BrowserRouter>
  )
}

export default App
