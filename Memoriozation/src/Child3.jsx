import React, { memo } from 'react'

const Child3 = memo(({handleClick}) => {
    console.log("Child-3 Re-render")
  return (
    <div>
        <h1>Child-3</h1>
        <button onClick={handleClick}>child-3</button>
    </div>
  )
})

export default Child3