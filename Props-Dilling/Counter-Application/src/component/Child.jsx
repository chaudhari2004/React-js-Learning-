import Counter from './Counter';

function Child({count,Increment,Decrement,Reset}) {
  return (
    <div>
<Counter

    count={count}
    Increment={Increment}
    Decrement={Decrement}
    Reset={Reset}
/>



    </div>
  )
}

export default Child