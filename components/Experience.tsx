import styles from './Experience.module.css'
import { FaBriefcase, FaCalendarAlt } from 'react-icons/fa'

export default function Experience() {
  const experiences = [
    {
      id: 1,
      company: 'Tech Solutionor',
      position: 'Full Stack Developer',
      duration: 'Jan 2025 - Present',
      type: 'Full Time',
      description: [
        'Leading full-stack development projects with cutting-edge technologies and modern frameworks',
        'Managing DevOps operations including server deployments, VPS configuration, and cloud infrastructure',
        'Handling production deployments, monitoring applications, and ensuring high availability',
        'Debugging and fixing critical bugs on VPS servers and production environments',
        'Managing iOS app deployments to App Store with TestFlight beta testing',
        'Implementing CI/CD pipelines for automated testing and seamless deployments',
        'Building scalable web applications with focus on performance optimization and user experience',
        'Collaborating with cross-functional teams to deliver high-quality software solutions'
      ],
      technologies: ['React', 'Next.js', 'Node.js', 'Express', 'TypeScript', 'MongoDB', 'PostgreSQL', 'Docker', 'VPS', 'Linux', 'Nginx', 'PM2', 'Git', 'CI/CD', 'iOS Deployment', 'App Store', 'Tailwind CSS']
    },
    {
      id: 2,
      company: 'Maxenius',
      position: 'Web Developer',
      duration: 'Mar 2025 - Dec 2025',
      type: 'Contract',
      description: [
        'Developed dynamic and responsive web applications using modern JavaScript frameworks',
        'Collaborated with design team to implement pixel-perfect UI components',
        'Optimized website performance and improved page load speeds by 30%',
        'Integrated third-party APIs and services for enhanced functionality',
        'Maintained and updated existing web applications with new features and bug fixes'
      ],
      technologies: ['React', 'Next.js', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS', 'Node.js', 'MongoDB', 'REST APIs']
    },
    {
      id: 3,
      company: 'Codix Sol',
      position: 'Full Stack Developer',
      duration: 'July 2024 - Dec 2024',
      type: 'Full Time',
      description: [
        'Developed robust web solutions using the MERN stack with focus on scalability and performance',
        'Optimized enterprise application performance through modular architecture and reusable components',
        'Led adoption of best practices for maintainable React/Node.js systems',
        'Mentored junior developers in modern development practices through knowledge-sharing initiatives',
        'Built REST APIs, secure authentication flows, and responsive UI design aligned with UX principles'
      ],
      technologies: ['React', 'Vite', 'Next.js', 'Node.js', 'Express', 'Web3', 'Wagmi/Reown', 'Viem', 'Socket.io', 'MySQL', 'PostgreSQL', 'MongoDB', 'Tailwind CSS', 'MUI']
    },
    {
      id: 4,
      company: 'Gamica Cloud',
      position: 'MERN Stack Developer',
      duration: 'Nov 2023 - July 2024',
      type: 'Internship',
      description: [
        'Developed 5+ full-stack applications using React, Node.js, Express, and MongoDB',
        'Collaborated with team of developers to optimize workflows and reduce project delivery timelines by 15%',
        'Enhanced application performance by 20% through strategic debugging and code refinement',
        'Mastered HTML, CSS, JavaScript, and React under expert mentorship',
        'Built scalable frontend and full-stack projects from scratch with focus on clean architecture'
      ],
      technologies: ['React', 'Node.js', 'Express', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS', 'MongoDB']
    }
  ]

  return (
    <section id="experience" className={styles.experience}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Work Experience</h2>
        <div className={styles.timeline}>
          {experiences.map((exp, index) => (
            <div key={exp.id} className={styles.timelineItem}>
              <div className={styles.timelineMarker}>
                <div className={styles.markerDot}></div>
                {index !== experiences.length - 1 && <div className={styles.markerLine}></div>}
              </div>
              <div className={styles.experienceCard}>
                <div className={styles.cardHeader}>
                  <div className={styles.headerLeft}>
                    <h3>{exp.position}</h3>
                    <h4>{exp.company}</h4>
                  </div>
                  <div className={styles.headerRight}>
                    <span className={styles.duration}>
                      <FaCalendarAlt /> {exp.duration}
                    </span>
                    <span className={styles.type}>{exp.type}</span>
                  </div>
                </div>
                <ul className={styles.description}>
                  {exp.description.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
                <div className={styles.technologies}>
                  <strong>Technologies:</strong>
                  <div className={styles.techList}>
                    {exp.technologies.map((tech) => (
                      <span key={tech} className={styles.tech}>{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
