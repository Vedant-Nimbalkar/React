import React from 'react'

function Counter() {
    let cnt = 0 ;
    function Increment(){
        cnt++;
    }
  return (
    <div>
        <h1>Counter : {cnt}</h1>
        <button onClick={Increment}>Increament</button>
    </div>
  )
}

export default Counter