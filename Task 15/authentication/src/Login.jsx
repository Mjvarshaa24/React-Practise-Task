import React, { useState } from 'react'
import {useNavigate} from 'react-router-dom'

const Login = () => {
    const[email,setEmail]=useState("");
    const[passsword,setPassword]=useState("");
    const [error,setError]= useState("");

    const navigate=useNavigate();
    const handleLogin=(e)=>{
        e.preventDefault()

        if(email==="" || passsword==="")
        {
            setError("Please fill all the fields")
        }
        else if(email==="student@gmail.com" && passsword==="react123")
        {
            localStorage.setItem("LoggedIn","true")
            navigate("/profile");
        }
        else{
            setError("Invalid username or password")
        }
    }
  return (
    <div className="login">
        <h1>Login Form</h1>
        <form onSubmit={handleLogin}>
            <input type="email" placeholder="Enter the Email" value={email} onChange={(e)=>{setEmail(e.target.value)}}/>
            <input type="password" placeholder="Enter your password" value={passsword} onChange={(e)=>{setPassword(e.target.value)}}/>


            <button type="submit">Submit</button>
            <p className="error">{error}</p>
        </form>

    </div>
  )
}

export default Login