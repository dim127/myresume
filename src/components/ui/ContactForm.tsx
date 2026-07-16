'use client';

import React, { useState } from 'react';
import styles from '@/app/page.module.css';

export default function ContactForm() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    
    const subject = encodeURIComponent(`New message from ${name} (Portfolio)`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    
    window.location.href = `mailto:bravodimasananda@gmail.com?subject=${subject}&body=${body}`;
    
    // Reset form after clicking
    setTimeout(() => {
      form.reset();
    }, 1000);
  };

  return (
    <form className={styles.contactForm} onSubmit={handleSubmit}>
      <div className={styles.inputGroup}>
        <label htmlFor="name">Name</label>
        <input type="text" name="name" id="name" placeholder="John Doe" required />
      </div>
      <div className={styles.inputGroup}>
        <label htmlFor="email">Email</label>
        <input type="email" name="email" id="email" placeholder="john@example.com" required />
      </div>
      <div className={styles.inputGroup}>
        <label htmlFor="message">Message</label>
        <textarea name="message" id="message" rows={5} placeholder="How can I help you?" required></textarea>
      </div>
      
      <button type="submit" className={styles.submitBtn}>
        Send Message via Email Client
      </button>
    </form>
  );
}
