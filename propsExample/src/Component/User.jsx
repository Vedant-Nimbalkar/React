/* function User() {
    return (
        <h1>Hello, User!</h1>
    )
}

export default User;  */

/*const User = () => {
    return (
        <h1>Hello, User!</h1>
    )
}

export default User; */

// import React from 'react'

// export default function User() {
//     return (
//         <h1>Hello, User!</h1>
//     )
// }

import React from 'react'

const User =(props)=>{
     return (
    <div>
        <h1>Welcome , {props.name} {props.age}</h1>
    </div>
  )
}

export default User;

