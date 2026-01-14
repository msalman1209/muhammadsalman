import styles from './Skills.module.css'
import { FaReact, FaNodeJs, FaPython, FaDatabase, FaGitAlt, FaDocker } from 'react-icons/fa'
import { SiNextdotjs, SiTypescript, SiTailwindcss, SiMongodb, SiPostgresql, SiExpress } from 'react-icons/si'

export default function Skills() {
  const skills = [
    { name: 'React', icon: FaReact, color: '#61DAFB' },
    { name: 'Next.js', icon: SiNextdotjs, color: '#000000' },
    { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
    { name: 'Node.js', icon: FaNodeJs, color: '#339933' },
    { name: 'Express', icon: SiExpress, color: '#000000' },
    { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
    { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
    { name: 'MySQL', icon: FaDatabase, color: '#00758F' },
    { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
    { name: 'Vite', icon: FaReact, color: '#646CFF' },
    { name: 'Socket.io', icon: FaNodeJs, color: '#010101' },
    { name: 'Git', icon: FaGitAlt, color: '#F05032' },
    { name: 'Web3', icon: FaDatabase, color: '#6366f1' },
    { name: 'Wagmi', icon: FaReact, color: '#8B5CF6' },
    { name: 'Viem', icon: FaNodeJs, color: '#F97316' },
    { name: 'Redis', icon: FaDatabase, color: '#DC382D' },
  ]

  return (
    <section id="skills" className={styles.skills}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Skills & Technologies</h2>
        <div className={styles.skillsGrid}>
          {skills.map((skill) => {
            const Icon = skill.icon
            return (
              <div key={skill.name} className={styles.skillCard}>
                <Icon style={{ color: skill.color }} className={styles.icon} />
                <p>{skill.name}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
