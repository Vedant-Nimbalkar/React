import React,{useEffect} from 'react'

const Login= ()=>{
    useEffect(()=>{
        let interval=setInterval(()=>{
            console.log("Mounted...")
        },1000)
        return ()=>{
            clearInterval(interval)
        }
    },[])

    return (
        <div>
            <h1>Dashboard</h1>
        </div>
    )
}
export default Login