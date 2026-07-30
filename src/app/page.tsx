import React from 'react';
import Link from 'next/link';
import { ArrowRight, Download, Server, Code, Database, Blocks } from 'lucide-react';
import ContactForm from '@/components/ui/ContactForm';
import styles from './page.module.css';

export default function Home() {
  const techStack = [
    "Python", "Java", "Go (Golang)", "Kotlin", "PHP", 
    "React.js", "Next.js", "TypeScript", 
    "TensorFlow", "OpenCV", "NumPy",
    "Solidity", "Web3.js", "IPFS",
    "Linux Administration", "Mikrotik", "Fiber Optic", "SaaS Architecture"
  ];

  return (
    <div className={styles.container}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>
            Crafting elegant software and resilient networks.
          </h1>
          <p className={styles.subtitle}>
            Hi, I'm Dimas Ananda. An IT Specialist and Network & Software Engineer with a passion for building robust infrastructure and AI-powered systems.
          </p>
          <div className={styles.ctaGroup}>
            <Link href="/projects" className={styles.primaryBtn}>
              View My Work <ArrowRight size={18} />
            </Link>
            <a href="mailto:bravodimasananda@gmail.com" className={styles.secondaryBtn}>
              Contact Me
            </a>
            <a href="/dimas_ananda_cv.pdf" download="Dimas_Ananda_CV.pdf" className={styles.secondaryBtn} style={{ gap: '0.5rem' }}>
              <Download size={18} /> Download CV
            </a>
          </div>
        </div>
      </section>

      {/* About Overview */}
      <section className={styles.about}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>What I Do</h2>
          <div className={styles.line}></div>
        </div>
        <div className={styles.skillsGrid}>
          <div className={styles.skillCard}>
            <div className={styles.skillIcon}><Server size={24} /></div>
            <h3>Network Engineering</h3>
            <p>Designing, configuring, and maintaining secure server infrastructures and fiber optic networks.</p>
          </div>
          <div className={styles.skillCard}>
            <div className={styles.skillIcon}><Code size={24} /></div>
            <h3>Software Development</h3>
            <p>Building high-performance applications with Python, React.js, and Golang.</p>
          </div>
          <div className={styles.skillCard}>
            <div className={styles.skillIcon}><Database size={24} /></div>
            <h3>AI & Data</h3>
            <p>Implementing real-time object detection and intelligent data management systems.</p>
          </div>
          <div className={styles.skillCard}>
            <div className={styles.skillIcon}><Blocks size={24} /></div>
            <h3>Blockchain & Cryptography</h3>
            <p>Developing secure, decentralized applications (dApps) and smart contracts using Web3 technologies.</p>
          </div>
        </div>

        <div className={styles.sectionHeader} style={{ marginTop: '4rem', marginBottom: '1.5rem' }}>
          <h2 className={styles.sectionTitle} style={{ fontSize: '1.5rem' }}>Technologies & Tools</h2>
          <div className={styles.line}></div>
        </div>
        <div className={styles.techPills}>
          {techStack.map(tech => (
            <span key={tech} className={styles.techPill}>{tech}</span>
          ))}
        </div>
      </section>

      {/* Featured Projects Preview */}
      <section className={styles.projects}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Featured Work</h2>
          <Link href="/projects" className={styles.viewAll}>View All</Link>
        </div>
        <div className={styles.projectGrid}>
          <Link href="/projects/aegis" className={styles.projectCard}>
            <div className={styles.projectContent}>
              <span className={styles.projectDate}>2025 - Present</span>
              <h3>Aegis - SMC Trading Bot</h3>
              <p>Automated futures trading bot for Crypto & Stocks, dispatching Smart Money Concept signals via Telegram.</p>
              <span className={styles.readMore}>View Case Study <ArrowRight size={16} /></span>
            </div>
          </Link>
          <Link href="/projects/medblock" className={styles.projectCard}>
            <div className={styles.projectContent}>
              <span className={styles.projectDate}>Feb 2025 - Present</span>
              <h3>Medblock - Decentralized Healthcare Records</h3>
              <p>dApp leveraging blockchain technology to securely store and manage medical records with IPFS.</p>
              <span className={styles.readMore}>View Case Study <ArrowRight size={16} /></span>
            </div>
          </Link>
          <Link href="/projects/real-time-object-detection" className={styles.projectCard}>
            <div className={styles.projectContent}>
              <span className={styles.projectDate}>Nov 2024 - Jan 2025</span>
              <h3>Real-Time Object Detection System</h3>
              <p>AI application built with Python, TensorFlow, and OpenCV for live model inference.</p>
              <span className={styles.readMore}>View Case Study <ArrowRight size={16} /></span>
            </div>
          </Link>
          <Link href="/projects/network-server-infrastructure" className={styles.projectCard}>
            <div className={styles.projectContent}>
              <span className={styles.projectDate}>Jan 2019 - Feb 2019</span>
              <h3>Network Server Infrastructure Build</h3>
              <p>Full-featured Debian Linux server environment with integrated web, mail, and file sharing services.</p>
              <span className={styles.readMore}>View Case Study <ArrowRight size={16} /></span>
            </div>
          </Link>
        </div>
      </section>

      {/* Contact Section */}
      <section className={styles.contact}>
        <div className={styles.contactContainer}>
          <div className={styles.contactInfo}>
            <h2 className={styles.sectionTitle}>Let's work together</h2>
            <p>Interested in collaborating or have a project in mind? Fill out the form or reach out directly.</p>
          </div>
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
