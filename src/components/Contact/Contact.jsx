import React from "react";

import styles from "./Contact.module.css";
import { getImageUrl } from "../../utils";

export const Contact = () => {
  return (
    <footer id="contact" className={styles.container}>
      <div className={styles.text}>
        <h2>Contact</h2>
        <p>Feel free to reach out!</p>
      </div>

      <div className={styles.Ptext}> 
      <p>© 2025 Diane  &amp; Hero . All rights reserved.</p>
      </div>

      <ul className={styles.social}>
        <li className={styles.link}>
          <img src={getImageUrl("contact/emailIcon.png")} alt="Email icon" />
          <a href="mailto:diane@example.com">castrodesdianepearlvillanueva@example.com</a>
        </li>
        <li className={styles.link}>
          <img src={getImageUrl("contact/fbIcon.png")} alt="Facebook icon" />
          <a href="https://facebook.com/diane.profile">https://www.facebook.com/dnprl</a>
        </li>
        <li className={styles.link}>
          <img src={getImageUrl("contact/githubIcon.png")} alt="Github icon" />
          <a href="https://github.com/diane-profile">github.com/deynperl-profile</a>
        </li>
      </ul>

    </footer>

  );
};
