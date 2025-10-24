import React from 'react'
import './skill.css'
import uidesign from '../../assets/ui-design.png'
import webdesign from '../../assets/website-design.png'
import appdesign from '../../assets/app-design.png'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Skill = () => {
  useGSAP(() => {
    // ✅ Heading fade-up on scroll
    gsap.from('.heading', {
      y: 100,
      opacity: 0,
      duration: 1.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.heading',
        start: 'top 85%',
        end: 'top 60%',
        scrub: true,   // syncs with scroll
      },
    })

   
    gsap.from('.skillbar:nth-child(1)', {
      x: -200,
      opacity: 0,
      duration: 1.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.skillbar:nth-child(1)',
        start: 'top 85%',
        end: 'top 50%',
        scrub: true,
      },
    })

    gsap.from('.skillbar:nth-child(2)', {
      x: 200,
      opacity: 0,
      duration: 1.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.skillbar:nth-child(2)',
        start: 'top 85%',
        end: 'top 50%',
        scrub: true,
      },
    })

    gsap.from('.skillbar:nth-child(3)', {
      x: -200,
      opacity: 0,
      duration: 1.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.skillbar:nth-child(3)',
        start: 'top 85%',
        end: 'top 50%',
        scrub: true,
      },
    })
  })

  return (
    <section id="skills" className='about'>
      <span className='heading'>What I do?</span>
      <span className="para">
        I’m a full-stack web and mobile app developer committed to delivering high-quality digital solutions.
        From concept to deployment, I ensure every project is efficient, elegant, and impactful.
        Innovation and user experience are at the core of everything I build.
      </span>

      <div className='skilbars'>
        <div className="skillbar">
          <img src={uidesign} alt="ui design" className="uidesignimg" />
          <div className="skilltext">
            <h1>UX/UI Design</h1>
            <p>I craft clean, user-friendly, and visually engaging UI designs that enhance user experience</p>
          </div>
        </div>

        <div className="skillbar">
          <img src={webdesign} alt="web design" className="uidesignimg" />
          <div className="skilltext">
            <h1>Web Development</h1>
            <p>Specialized in creating visually appealing and user-centered web designs</p>
          </div>
        </div>

        <div className="skillbar">
          <img src={appdesign} alt="app design" className="uidesignimg" />
          <div className="skilltext">
            <h1>App Development</h1>
            <p>Focused on creating scalable and efficient mobile apps that connect people and technology</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skill
