import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Github, ExternalLink } from 'lucide-react';
import ArchitectureDiagram from '@/components/ui/ArchitectureDiagram';
import styles from '../../page.module.css';

export default function AegisProject() {
  return (
    <div className={styles.container}>
      <div style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
        <Link href="/projects" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
          <ArrowLeft size={16} /> Back to Projects
        </Link>
        
        <h1 className={styles.title} style={{ marginBottom: '1rem' }}>Aegis - SMC Trading Bot</h1>
        
        <div style={{ display: 'flex', gap: '2rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
          <div>
            <span style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-tertiary)', marginBottom: '0.25rem' }}>Role</span>
            <span style={{ fontWeight: 500 }}>Solo Developer / Creator</span>
          </div>
          <div>
            <span style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-tertiary)', marginBottom: '0.25rem' }}>Timeline</span>
            <span style={{ fontWeight: 500 }}>2025 - Present</span>
          </div>
          <div>
            <span style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-tertiary)', marginBottom: '0.25rem' }}>Tech Stack</span>
            <span style={{ fontWeight: 500 }}>Python, Telegram API, Trading Data Feeds</span>
          </div>
        </div>

        <ArchitectureDiagram slug="aegis" />

        <div style={{ maxWidth: '800px', marginTop: '3rem', lineHeight: 1.7, color: 'var(--text-secondary)' }}>
          <h2 style={{ fontSize: '1.5rem', color: 'var(--text-primary)', marginBottom: '1rem', marginTop: '2.5rem' }}>Overview</h2>
          <p style={{ marginBottom: '1.5rem' }}>
            Aegis is an automated trading bot designed for futures markets across multiple asset classes, including Cryptocurrency, Stocks, and Commodities. It focuses on highly liquid assets such as BTC, HYPE, BNB, XRP, SOL, LINK, AAPL, NVDA, S&P 500, and Gold. The bot continuously scans the market to identify high-probability trading setups based on the Smart Money Concept (SMC) strategy.
          </p>

          <h2 style={{ fontSize: '1.5rem', color: 'var(--text-primary)', marginBottom: '1rem', marginTop: '2.5rem' }}>Architecture & Workflow</h2>
          <p style={{ marginBottom: '1.5rem' }}>
            The core engine is built in Python, prioritizing speed and real-time data processing. The bot interfaces directly with Telegram, acting as a real-time signal dispatcher for traders.
          </p>
          <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
            <li style={{ marginBottom: '0.5rem' }}><strong>Market Scanner:</strong> Continuously pulls real-time price and volume data for specific pairs.</li>
            <li style={{ marginBottom: '0.5rem' }}><strong>SMC Engine:</strong> Analyzes the data to detect market structures like Order Blocks (OB), Break of Structure (BOS), and Liquidity Grabs—core elements of the Smart Money Concept.</li>
            <li style={{ marginBottom: '0.5rem' }}><strong>Telegram Integration:</strong> Once a valid setup is detected, the bot instantly dispatches an actionable trading signal to a designated Telegram channel or user.</li>
          </ul>

          <h2 style={{ fontSize: '1.5rem', color: 'var(--text-primary)', marginBottom: '1rem', marginTop: '2.5rem' }}>Impact</h2>
          <p style={{ marginBottom: '1.5rem' }}>
            Aegis eliminates the need for traders to manually stare at charts across 10+ pairs simultaneously. By automating the technical analysis specifically for SMC, it provides objective, data-driven entry signals, allowing for faster and more disciplined trading execution in highly volatile futures markets.
          </p>
        </div>
      </div>
    </div>
  );
}
