import React from 'react'
import {useNavigate} from 'react-router-dom'
const Quiz = () => {
  const navigate=useNavigate()
  return (
    <div className="app">
        <h1>Quiz</h1>
        <h3>Question 1</h3>
        <p>Which tag is used for navigation?</p>
        <button>a</button>
        <button>header</button>
        <button>nav</button>

        <div className="buttons">
        <button onClick={()=>navigate(-1)}>Back</button>
        <button onClick={()=>navigate('/result')}>Finish</button>
       </div> 

    </div>
  )
}

export default Quiz