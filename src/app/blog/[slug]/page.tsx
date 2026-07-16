import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Calendar } from 'lucide-react';
import styles from './page.module.css';

const blogPosts = {
  "future-of-web3": {
    title: "The Future of Web3 and Decentralized Networks",
    date: "Jul 10, 2026",
    content: `
      Web3 is no longer just a buzzword; it is becoming a foundational shift in how we think about network infrastructure. As an IT specialist with a keen interest in blockchain and decentralized technologies, I believe the transition from centralized client-server models to distributed ledger systems will fundamentally alter network engineering.

      One of the main challenges is latency and data synchronization across disparate nodes. In traditional infrastructure, we rely on heavy load balancers and centralized databases. In Web3, the network *is* the database.

      We are moving towards a future where edge computing and decentralized protocols (like IPFS) will work hand-in-hand to serve content faster, more securely, and without single points of failure.
    `
  },
  "resilient-servers-debian": {
    title: "Building Resilient Server Environments with Debian",
    date: "Jun 22, 2026",
    content: `
      Debian Linux remains one of the most stable and reliable operating systems for server infrastructure. When I built the network server infrastructure back in 2019, utilizing Debian was a strategic choice to ensure long-term stability without the constant churn of rolling releases.

      A key to resiliency is properly isolating services. While Docker is the standard today, understanding how to configure Apache, Postfix, and SMB at the OS level teaches you the fundamentals of ports, permissions, and network routing.

      Always ensure your DNS is configured correctly before setting up mail servers. A simple misconfiguration in your MX or SPF records can lead to emails being silently dropped.
    `
  },
  "optimizing-real-time-ai": {
    title: "Optimizing Real-Time AI Models in Python",
    date: "May 15, 2026",
    content: `
      Running object detection models in real-time requires a delicate balance between accuracy and performance. When developing the Real-Time Object Detection System, I leaned heavily on Python's ecosystem, particularly TensorFlow and OpenCV.

      The biggest bottleneck is usually the I/O between the camera feed and the model inference. By utilizing NumPy for fast array manipulation and offloading as much preprocessing to C-compiled libraries as possible, you can significantly increase your frames per second (FPS).

      Another trick is to resize your input frames before inference. A 1080p frame has 4 times the pixels of a 720p frame, which quadruples your processing time. Downsampling to 416x416 or 640x640 (depending on your model architecture) often yields the best balance.
    `
  }
};

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  if (!(slug in blogPosts)) {
    notFound();
  }

  const post = blogPosts[slug as keyof typeof blogPosts];

  return (
    <div className={styles.blogPost}>
      <Link href="/blog" className={styles.backLink}>
        <ArrowLeft size={16} /> Back to Blog
      </Link>
      
      <header className={styles.header}>
        <div className={styles.meta}>
          <Calendar size={16} />
          <time>{post.date}</time>
        </div>
        <h1 className={styles.title}>{post.title}</h1>
      </header>

      <div className={styles.content}>
        {post.content.split('\n\n').map((paragraph, index) => (
          <p key={index}>{paragraph.trim()}</p>
        ))}
      </div>
    </div>
  );
}
