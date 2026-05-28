import { useEffect } from "react"
import { useState } from "react"
import axios from 'axios'

const useFetch=()=>{

    const[data,setData]=useState([])

    useEffect(()=>{
  
        async function fetchData(){
            const res=await axios.get("https://fakestoreapi.com/products")
            console.log(res.data)
            setData(res.data)
        }
        fetchData()

    },[])

     return{
         data
     }


}

export default useFetch;