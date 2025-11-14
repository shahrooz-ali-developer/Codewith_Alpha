import React, { useState } from "react";
import "./contact.css";
import img from "../../assets/planet-removebg-preview.png";
import axios from 'axios';



const Contact = () => {

 const [name,setName] =useState("");
  const [email,setEmail] =useState("");
  const [msg,setMsg] =useState("");

 const handleSubmit = (e) => {
  e.preventDefault();

  const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:5000";

  axios
    .post(`${API_BASE}/contact`, { name, email, msg })
    .then((result) => {
      console.log("✅ Message sent:", result.data);
      setName("");
      setEmail("");
      setMsg("");
    })
    .catch((err) => console.error("Error:", err));
};


  return (
    <section id="contact" className="contact-section">
      <div className="main">
        <div className="form-div">
          <h2 className="contact-heading">Get in Touch</h2>

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <input type="text" placeholder="Enter Your Name" required value={name} onChange={(e)=> setName(e.target.value)} />
            </div>

            <div className="input-group">
              <input type="email" placeholder="XYZ@gmail.com" required value={email} onChange={(e)=>setEmail(e.target.value)}  />
            </div>

            <div className="input-group">
              <textarea placeholder="Your Message..." rows="5" value={msg} required onChange={(e)=>setMsg(e.target.value)}></textarea>
            </div>

            <div className="submit">
              <button type="submit">Send Message</button>
            </div>
          </form>
        </div>

        <div className="pic">
          <img src={img} alt="Planet" />
        </div>
      </div>
    </section>
  );
};

export default Contact;
