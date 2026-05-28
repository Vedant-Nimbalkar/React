import React,{useEffect,useState} from 'react'

const ThirdDemo=({names})=>{
    const[count,setCount]=useState(0)
    const[name,setName]=useState("Guest")



    useEffect(()=>{
        console.log("Call this statement on the updation of counter and name")

    },[count,name])

    return(
        <div>
            <button onClick={() =>setCount(count+1)}>Increment</button>
            <button onClick={() =>setName("Aman")}>Update Name</button>

            <h1>{count}</h1>
            <h1>{name}</h1>

            <h1>{names}</h1>
        </div>
    )
}

export default ThirdDemo