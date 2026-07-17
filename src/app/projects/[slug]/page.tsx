import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import ArchitectureDiagram from '@/components/ui/ArchitectureDiagram';
import styles from './page.module.css';

const projectsData = {
  "real-time-object-detection": {
    title: "Real-Time Object Detection System",
    date: "Nov 2024 - Jan 2025",
    role: "Backend Developer",
    overview: "Developed a real-time object detection application in Python, leveraging its rich AI and machine learning library ecosystem. Delivered a functional system capable of detecting and classifying multiple objects in real time with high accuracy.",
    techStack: ["Python", "TensorFlow", "OpenCV", "NumPy"],
    achievements: [
      "Implemented TensorFlow, OpenCV, and NumPy frameworks for image processing.",
      "Optimized live model inference via webcam input for real-time performance.",
      "Achieved high accuracy in detecting and classifying multiple objects concurrently."
    ]
  },
  "network-server-infrastructure": {
    title: "Network Server Infrastructure Build",
    date: "Jan 2019 - Feb 2019",
    role: "Server Developer",
    overview: "Designed and deployed a full-featured network server environment using Debian Linux as the OS and Mikrotik router for traffic management. The infrastructure was built to support a unified environment for web hosting, file sharing, and DNS management.",
    techStack: ["Debian Linux", "Mikrotik", "Apache", "Postfix", "DNS", "SMB", "WordPress"],
    achievements: [
      "Configured and integrated multiple services within a single unified infrastructure.",
      "Set up File Sharing (SMB) for secure internal network access.",
      "Deployed Web Server (Apache) with CMS (WordPress) integration.",
      "Implemented DNS Server and Mail Server (Postfix) for reliable domain and email management."
    ]
  },
  "medblock": {
    title: "Medblock - Decentralized Healthcare Records",
    date: "Feb 2025 - Present",
    role: "Blockchain Developer",
    overview: "Developed a decentralized application (dApp) leveraging blockchain technology to securely store and manage medical records. Medblock ensures patient data privacy, immutability, and seamless interoperability between healthcare providers.",
    techStack: ["Solidity", "Ethereum", "React.js", "Web3.js", "IPFS"],
    achievements: [
      "Designed and deployed secure smart contracts for managing access control to patient records.",
      "Integrated IPFS for decentralized storage of encrypted medical files.",
      "Built a user-friendly frontend interface using React.js and Web3.js for healthcare professionals and patients."
    ]

  },
  "payroll-saas": {
    title: "Payroll SaaS Backend",
    date: "Mar 2026",
    role: "Backend Developer",
    overview: "Developed a Software-as-a-Service (SaaS) backend application for automated payroll management. The system is engineered to handle complex salary calculations, taxes, and employee data securely.",
    techStack: ["Go (Golang)", "SaaS Architecture", "Backend Engineering"],
    achievements: [
      "Engineered high-performance backend services using Go.",
      "Designed scalable architecture for multi-tenant SaaS payroll processing.",
      "Ensured data security and fast processing times for enterprise-level usage."
    ]
  },
  "telkom-network-maintenance": {
    title: "Enterprise Network & Fiber Optic Maintenance",
    date: "Jan 2018 - Mar 2018",
    role: "Network Technician Intern @ PT. Telkom Indonesia",
    overview: "Conducted critical network maintenance and troubleshooting for enterprise-grade infrastructure during an internship at PT. Telkom Indonesia. Focused on maximizing network uptime and resolving physical infrastructure issues.",
    techStack: ["Fiber Optic", "Network Administration", "Performance Monitoring", "Troubleshooting"],
    achievements: [
      "Performed comprehensive network maintenance tasks including configuration updates and performance monitoring.",
      "Diagnosed and repaired physically damaged and signal-degraded fiber optic cables.",
      "Restored critical network connectivity to ensure seamless enterprise operations."
    ]
  }
};

export default async function ProjectCaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  if (!(slug in projectsData)) {
    notFound();
  }

  const project = projectsData[slug as keyof typeof projectsData];

  return (
    <div className={styles.caseStudy}>
      <Link href="/projects" className={styles.backLink}>
        <ArrowLeft size={16} /> Back to Projects
      </Link>
      
      <header className={styles.header}>
        <span className={styles.date}>{project.date} • {project.role}</span>
        <h1 className={styles.title}>{project.title}</h1>
      </header>

      <div className={styles.content}>
        <ArchitectureDiagram slug={slug} />

        <section className={styles.section}>
          <h2>Overview</h2>
          <p>{project.overview}</p>
        </section>

        <section className={styles.section}>
          <h2>Technologies Used</h2>
          <div className={styles.tags}>
            {project.techStack.map(tech => (
              <span key={tech} className={styles.tag}>{tech}</span>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <h2>Key Achievements</h2>
          <ul className={styles.achievementList}>
            {project.achievements.map((achievement, index) => (
              <li key={index}>
                <CheckCircle2 size={20} className={styles.checkIcon} />
                <span>{achievement}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
