import React from 'react'

const Card = ({name, age, img_link}) => {
  return (
    <div className="card">
        <img src={img_link} alt="" />
        <h1>{name}, {age}</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.!</p>
        <button>View Profile</button>
    </div>
  )
}

export default Card