import React from "react";

import styles from "./About.module.css";
import { getImageUrl } from "../../utils";

export const About = () => {
  return (
    <section className={styles.container} id="about">
      <h2 className={styles.title}>About Us</h2>
      <div className={styles.content}>
        <img
          src={getImageUrl("about/hero_diane.png")}
          alt="Diane & Hero"
          className={`${styles.aboutImage} fade-in`}
        />
        <div className={`${styles.aboutItems} fade-in`}>
          <div className={styles.item}>
            <h3>Diane Pearl V. Castrodes</h3>
            <p>
              I'm Diane Pearl, a passionate 3rd-year BS Information Technology student, driven by love for creativity and innovation in the tech world. Enjoying designing and developing user-friendly websites and applications that make everyday life simpler and smarter. With a strong dedication to learning and improving technical skills, I strive to become a well-rounded IT professional ready to take on real-world challenges.
            </p>
            <p><em>Let me turn your ideas into digital experiences.</em></p>
          </div>

          <div className={styles.item}>
            <h3>Hero Angelo M. Mindoro</h3>
            <p>
              Hello! My name is Hero Angelo, a determined BS Information Technology student who believes that technology is the key to shaping a better future. My interests span from coding and system development to exploring how technology can solve modern-day problems. With a mindset focused on innovation and collaboration, I aim to develop impactful solutions that bring meaningful change through technology.
            </p>
            <p><em>Thank you for visiting our portfolio — let's build technology together that inspires progress!</em></p>
          </div>
        </div>
      </div>
    </section>
  );
};
