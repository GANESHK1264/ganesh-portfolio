'use client';

import styles from './Timeline.module.css';

const timelineData = [
  {
    year: '2022',
    title: 'Completed Higher Secondary Education in Computer Science',
    description:
      'Began my journey into programming, software development, and computer science fundamentals.',
  },
  {
    year: '2025',
    title: 'Completed B.Sc Degree in Computer Science',
    description:
      'Successfully graduated and strengthened my technical foundation through projects and practical learning.',
  },
  {
    year: '2025',
    title: 'Started My Journey in MCA',
    description:
      'Focused on advanced software engineering, full stack development, and AI technologies.',
  },
  {
    year: '2025',
    title: 'Built AI-Based Projects',
    description:
      'Developed Smart Interview System, Smart Paper Evaluation System, and Placement Preparation Portal.',
  },
  {
    year: '2026',
    title: 'Aspiring Software Developer',
    description:
      'Preparing for placements and building production-grade applications using modern technologies.',
  },
];

export default function Timeline() {
  return (
    <section className={styles.timelineSection} id="timeline">
      <div className={styles.container}>

        <span className={styles.tag}>
          MY JOURNEY
        </span>

        <h2 className={styles.title}>
          Education &
          <span> Career Timeline</span>
        </h2>

        <div className={styles.timeline}>
          {timelineData.map((item, index) => (
            <div className={styles.item} key={index}>

              <div className={styles.left}>
                <span className={styles.year}>
                  {item.year}
                </span>
              </div>

              <div className={styles.center}>
                <div className={styles.dot}></div>
              </div>

              <div className={styles.right}>
                <div className={styles.card}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}