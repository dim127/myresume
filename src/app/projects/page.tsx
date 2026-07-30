import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import styles from '../page.module.css';

export default function Projects() {
  const projects = [
    {
      title: "Aegis - SMC Trading Bot",
      slug: "aegis",
      date: "2025 - Present",
      description: "An automated trading bot designed for futures markets across Crypto, Stocks, and Commodities. Aegis continuously scans highly liquid assets and interfaces with Telegram to dispatch high-probability trade setups based on the Smart Money Concept (SMC) strategy.",
      role: "Solo Developer / Creator"
    },
    {
      title: "Medblock - Decentralized Healthcare Records",
      slug: "medblock",
      date: "Feb 2025 - Present",
      description: "Developed a decentralized application (dApp) leveraging blockchain technology to securely store and manage medical records. Medblock ensures patient data privacy, immutability, and seamless interoperability between healthcare providers.",
      role: "Blockchain Developer"
    },
    {
      title: "Real-Time Object Detection System",
      slug: "real-time-object-detection",
      date: "Nov 2024 - Jan 2025",
      description: "Developed a real-time object detection application in Python, leveraging its rich AI and machine learning library ecosystem. Implemented TensorFlow, OpenCV, and NumPy frameworks for image processing and live model inference via webcam input.",
      role: "Backend Developer"
    },
    {
      title: "Network Server Infrastructure Build",
      slug: "network-server-infrastructure",
      date: "Jan 2019 - Feb 2019",
      description: "Designed and deployed a full-featured network server environment using Debian Linux as the OS and Mikrotik router for traffic management. Configured and integrated multiple services including File Sharing (SMB), Web Server (Apache), CMS (WordPress), DNS Server, and Mail Server (Postfix).",
      role: "Server Developer"
    },
    {
      title: "Payroll SaaS Backend",
      slug: "payroll-saas",
      date: "Mar 2026",
      description: "Developed a Software-as-a-Service (SaaS) backend application using Go (Golang) for automated payroll management. The system handles complex salary calculations, taxes, and scalable employee data management securely.",
      role: "Backend Developer"
    },
    {
      title: "Enterprise Network & Fiber Optic Maintenance",
      slug: "telkom-network-maintenance",
      date: "Jan 2018 - Mar 2018",
      description: "Conducted critical network maintenance and troubleshooting for enterprise-grade infrastructure during an internship at PT. Telkom Indonesia. Focused on maximizing network uptime and repairing physical fiber optic connections.",
      role: "Network Technician Intern"
    }
  ];

  return (
    <div className={styles.container}>
      <div style={{ paddingTop: '4rem' }}>
        <h1 className={styles.title} style={{ marginBottom: '1rem' }}>Projects & Case Studies</h1>
        <p className={styles.subtitle}>Detailed breakdowns of my notable work.</p>
        
        <div className={styles.projectGrid}>
          {projects.map((project) => (
            <Link href={`/projects/${project.slug}`} key={project.slug} className={styles.projectCard}>
              <div className={styles.projectContent}>
                <span className={styles.projectDate}>{project.date}</span>
                <h3>{project.title}</h3>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-primary)', marginBottom: '1rem', display: 'block', fontWeight: 500 }}>
                  Role: {project.role}
                </span>
                <p>{project.description}</p>
                <span className={styles.readMore}>View Case Study <ArrowRight size={16} /></span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
