import React, { memo } from 'react'

const Child2 = memo(
     ({counter}) => {
    console.log("Child-2 re-render");
  return (
    <div>
        <h1>This is Child2 Component:- {counter}</h1>
    </div>
  )
}
)

export default Child2