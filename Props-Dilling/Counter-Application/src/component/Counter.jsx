
function Counter({count,Increment,Decrement,Reset}) {
  return (
    <div>

<h1>Current count : {count}</h1>

<button onClick={Increment}><h2>Increment ➕</h2>  </button>
<br></br>
<hr></hr>
<button onClick={Decrement}><h2>Decrement ➖ </h2></button>
<hr></hr>



<button onClick={Reset}> <h2>Reset 🔄</h2></button>



    </div>
  )
}

export default Counter