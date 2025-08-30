import React from 'react'
import MultiplePizza from '../assets/multiplePizzas.jpeg'
import '../styles/About.css'
const About = () => {
  return (
    <div className='about'>
        <div className='aboutTop' style={{backgroundImage:`url(${MultiplePizza})`}}>
        

        </div>
        <div className='aboutBottom'>
            <h1>About Us</h1>
            <p>Welcome to Micah's Pizzeria, where we serve the best pizza in the kingdom! Our pizzas are made with the freshest ingredients and baked to perfection. Whether you're craving a classic Margherita or a loaded meat feast, we've got you covered. Come and experience the taste of our delicious pizzas today!</p>
      </div>
    </div>
  )
}

export default About
