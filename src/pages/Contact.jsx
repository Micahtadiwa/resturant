import React from 'react'
import '../styles/Contact.css'
import PizzaLeft from "../assets/pizzaLeft.jpg"
const Contact = () => {
    const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "740a5c9f-7014-4dd7-b753-e8814e7b151f");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully"); 
      event.target.reset();
      alert("Form Submitted Successfully");
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };


    return (
        <div className='contact'>
            <div className='leftSide'
                style={{ backgroundImage: `url(${PizzaLeft})` }}
            ></div>
            <div className='rightSide'>
                <h1>Contact Us</h1>
                <form id='contact-form' onSubmit={onSubmit} >
                    <label htmlFor="name">Full Name</label>
                    <input type="text" name='name' placeholder='Enter full name...'/>
                    <label htmlFor="email">Email</label>
                    <input type="email" name='email' placeholder='Enter your Email...'/>
                    <label htmlFor="message">Message</label>
                    <textarea name="message" id="" rows="6" placeholder='Enter your message...' required></textarea>
                    <button type='submit'>Send Message</button>
                </form>
            </div>

        </div>
    )
}

export default Contact
