import React, { useReducer, useState } from 'react'

const Counter = () => {
    // const[counter,setCounter]=useState(0)


    // function Increment(){
    //      setCounter(counter+1)
    // }
    // function Decrement(){
    //      setCounter(counter-1)
    // }
    // function Reset(){
    //      setCounter(0)
    // }


    //REDUCER PART
    const initialState={
        counter:0
    } 

const [state, dispatch] = useReducer(reducer, initialState)
// console.log(state.counter)

function reducer(state,action){

    switch(action.type){
        case "increment":
            return{counter:state.counter+1}
        case "decrement":
            return{counter:state.counter-1}
        case "reset":
            return{counter:0}
        default:
            return state    
    }



}


  return (
    <div>
        {/* <h1>Count:- {counter} </h1>

        <button onClick={Increment}>Increment</button>
        <button onClick={Decrement}>Decrement</button>
        <button onClick={Reset}>Reset</button> */}

  {/* //REDUCER PART */}
        <h1>Counter:- {state.counter}</h1>
         <button onClick={()=>dispatch({type:"increment"})}>Increment</button>
        <button onClick={()=>dispatch({type:"decrement"})}>Decrement</button>
        <button onClick={()=>dispatch({type:"reset"})}>Reset</button>


    </div>
  )
}

export default Counter