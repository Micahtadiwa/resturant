import React from 'react'
import { FaInstagramSquare } from "react-icons/fa";
import { AiFillTikTok } from "react-icons/ai";
import { BsTwitterX } from "react-icons/bs";
import { FaFacebookSquare } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import '../styles/footer.css'
const footer = () => {

  return (
    <div className='footer'>
        <div className='socialMedia' >
            <FaInstagramSquare />
            <AiFillTikTok />
            <BsTwitterX />
            <FaFacebookSquare />
            <FaLinkedin />
        </div>
        <p>&copy; 2025 micahpizza.com</p>
</div>  
  )
}

export default footer