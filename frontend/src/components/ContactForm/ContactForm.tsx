"use client"

import React, { useState, useCallback } from "react";
import styles from "./ContactForm.module.scss";
import InViewAnim from "../../utils/InViewAnim/InViewAnim";
import type { Language } from "@/site/language";
import {
  GoogleReCaptchaProvider,
  GoogleReCaptcha,
} from "react-google-recaptcha-v3";

interface ContactFormContent {
  title?: string;
  intro?: string;
  formAction?: string;
  ctaLabel?: string;
  successMessage?: string;
  errorMessage?: string;
  namePlaceholder?: string;
  emailPlaceholder?: string;
  phonePlaceholder?: string;
  messagePlaceholder?: string;
}

interface ContactFormProps {
  content?: ContactFormContent;
  block_title?: string;
  language?: Language;
}

export default function ContactForm({ content, language = "en" }: ContactFormProps) {
  const es = language === "es";
  const [recaptchaValid, setRecaptchaValid] = useState(false);
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const formAction = content?.formAction?.trim() || "https://formspree.io/f/xnqlwbzy";

  const handleRecaptchaVerify = useCallback((token: string) => {
    if (token) {
      setRecaptchaValid(true);
      setRecaptchaToken(token);
    } else {
      setRecaptchaValid(false);
      setRecaptchaToken(null);
    }
  }, []);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!recaptchaValid || !recaptchaToken) {
      setStatus("error");
      setStatusMessage(es ? "Verifica reCAPTCHA antes de enviar." : "Please verify reCAPTCHA before submitting.");
      return;
    }

    setStatus("loading");
    setStatusMessage("");

    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("phone", phone);
    formData.append("message", message);
    formData.append("g-recaptcha-response", recaptchaToken);

    try {
      const response = await fetch(formAction, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      setStatus("success");
      setStatusMessage(
        content?.successMessage || (es ? "Gracias por contactarnos. Te responderemos pronto." : "Thanks for reaching out. We will get back to you shortly.")
      );
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
      setRecaptchaValid(false);
      setRecaptchaToken(null);
    } catch (err) {
      setStatus("error");
      setStatusMessage(content?.errorMessage || (es ? "Algo salió mal. Inténtalo de nuevo." : "Something went wrong. Please try again."));
    }
  };

  return (
    <InViewAnim>
      <GoogleReCaptchaProvider
        reCaptchaKey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || ""}
      >
        <div className={styles.component}>
          <div className={styles.wrapper}>
            <div className={styles.inner}>
              <section className={styles.form_wrapper}>
                <h3 className={styles.title}>{content?.title || (es ? "Contáctanos" : "Contact Us")}</h3>
                {content?.intro && <p className={styles.intro}>{content.intro}</p>}
                <form
                  className={styles.form}
                  onSubmit={onSubmit}
                  method="POST"
                  action={formAction}
                  noValidate
                >
                  <div className={styles.info}>
                    <div className={styles.info_wrapper}>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        placeholder={content?.namePlaceholder || (es ? "Escribe tu nombre" : "Enter your name here")}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        autoComplete="name"
                        required
                      />
                      <label htmlFor="name">{es ? "Nombre" : "Name"}</label>
                    </div>
                    <div className={styles.info_wrapper}>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        placeholder={content?.emailPlaceholder || (es ? "Escribe tu correo electrónico" : "Enter your email here")}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="email"
                        required
                      />
                      <label htmlFor="email">{es ? "Correo electrónico" : "Email"}</label>
                    </div>
                    <div className={styles.info_wrapper}>
                      <input
                        type="tel"
                        name="phone"
                        id="phone"
                        placeholder={content?.phonePlaceholder || (es ? "Escribe tu teléfono" : "Enter phone number here")}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        autoComplete="tel"
                      />
                      <label htmlFor="phone">{es ? "Teléfono" : "Phone"}</label>
                    </div>
                  </div>
                  <div className={styles.project}>
                    <textarea
                      name="message"
                      id="message"
                      placeholder={content?.messagePlaceholder || (es ? "Escribe tu mensaje" : "Enter your message here")}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      onInput={(e) => {
                        const target = e.target as HTMLTextAreaElement;
                        target.style.height = "auto";
                        target.style.height = `${target.scrollHeight}px`;
                      }}
                      required
                    />
                    <label htmlFor="message">{es ? "Información sobre tus hijos" : "A little information about your children"}</label>
                  </div>
                  <div className={styles.recapcha}>
                    <GoogleReCaptcha onVerify={handleRecaptchaVerify} />
                    <button type="submit" disabled={status === "loading" || !recaptchaValid}>
                      {status === "loading"
                        ? (es ? "Enviando..." : "Sending...")
                        : content?.ctaLabel || (es ? "Contactar" : "Get in Touch")}
                    </button>
                  </div>
                  {status !== "idle" && statusMessage && (
                    <p
                      className={`${styles.status} ${status === "success" ? styles.success : styles.error}`}
                      aria-live="polite"
                    >
                      {statusMessage}
                    </p>
                  )}
                </form>
              </section>
            </div>
          </div>
        </div>
      </GoogleReCaptchaProvider>
    </InViewAnim>
  );
}