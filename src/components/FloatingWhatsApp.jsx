import React from 'react';
import { MessageCircle } from 'lucide-react';
import { waLink } from '../data/kostData';
import { useScrolled } from '../hooks/useMotion';

export function FloatingWhatsApp({ t }) {
  const isScrolled = useScrolled(220);

  return (
    <a
      className={`floating-wa${isScrolled ? ' is-visible' : ''}`}
      href={waLink(t.defaultWaMessage)}
      target="_blank"
      rel="noreferrer"
      aria-label={t.floatingWa.ariaLabel}
    >
      <MessageCircle size={17} aria-hidden="true" />
      <span>{t.floatingWa.label}</span>
    </a>
  );
}
