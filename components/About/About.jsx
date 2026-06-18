'use client';

import styles from './About.module.css';

export default function About() {
  return (
    <section className={styles.about} id="about">

      <div className={styles.bgText}>
        GANESH
      </div>

      <div className={styles.glowOne}></div>
      <div className={styles.glowTwo}></div>

      <div className={styles.container}>

        <div className={styles.left}>

          <span className={styles.tag}>
            WHO I AM
          </span>

          <h2 className={styles.heroTitle}>
            Ganesh
            <br />
            <span>K</span>
          </h2>

          <div className={styles.identity}>
            <span>MCA Student</span>
            <span>Full Stack Developer</span>
            <span>AI Enthusiast</span>
          </div>

          <div className={styles.story}>

            <h3>My Story</h3>

            <p>
              I don't just build websites. I build intelligent
              digital products that combine design, software
              engineering, and artificial intelligence.
            </p>

            <p>
              My journey started with curiosity about technology
              and evolved into a passion for creating impactful
              solutions. Today, I focus on developing modern
              web applications, AI-powered platforms, and
              user-centered digital experiences.
            </p>

          </div>

          <div className={styles.educationCard}>

            <h3>Education</h3>

            <p>
              MCA — Mepco Schlenk Engineering College
            </p>

            <p>
              B.Sc Computer Science — G. Venkataswamy Naidu College
            </p>

          </div>

        </div>

        <div className={styles.right}>

          <div className={styles.imageWrapper}>

            <div className={styles.imageGlow}></div>

            <img
              src="/images/Profile.jpeg"
              alt="Ganesh"
              className={styles.image}
            />

          </div>

        </div>

      </div>

      <div className={styles.stats}>

        <div className={styles.stat}>
          <h3>10+</h3>
          <span>Projects</span>
        </div>

        <div className={styles.stat}>
          <h3>15+</h3>
          <span>Technologies</span>
        </div>

        <div className={styles.stat}>
          <h3>2+</h3>
          <span>Years Learning</span>
        </div>

      </div>

      <div className={styles.focusSection}>

        <h3>Currently Working On</h3>

        <div className={styles.focusGrid}>

          <div className={styles.focusCard}>
            <h4>Smart Interview System</h4>
            <p>
              AI-powered interview preparation and evaluation platform.
            </p>
          </div>

          <div className={styles.focusCard}>
            <h4>Paper Evaluation System</h4>
            <p>
              OCR & NLP based automated answer sheet evaluation.
            </p>
          </div>

          <div className={styles.focusCard}>
            <h4>Placement Portal</h4>
            <p>
              Complete preparation ecosystem for students.
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}