import styles from './About.module.css'

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>About Me</h2>
        <div className={styles.content}>
          <div className={styles.textContent}>
            <p>
              I am a passionate web developer with expertise in React.js, Node.js, Next.js, and various databases 
              like MySQL, PostgreSQL, and MongoDB. With over a year of industry experience, I have worked on 
              large-scale Web2 and Web3 projects, integrating smart contracts into websites and leveraging 
              technologies like Redis, Socket.IO, and viem.
            </p>
            <p>
              My journey in software development involves crafting seamless user experiences, optimizing backend logic, 
              and ensuring smooth real-time interactions. I specialize in DeFi applications, non-custodial wallets, 
              and decentralized trading platforms, always eager to explore new technologies.
            </p>
            <p>
              Whether it's enhancing frontend performance or building scalable backend architectures, I thrive on 
              solving complex problems with innovative solutions. I love building scalable, User-Friendly apps that 
              make life easier.
            </p>

            <div className={styles.stats}>
              <div className={styles.stat}>
                <h3>2+</h3>
                <p>Years Experience</p>
              </div>
              <div className={styles.stat}>
                <h3>10+</h3>
                <p>Projects Completed</p>
              </div>
              <div className={styles.stat}>
                <h3>15+</h3>
                <p>Technologies Mastered</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
