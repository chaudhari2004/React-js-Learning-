import { useEffect, useState } from "react";


import "./App.css";

function App() {

const[time,setTime]=useState(new Date());

useEffect(()=>{
  const interval = setInterval(()=>{
    setTime(new Date());
  },1000);



  return ()=>{
    clearInterval(interval);
  };
},[]);




  return (
    <div className="container">
    
    
    <h1>React Digital Clock</h1>

    <h2>
      {time.toLocaleTimeString()}
    </h2>
    
    </div>
  );
}

export default App