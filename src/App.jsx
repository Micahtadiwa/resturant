import React from 'react'
import Navbar from './components/Navbar'
import Footer from './pages/footer'
import './App.css'
import { Routes, Route, createBrowserRouter, createRoutesFromElements} from 'react-router-dom'
import Home from './pages/home'
import Menu from './pages/Menu'
import About from './pages/About'
import Contact from './pages/Contact'
const App = () => {
  return (
    <div className='App'>
      <Navbar />

      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/menu' element={<Menu/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/contact' element={<Contact/>} />

      </Routes>
      <Footer/>

    </div>
  )
}

export default App