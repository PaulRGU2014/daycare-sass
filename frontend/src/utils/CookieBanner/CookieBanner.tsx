"use client";

import React, { useState, useEffect } from 'react';
import styles from './CookieBanner.module.scss';
import type { Language } from '@/site/language';

const CookieBanner = ({ language = "en" }: { language?: Language }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'accepted');
    setIsVisible(false);
  };

  const handleDeny = () => {
    localStorage.setItem('cookieConsent', 'denied');
    setIsVisible(false);
  };

  if (!isVisible) {
    return null;
  }

  return (
    <div className={styles.cookieBanner}>
      <p>{language === "es" ? "Usamos cookies para mejorar tu experiencia en nuestro sitio." : "We use cookies to improve your experience on our site. By using our site, you consent to cookies."}</p>
      <div className={styles.buttons}>
        <button onClick={handleAccept}>{language === "es" ? "Aceptar" : "Accept"}</button>
        <button onClick={handleDeny}>{language === "es" ? "Rechazar" : "Deny"}</button>
      </div>
    </div>
  );
};

export default CookieBanner;