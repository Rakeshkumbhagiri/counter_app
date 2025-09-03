import React from "react";
import  './App.css';
import {useState,useEffect} from "react";

  function  App (){
  const [count,setCount]=useState(0);

  useEffect(()=>{
    console.log("Component is mounted",count);
  

  },[count]);


return(
    <div className="container">
    <h1>Basic Project</h1>
    <p>Count: {count}</p>
    <button onClick={() => setCount(count + 1)}>Increase</button>
    <button onClick={()=>setCount(count - 1)}>Decrease</button>
    <button onClick={()=>setCount(0)}>reset</button>
    </div>
  );
  

 }
 export default App;