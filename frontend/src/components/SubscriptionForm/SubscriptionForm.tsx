"use client"

import { useState } from 'react';
import styles from './SubscriptionForm.module.scss';
import InViewAnim from './../../utils/InViewAnim/InViewAnim'

interface SubscriptionFormProps {
  content?: any; // Replace 'any' with the appropriate type
}

export default function SubscriptionForm({content}: SubscriptionFormProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) return;
    
    setStatus('loading');
    setMessage('');
    
    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setStatus('success');
        setMessage(data.message || 'Successfully subscribed!');
        setEmail('');
      } else {
        setStatus('error');
        setMessage(data.error || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      setStatus('error');
      setMessage('Network error. Please try again.');
    }
  };

  return(
    <InViewAnim><div className={styles.component}>
      <div className={styles.wrapper}>
        <h3>Follow Us</h3>
        <p>Subscribe to our newsletter to get the latest updates and offers.</p>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            required
            disabled={status === 'loading'}
          />
          <button
            type="submit"
            disabled={status === 'loading' || !email}
          >
            {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
          </button>
        </form>
        {message && (
          <p className={`${styles.message} ${status === 'success' ? styles.success : styles.error}`}>
            {message}
          </p>
        )}
        <p className={styles.note}>We respect your privacy. Unsubscribe at any time.</p>
      </div>
    </div></InViewAnim>
  );
}