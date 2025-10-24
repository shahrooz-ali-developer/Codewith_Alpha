// import React, { useRef } from 'react'
import './intro.css'
import { Link } from 'react-scroll'
import bckimage from '../../assets/shah.png'
import btnimage from '../../assets/hireme.png'
import bvideo from '../../assets/backgrounvideo.mp4';
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
const Intro=()=>{

 useGSAP(() => {
   
    gsap.to('.background', {
      y: -40, 
     
              
      duration: 4,       
            repeat: -1,           
               yoyo: true,        
      ease: 'sine.inOut' 
    })
  })
  return (
    
    <section id="intro" className='home'>
      <video src={bvideo} loop muted autoPlay playsInline preload="auto" className='bvideo' type='video/mp4'></video>
        <div className="introcontent" >
            <span className="hello">Hello,</span>
            <span className="introtext">I'm <span className="introname">Shahrooz</span><br />Web Developer</span>
            <p className="intropara">I'm skilled web developer with experince in diffrent projects</p>
            <Link ><button className='btn'><img src={btnimage} alt="" className='btnimg'/>Hire me</button></Link>
        </div>
        <img src={bckimage} alt="background-image" className='background' />
    </section>
  )
}

export default Intro;
