'use client';

import styles from './Footer.module.css';

export default function Footer() {

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className={styles.footer}>

      <div className={styles.container}>

        <div className={styles.brand}>
          <h2>Ganesh K</h2>

          <p>
            MCA Student • Full Stack Developer • AI Enthusiast
          </p>
        </div>

        <div className={styles.links}>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <div className={styles.socials}>
          <a href="https://www.linkedin.com/in/ganesh-k-gjk12/" target="_blank">LinkedIn</a>
          <a href="https://github.com/GANESHK1264">GitHub</a>
          <a href="mailto:ganeshk25092004@gmail.com">Email</a>
        </div>

      </div>

      <div className={styles.bottom}>
        <p>
          © 2026 Ganesh K. All Rights Reserved.
        </p>

        <button
          onClick={scrollTop}
          className={styles.topBtn}
        >
          ↑
        </button>
      </div>

    </footer>
  );
}