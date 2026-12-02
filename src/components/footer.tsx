"use client";

import { FaEnvelope, FaGithub, FaLinkedin, FaTelegram } from "react-icons/fa";

export function FooterComponent() {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--void-elevated)] py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 md:flex-row md:px-10 lg:px-16">
        <p className="font-display text-xs uppercase tracking-wider text-[var(--fog)]">
          © {new Date().getFullYear()} Aakash S — Web3 · Flutter · Games
        </p>
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/AakashAK01"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--fog)] transition hover:text-[var(--cyan)]"
          >
            <FaGithub size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/aakashsaravanannkl/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--fog)] transition hover:text-[var(--cyan)]"
          >
            <FaLinkedin size={20} />
          </a>
          <a
            href="https://t.me/tokenxgames"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--fog)] transition hover:text-[var(--cyan)]"
          >
            <FaTelegram size={20} />
          </a>
          <a
            href="mailto:aakashnkl@gmail.com"
            className="text-[var(--fog)] transition hover:text-[var(--cyan)]"
          >
            <FaEnvelope size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default FooterComponent;
