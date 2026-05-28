import React from 'react'
import './Card.css'
function Card(props) {
  return (
    <div className='card'>
        <img src={props.data.image} alt="profile" className="card-img"/>
        <h2>Name : {props.data.name}</h2>
        <p>Description : {props.data.desc}</p>
        <p>Age : {props.data.age}</p>
    </div>
  )
}

export default Card