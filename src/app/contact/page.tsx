import React from 'react';
import ContactForm from '@/components/ui/ContactForm';
import styles from '../page.module.css';

export default function Contact() {
  return (
    <div className={styles.container} style={{ paddingTop: '4rem', paddingBottom: '0' }}>
      <section className={styles.contact} style={{ margin: 0 }}>
        <div className={styles.contactContainer}>
          <div className={styles.contactInfo}>
            <h1 className={styles.title} style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Let's work together</h1>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: '1.1rem' }}>
              Interested in collaborating or have a project in mind? Fill out the form or reach out directly via email.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
