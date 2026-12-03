import React from 'react'
import { useState } from 'react';
import { forwardRef } from 'react'

const Student = forwardRef((props,ref) => {
  
   const [name,setName]=useState("");
   function save(){
    props.addStudent(name);
    setName("");
    ref.current.close();
   }

  return (
    <dialog ref={ref}>
      <h2>Add Student</h2>
      <input type="text" placeholder="Enter student name" onChange={(e)=>setName(e.target.value)}/>

      <button onClick={save}>Save</button>
      <button onClick={()=>ref.current.close()}>Cancel</button>
    </dialog>
  )
});

export default Student
