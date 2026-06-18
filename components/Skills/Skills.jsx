'use client';

import styles from './Skills.module.css';

const skills = [
  'React',
  'Next.js',
  'JavaScript',
  'TypeScript',
  'Python',
  'Flask',
  'Node.js',
  'Express',
  'Java',
  'MongoDB',
  'MySQL',
  'SQLite',
  'Git',
  'GitHub',
  'Postman',
  'VS Code',
  'Tailwind CSS',
  'REST API',
];

export default function Skills() {
  return (
    <section className={styles.skills} id="skills">

      <div className={styles.glowOne}></div>
      <div className={styles.glowTwo}></div>

      <div className={styles.container}>

        <span className={styles.tag}>
          TECHNOLOGIES
        </span>

        <h2 className={styles.title}>
          Tools &
          <span> Technologies</span>
        </h2>

        <p className={styles.subtitle}>
          Technologies I use to transform ideas into
          scalable, intelligent and immersive digital products.
        </p>

        <div className={styles.cloud}>

          {skills.map((skill, index) => (
            <div
              key={index}
              className={styles.skill}
            >
              {skill}
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}