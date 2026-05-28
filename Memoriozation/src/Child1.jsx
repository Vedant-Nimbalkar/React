import React ,{ memo } from 'react'


const Child1 = memo(() => {
    console.log("Child re")
  return (
    <div>
      <h1>This is Child1 Component</h1>
    </div>
  )
}
)

export default Child1
