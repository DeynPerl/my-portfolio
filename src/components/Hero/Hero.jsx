import React from "react";

import styles from "./Hero.module.css";
import { getImageUrl } from "../../utils";

export const Hero = () => {
  return (
    <section className={styles.container}>
      <div className={`${styles.content} fade-in`}>
        <h1 className={styles.title}>Hero &amp; & Diane</h1>
        <p className={styles.description}>
          Two Minds, One Vision — Creating Digital Solutions That Inspire.
        </p>
        <a href="mailto:diane@example.com" className={styles.contactBtn}>
          Contact Us
        </a>
      </div>
      <img
        src={getImageUrl("about/hero_diane_portfolio_main\assets\hero")}
        alt="Diane and Hero"
        className={`${styles.heroImg} fade-in`}
      />
      <div className={styles.topBlur} />
      <div className={styles.bottomBlur} />
    </section>
  );
};
