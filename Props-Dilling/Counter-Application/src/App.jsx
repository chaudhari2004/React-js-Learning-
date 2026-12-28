import { useState } from 'react';
import Parent from "./component/Parent";



function App() {

const[count,setCount]=useState(0);

const Increment =()=>{
  setCount(count+1);
}

const Decrement =()=>{
  setCount(count-1)
}

const Reset =()=>{
  setCount(0)
}

  return (
    <div>
 <Parent

count={count}
Increment={Increment}
Decrement={Decrement}
Reset={Reset}

 />



    </div>
  );
}

export default App