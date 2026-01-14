'use client'
import styles from './Hero.module.css'
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope } from 'react-icons/fa'

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>
          <p className={styles.greeting}>Hello, I'm</p>
          <h1 className={styles.name}>Muhammad Salman</h1>
          <h2 className={styles.title}>Full Stack Developer</h2>
          <p className={styles.description}>
            Turning Ideas into Code & Making the Web Cooler 🚀
            I'm a full-stack developer who loves building efficient, scalable, and intuitive applications. 
            Software Engineer by day, Web3 explorer by night.
          </p>
          
          <div className={styles.buttons}>
            <button className={styles.primaryBtn} onClick={() => {
              const element = document.getElementById('projects')
              element?.scrollIntoView({ behavior: 'smooth' })
            }}>
              View My Work
            </button>
            <button className={styles.secondaryBtn} onClick={() => {
              const element = document.getElementById('contact')
              element?.scrollIntoView({ behavior: 'smooth' })
            }}>
              Contact Me
            </button>
          </div>

          <div className={styles.socials}>
            <a href="https://github.com/msalman1209" target="_blank" rel="noopener noreferrer">
              <FaGithub />
            </a>
            <a href="https://www.linkedin.com/in/malik-salman-b53839284" target="_blank" rel="noopener noreferrer">
              <FaLinkedin />
            </a>
            <a href="https://www.instagram.com/maliksalmancoffical/" target="_blank" rel="noopener noreferrer">
              <FaInstagram />
            </a>
            <a href="mailto:salman@example.com">
              <FaEnvelope />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
