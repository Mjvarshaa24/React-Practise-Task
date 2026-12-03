
import React from 'react'
import Student from './Student'
import { useState } from 'react'
import { useRef } from 'react'
import './style.css'

const App = () => {
  const[students,setStudents]=useState([]);
  const ref=useRef(null);

  function addStudent(name){
    if(name.trim()!==""){
      setStudents([...students,name]);
    }
  }
  return (
    <div>
      <h1>Student List</h1>
      <button onClick={()=>ref.current.showModal()}>Add Student</button>
      <Student ref={ref} addStudent={addStudent}/>

       {students.map((item,index) => (
        <h3 key={index}>{item}</h3>
      ))}
    </div>
  )
}

export default App