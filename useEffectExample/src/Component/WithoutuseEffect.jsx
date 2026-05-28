import React,{useState} from 'react'

const WithoutuseEffect =()=>{
    const[count,setCount]=useState(0)

    console.log("I want to run this statement only once")

    return(
        <div>
            <button onClick={() =>setCount(count+1)}>Counter {count}</button>
        </div>
    )
}           
export default WithoutuseEffect