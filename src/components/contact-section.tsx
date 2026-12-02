"use client";

import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope, FaTelegram } from "react-icons/fa";

export function ContactSectionComponent() {
  return (
    <section
      id="contact"
      className="relative flex min-h-[80vh] items-center py-20"
    >
      <div className="mx-auto w-full max-w-7xl px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="hud-panel relative overflow-hidden p-8 md:p-12"
        >
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[var(--cyan)]/10 blur-3xl" />
          <p className="section-label mb-4">Comms Channel</p>
          <h2 className="font-display text-4xl font-bold md:text-6xl">
            Let&apos;s <span className="text-gradient-cyber">Build</span>
          </h2>
          <p className="mt-5 max-w-xl text-lg text-[var(--fog)]">
            Shipping a Web3 game, Telegram mini-app, or Flutter product? Drop a
            note — I&apos;ll reply fast with scope, stack, and next steps.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="https://github.com/AakashAK01"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/80 transition hover:text-[var(--cyan)]"
            >
              <FaGithub size={24} />
            </a>
            <a
              href="https://www.linkedin.com/in/aakashsaravanannkl/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/80 transition hover:text-[var(--cyan)]"
            >
              <FaLinkedin size={24} />
            </a>
            <a
              href="https://www.instagram.com/your_friendlyhood_aakash/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/80 transition hover:text-[var(--cyan)]"
            >
              <FaInstagram size={24} />
            </a>
            <a
              href="https://t.me/tokenxgames"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/80 transition hover:text-[var(--cyan)]"
            >
              <FaTelegram size={24} />
            </a>
            <a
              href="mailto:aakashnkl@gmail.com"
              className="text-white/80 transition hover:text-[var(--cyan)]"
            >
              <FaEnvelope size={24} />
            </a>
          </div>

          <motion.button
            className="btn-cyber mt-10"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              window.location.href = "mailto:aakashnkl@gmail.com";
            }}
          >
            Write Me Directly
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

export default ContactSectionComponent;
