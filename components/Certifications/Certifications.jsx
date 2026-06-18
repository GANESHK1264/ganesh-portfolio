'use client';

import styles from './Certifications.module.css';

const certifications = [
  {
    title: 'NPTEL',
    issuer: 'IIT Courses',
    description:
      'Completed certification programs in Computer Networks, Programming, and Software Engineering.',
  },
  {
    title: 'Infosys Springboard',
    issuer: 'Infosys',
    description:
      'Completed technology learning paths covering software development and emerging technologies.',
  },
  {
    title: 'Coursera',
    issuer: 'Coursera Platform',
    description:
      'Completed professional courses in web development and modern programming technologies.',
  },
  {
    title: 'IBM SkillsBuild',
    issuer: 'IBM',
    description:
      'Earned certifications focused on AI, cloud technologies, and software engineering.',
  },
];

export default function Certifications() {
  return (
    <section className={styles.certifications} id="certifications">
      <div className={styles.container}>

        <span className={styles.tag}>
          CERTIFICATIONS
        </span>

        <h2 className={styles.title}>
          Learning Never
          <span> Stops</span>
        </h2>

        <div className={styles.grid}>
          {certifications.map((cert, index) => (
            <div key={index} className={styles.card}>

              <div className={styles.icon}>
                🏆
              </div>

              <h3>{cert.title}</h3>

              <span className={styles.issuer}>
                {cert.issuer}
              </span>

              <p>{cert.description}</p>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}