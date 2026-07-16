import React from 'react';
import Link from 'next/link';
import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Link href="/" className={styles.logo}>
              D<span>A</span>
            </Link>
            <p className={styles.description}>
              IT Specialist & Network Engineer crafting solid infrastructure and clean software.
            </p>
          </div>
          <div className={styles.socials}>
            <a href="https://github.com/dim127" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="GitHub">
              <FaGithub size={20} />
            </a>
            <a href="https://www.linkedin.com/in/dimas-ananda-0b4336223/" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="LinkedIn">
              <FaLinkedin size={20} />
            </a>
            <a href="mailto:bravodimasananda@gmail.com" className={styles.socialLink} aria-label="Email">
              <Mail size={20} />
            </a>
          </div>
        </div>
        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {currentYear} Dimas Ananda. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
