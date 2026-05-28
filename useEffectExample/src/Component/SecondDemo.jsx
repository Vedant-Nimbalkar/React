import React,{useEffect,useState} from 'react'

const SecondDemo =()=>{
    const[count,setCount]=useState(0)

    useEffect(()=>{
        console.log("Run Once")
    },[])

    return(
        <div>
            <button onClick={() =>setCount(count+1)}>Counter {count}</button>
        </div>
    )
}

export default SecondDemo