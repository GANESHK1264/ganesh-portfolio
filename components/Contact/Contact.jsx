'use client';

import styles from './Contact.module.css';

export default function Contact() {
  return (
    <section className={styles.contact} id="contact">
      <div className={styles.container}>

        <div className={styles.left}>

          <span className={styles.tag}>
            GET IN TOUCH
          </span>

          <h2 className={styles.title}>
            Let's Build Something
            <span> Amazing Together</span>
          </h2>

          <p className={styles.description}>
            Whether it's a project, internship opportunity,
            freelance collaboration, or simply a conversation
            about technology, feel free to reach out.
          </p>

          <div className={styles.socials}>
            <a href="https://www.linkedin.com/in/ganesh-k-gjk12/" target="_blank">
              LinkedIn
            </a>

            <a href="https://github.com/GANESHK1264" target="_blank">
              GitHub
            </a>

            <a href="mailto:ganeshk25092004@gmail.com">
              Email
            </a>

            <a href="/resume.pdf" download>
              Resume
            </a>
          </div>

        </div>

        <div className={styles.right}>

          <form className={styles.form}>

            <input
              type="text"
              placeholder="Your Name"
            />

            <input
              type="email"
              placeholder="Your Email"
            />

            <input
              type="text"
              placeholder="Subject"
            />

            <textarea
              rows="6"
              placeholder="Message"
            ></textarea>

            <button type="submit">
              Send Message
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}