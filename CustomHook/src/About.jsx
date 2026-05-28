import React from 'react'
import useCounter from './useCounter'
import useFetch from './useFetch';

const About = () => {

    const{counter,increment,decrement}=useCounter();

    const{data}=useFetch();
    console.log(data)

  return (
    <div>
        <h1>This is About :- {counter}</h1>
         <button onClick={increment}>increment</button>
        <button onClick={decrement}>decrement</button>


        {
            data.map((item)=>(
                <h1>{item.title}</h1>

            ))
        }
    </div>
  )
}

export default About