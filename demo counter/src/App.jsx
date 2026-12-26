import { useState } from "react";
function App() {

  const[count,setCount]=useState(0);


  function Increase(){
    setCount(count+1);
  }

  function Decrease(){
    setCount(count - 1);
  }
function Reset(){
  setCount(0);
}

  return (
    <div>This is a simple Counter Application
    
    <h1>Count : {count}</h1>
    <h1>This is a counter application</h1>

   <button onClick={Increase}>Increase +  </button>

 
    <button onClick={Decrease}> Decrease  - </button>

    <button onClick={Reset}> Reset  </button>
  
    
    
    </div>
  )
}

export default App