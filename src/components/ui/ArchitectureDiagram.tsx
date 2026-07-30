'use client';

import React from 'react';
import { 
  Server, Globe, Cpu, Shield, Users, Database, 
  Activity, HardDrive, Network, Box, ArrowRight, Lock, 
  Eye, FileCode2, BarChart2, Bot, Send
} from 'lucide-react';
import styles from './ArchitectureDiagram.module.css';

interface DiagramProps {
  slug: string;
}

const Arrow = () => (
  <div className={styles.arrow}>
    <ArrowRight size={24} />
  </div>
);

const Node = ({ icon: Icon, label, sublabel }: { icon: any, label: string, sublabel: string }) => (
  <div className={styles.node}>
    <div className={styles.iconWrapper}>
      <Icon size={28} />
    </div>
    <div className={styles.nodeInfo}>
      <div className={styles.label}>{label}</div>
      <div className={styles.sublabel}>{sublabel}</div>
    </div>
  </div>
);

export default function ArchitectureDiagram({ slug }: DiagramProps) {
  const renderDiagram = () => {
    switch (slug) {
      case 'medblock':
        return (
          <div className={styles.flow}>
            <Node icon={Users} label="Patient / Doctor" sublabel="Web3 React Frontend" />
            <Arrow />
            <Node icon={Shield} label="Smart Contract" sublabel="Solidity (Access Control)" />
            <Arrow />
            <Node icon={Database} label="IPFS Network" sublabel="Decentralized Storage" />
          </div>
        );
      case 'real-time-object-detection':
        return (
          <div className={styles.flow}>
            <Node icon={Eye} label="Video Feed" sublabel="Webcam / Input" />
            <Arrow />
            <Node icon={Cpu} label="OpenCV Preprocessing" sublabel="Frame Resizing" />
            <Arrow />
            <Node icon={Activity} label="TensorFlow Model" sublabel="Real-time Inference" />
          </div>
        );
      case 'network-server-infrastructure':
        return (
          <div className={styles.flow}>
            <Node icon={Globe} label="Internet" sublabel="WAN" />
            <Arrow />
            <Node icon={Network} label="Mikrotik Router" sublabel="Traffic & Firewall" />
            <Arrow />
            <div className={styles.stack}>
              <Node icon={Server} label="Apache Web" sublabel="Debian Server" />
              <Node icon={HardDrive} label="SMB Storage" sublabel="File Sharing" />
            </div>
          </div>
        );
      case 'payroll-saas':
        return (
          <div className={styles.flow}>
            <Node icon={Globe} label="Client App" sublabel="Web Interface" />
            <Arrow />
            <Node icon={FileCode2} label="Go Backend" sublabel="SaaS API Services" />
            <Arrow />
            <div className={styles.stack}>
              <Node icon={Lock} label="Salary Engine" sublabel="Calc Logic" />
              <Node icon={Database} label="PostgreSQL" sublabel="Multi-tenant DB" />
            </div>
          </div>
        );
      case 'telkom-network-maintenance':
        return (
          <div className={styles.flow}>
            <Node icon={Activity} label="Monitoring" sublabel="NMS Dashboard" />
            <Arrow />
            <Node icon={Network} label="Fiber Optic Node" sublabel="Physical Layer" />
            <Arrow />
            <Node icon={Server} label="Enterprise Core" sublabel="Main Infrastructure" />
          </div>
        );
      case 'aegis':
        return (
          <div className={styles.flow}>
            <Node icon={BarChart2} label="Market Feed" sublabel="Crypto & Stocks" />
            <Arrow />
            <Node icon={Bot} label="Python Engine" sublabel="SMC Setup Scanner" />
            <Arrow />
            <Node icon={Send} label="Telegram" sublabel="Trade Signals" />
          </div>
        );
      default:
        return null;
    }
  };

  const diagramContent = renderDiagram();
  if (!diagramContent) return null;

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>System Architecture Overview</h3>
      {diagramContent}
    </div>
  );
}
