import React from 'react'

const WeatherCart = ({city,weather}) => {
  return (
    <div style={{
      // border:"2px solid",
     width:"50%", 
     margin:"auto",
      marginTop:"30px",
      textAlign:"center"}}>
      <h2>{city}</h2>
      <h2>{weather}</h2>
    </div>
  )
}

export default WeatherCart
