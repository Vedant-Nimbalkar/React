import React, { useCallback, useState } from 'react'
import Child1 from './Child1'
import Child2 from './Child2';
import Child3 from './Child3';

const Parent = () => {
    const[counter,setCounter]=useState(0)
    console.log("Parent re-render");

    const handleClick= useCallback( ()=>{
        console.log("Button clicked...")
    },[])
  return (
    <div>
        <h1>This is Parent Component:- {counter}</h1>
        <button onClick={()=>setCounter(counter+1)}>Increment</button>
        <hr />
        {/* <Child1/> */}
        {/* <Child2 counter={counter}/> */}
        <Child3 handleClick={handleClick} />
    </div>
  )
}

export default Parent