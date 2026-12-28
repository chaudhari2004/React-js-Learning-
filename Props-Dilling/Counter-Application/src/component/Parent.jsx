import Child from "./Child";

function Parent({count,Increment,Decrement,Reset}) {
  return (
    <div>


    <Child

        count={count}
        Increment={Increment}
        Decrement={Decrement}
        Reset={Reset}
    />
    </div>
  )
}

export default Parent