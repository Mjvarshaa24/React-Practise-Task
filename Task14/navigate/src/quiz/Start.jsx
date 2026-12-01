import React from 'react'
import {useNavigate} from 'react-router-dom'

const Start = () => {

        const navigate= useNavigate();
  return (
    <div className="app">
        <h1>Welcome to Quiz App</h1>
        <p>Are you ready to take the quiz?</p>

        <button onClick={()=>navigate('/quiz')}>Start Quiz</button>
    </div>
  )
}

export default Start