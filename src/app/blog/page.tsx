import React from 'react';
import Link from 'next/link';
import { ArrowRight, Calendar } from 'lucide-react';
import styles from './page.module.css';

export default function Blog() {
  const posts = [
    {
      title: "The Future of Web3 and Decentralized Networks",
      slug: "future-of-web3",
      date: "Jul 10, 2026",
      excerpt: "Exploring the intersection of blockchain technology and modern network infrastructure. How decentralized systems are reshaping the internet."
    },
    {
      title: "Building Resilient Server Environments with Debian",
      slug: "resilient-servers-debian",
      date: "Jun 22, 2026",
      excerpt: "A deep dive into configuring Debian Linux for high availability, security, and optimal performance in enterprise environments."
    },
    {
      title: "Optimizing Real-Time AI Models in Python",
      slug: "optimizing-real-time-ai",
      date: "May 15, 2026",
      excerpt: "Techniques for reducing latency and improving inference speeds for computer vision applications using TensorFlow and OpenCV."
    }
  ];

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Industry Insights</h1>
        <p className={styles.subtitle}>Thoughts, tutorials, and deep dives into Network Engineering, Software Development, and AI.</p>
      </header>

      <div className={styles.blogGrid}>
        {posts.map((post) => (
          <article key={post.slug} className={styles.blogCard}>
            <Link href={`/blog/${post.slug}`} className={styles.cardLink}>
              <div className={styles.meta}>
                <Calendar size={14} className={styles.icon} />
                <time dateTime={post.date}>{post.date}</time>
              </div>
              <h2 className={styles.postTitle}>{post.title}</h2>
              <p className={styles.excerpt}>{post.excerpt}</p>
              <span className={styles.readMore}>Read Article <ArrowRight size={16} /></span>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
