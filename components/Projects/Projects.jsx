'use client';

import styles from './Projects.module.css';
const projects = [
  {
    id: '01',
    title: 'Smart Interview System',
    category: 'AI Powered Platform',
    image: '/Interview.png',
    description:
      'AI-driven interview preparation platform with resume parsing, speech analysis, NLP evaluation, automated scoring, and performance insights.',
    tech: ['React', 'Flask', 'Python', 'NLP'],
  },

  {
    id: '02',
    title: 'Smart Paper Evaluation',
    category: 'Educational Technology',
    image: '/evaluation.png',
    description:
      'OCR and NLP based answer sheet evaluation system capable of extracting, analyzing, and grading student responses automatically.',
    tech: ['Python', 'OCR', 'spaCy', 'SQLite'],
  },
];

export default function Projects() {
  return (
    <section className={styles.projects} id="projects">

      <div className={styles.glow}></div>

      <div className={styles.header}>
        <span>FEATURED WORK</span>

        <h2>
          <span> Projects</span>
        </h2>
      </div>

      {projects.map((project, index) => (
        <div
          key={project.id}
          className={`${styles.project} ${
            index % 2 !== 0 ? styles.reverse : ''
          }`}
        >

          <div className={styles.imageSection}>
            <img
              src={project.image}
              alt={project.title}
            />
          </div>

          <div className={styles.content}>

            <span className={styles.number}>
              {project.id}
            </span>

            <span className={styles.category}>
              {project.category}
            </span>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className={styles.techStack}>
              {project.tech.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <div className={styles.actions}>
              <button>
                Live Demo
              </button>

              <button>
                GitHub
              </button>
            </div>

          </div>

        </div>
      ))}

    </section>
  );
}