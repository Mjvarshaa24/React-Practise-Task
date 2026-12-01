import React from 'react'
import {BrowserRouter, Route, Routes } from 'react-router-dom'
import Start from './quiz/Start'
import Quiz from './quiz/Quiz'
import Result from './quiz/Result'
import './style.css'

const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Start />}></Route>
        <Route path="/quiz" element={<Quiz />}></Route>
        <Route path="/result" element={<Result />}></Route>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
