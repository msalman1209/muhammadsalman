import styles from './Projects.module.css'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Popit Game',
      description: 'Innovative blockchain-integrated game where users bet cryptocurrency to participate in real-time gameplay. Features secure wallet integration and live betting mechanics.',
      technologies: ['Next.js', 'Web3', 'Viem', 'Smart Contracts'],
      github: 'https://github.com/msalman1209',
      live: 'https://dev.popit-game.top/',
      image: '/project1.jpg'
    },
    {
      id: 2,
      title: 'PerkSwap',
      description: 'Cryptocurrency exchange platform offering streamlined buying/selling/swapping, mirroring major exchanges\' scale. Provides seamless DeFi trading experience.',
      technologies: ['React', 'Node.js', 'Web3', 'DeFi'],
      github: 'https://github.com/msalman1209',
      live: 'https://perkswap.netlify.app/',
      image: '/project2.jpg'
    },
    {
      id: 3,
      title: 'Cro Create',
      description: 'Web3 platform on Cronos Chain offering tools for token creation, liquidity management, and airdrops, empowering decentralized community growth.',
      technologies: ['Next.js', 'Wagmi', 'Cronos', 'Smart Contracts'],
      github: 'https://github.com/msalman1209',
      live: 'https://crocreate.app/',
      image: '/project3.jpg'
    },
    {
      id: 4,
      title: 'Champion Footballer',
      description: 'Full-stack sports management platform for football enthusiasts. Features player statistics, match schedules, and real-time updates with powerful backend API using Koa framework.',
      technologies: ['Next.js', 'Node.js', 'Koa', 'PostgreSQL'],
      github: 'https://github.com/msalman1209',
      live: 'https://github.com/msalman1209',
      image: '/project4.jpg'
    },
    {
      id: 5,
      title: 'Crown Excel',
      description: 'Modern business management application built with Next.js. Features advanced data visualization, reporting tools, and intuitive user interface for efficient workflow management.',
      technologies: ['Next.js', 'TypeScript', 'Tailwind CSS'],
      github: 'https://github.com/msalman1209',
      live: 'https://crown-excel.vercel.app/',
      image: '/project5.jpg'
    },
    {
      id: 6,
      title: 'Q Management',
      description: 'Comprehensive queue and task management system with RESTful API backend. Streamlines operations with real-time notifications, user roles, and efficient resource allocation.',
      technologies: ['Next.js', 'Node.js', 'Express', 'MySql'],
      github: 'https://github.com/msalman1209',
      live: 'https://qmanagement-frontend.vercel.app/',
      image: '/project6.jpg'
    },
    {
      id: 7,
      title: 'Visit Las Vegas',
      description: 'Comprehensive Las Vegas tourism platform featuring shows, events, hotels, and entertainment guides. Integrated external APIs for real-time event listings, hotel bookings, and trending attractions.',
      technologies: ['Next.js', 'TypeScript', 'API Integration', 'Tailwind CSS'],
      github: 'https://github.com/msalman1209',
      live: 'https://visit-las-vegas.vercel.app/',
      image: '/project7.jpg'
    },
  ]

  return (
    <section id="projects" className={styles.projects}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>My Projects</h2>
        <div className={styles.projectsGrid}>
          {projects.map((project) => (
            <div key={project.id} className={styles.projectCard}>
              <div className={styles.projectImage}>
                <div className={styles.imagePlaceholder}>
                  <span>{project.title}</span>
                </div>
              </div>
              <div className={styles.projectContent}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className={styles.technologies}>
                  {project.technologies.map((tech) => (
                    <span key={tech} className={styles.tech}>{tech}</span>
                  ))}
                </div>
                <div className={styles.projectLinks}>
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <FaGithub /> Code
                  </a>
                  <a href={project.live} target="_blank" rel="noopener noreferrer">
                    <FaExternalLinkAlt /> Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
