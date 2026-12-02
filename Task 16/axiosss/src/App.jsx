import React, { useEffect, useState } from 'react'
import axios from "axios"
import './style.css'

const App = () => {
     
     const[posts,setPosts]=useState([]);
     const[loading,setLoading]=useState(true);
     const[error,setError]=useState(false);
     const[search,setSearch]=useState("");

     useEffect(()=>{
      axios.get("https://jsonplaceholder.typicode.com/posts?_limit=10")

      .then((res)=>{
        setPosts(res.data);
        setLoading(false);
      })
      .catch(()=>{
          setError(true);
          setLoading(false);

      })

     },[])

     if(loading){
      return <h2>Loading...</h2>
     }

     if(error){
      return <h2>Something went wrong</h2>
     }

     const filtered=posts.filter((post)=>{
       return post.title.toLowerCase().includes(search.toLowerCase())
     })


  return (
    <div className="details">
      <h1>Posts Lists</h1>
      <input type="text" placeholder="Search posts" value={search} onChange={(e)=>setSearch(e.target.value)}/>

      <div className="posts">
            {filtered.map((post)=>{
              return(
                <div className="card" key={post.id}>
                    <h3>{post.title}</h3>
                    <p>{post.body}</p>
                </div>

              )  
            })}
          
            {filtered.length===0 && (
                <h3>No posts found </h3>
            )}
                
              
          
      </div>
    </div>
  )
}

export default App