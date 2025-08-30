import React from 'react'
import { Link } from 'react-router-dom'
import pizzaImg from '../assets/pizza.jpeg'
import '../styles/home.css'
const home = () => {
  return (
    <div className='home' style={{backgroundImage:`url(${pizzaImg})`}}>
      <div className='headerContainer' >
        <h1>Micah's Pizzeria</h1>
        <p>THE BEST PIZZA IN THE KINGDOM</p>
        <Link to="/menu">
          <button>ORDER</button>
        </Link>

      </div>
    </div>
  )
}

export default
  home