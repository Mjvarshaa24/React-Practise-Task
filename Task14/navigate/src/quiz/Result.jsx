import React from 'react'
import {useNavigate} from 'react-router-dom'

const Result = () => {
  const navigate=useNavigate()
  return (
    <div className="results">
        <h1>Quiz Completed</h1>
        <h2>Results</h2>
        <p>Thank you for participating</p>

          <button onClick={()=>navigate('/')}>Home</button>
    </div>
  )
}

export default Result