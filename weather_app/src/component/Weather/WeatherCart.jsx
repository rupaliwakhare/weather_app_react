import React from 'react'

const WeatherCart = ({city,weather}) => {
  return (
    <div>
      <h2>{city}</h2>
      <h2>{weather}</h2>
    </div>
  )
}

export default WeatherCart
