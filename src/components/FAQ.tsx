'use client';

import { useState } from 'react';
import { Plus, Minus } from '@phosphor-icons/react';
import ScrollReveal from './ScrollReveal';
import { inter } from '@/lib/fonts';
import { homeFaqs } from '@/lib/home-faq';

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-white/10 last:border-0">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-start justify-between gap-4 py-6 text-left transition-colors duration-200 hover:text-white"
        aria-expanded={open}
      >
        <span className="text-white/85" style={{ fontFamily: 'Inter, "Inter Fallback"', fontStyle: 'normal', fontWeight: 400, fontSize: '16px', lineHeight: '26px' }}>{q}</span>
        <span className="mt-0.5 shrink-0 text-[#ffd426]">
          {open ? <Minus size={18} weight="bold" /> : <Plus size={18} weight="bold" />}
        </span>
      </button>
      {/* Réponse toujours présente dans le HTML (repliée par la hauteur) pour que le texte
          balisé en FAQPage soit lisible par les robots dès le rendu initial. */}
      <div
        style={{
          display: 'grid',
          gridTemplateRows: open ? '1fr' : '0fr',
          opacity: open ? 1 : 0,
          transition: 'grid-template-rows 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        aria-hidden={!open}
      >
        <div style={{ overflow: 'hidden', minHeight: 0 }}>
          <p className="pb-6 text-white/60" style={{ fontFamily: 'Inter, "Inter Fallback"', fontStyle: 'normal', fontWeight: 400, fontSize: '16px', lineHeight: '26px' }}>{a}</p>
        </div>
      </div>
    </div>
  );
}

interface FAQProps {
  items?: { q: string; a: string }[];
  label?: string;
  heading?: string;
}

export default function FAQ({
  items = homeFaqs,
  label = 'Questions fréquentes',
  heading = 'Avant de faire le premier pas.',
}: FAQProps) {
  return (
    <section id="faq" className="relative bg-transparent" style={{ scrollMarginTop: '80px' }}>
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-[2fr_3fr]">
          <ScrollReveal>
            <p className="mb-3" style={{ fontFamily: 'Satoshi, "Satoshi Fallback", "League Spartan", "League Spartan Fallback", ui-sans-serif, system-ui, -apple-system, sans-serif', fontStyle: 'normal', fontWeight: 700, fontSize: '22px', lineHeight: '28px', color: 'rgb(255, 212, 38)', textTransform: 'uppercase', textShadow: '0 0 12px rgba(255,212,38,0.7), 0 0 28px rgba(255,212,38,0.4), 0 0 56px rgba(255,212,38,0.2)' }}>
              {label}
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
              {heading}
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <div>
              {items.map((faq, i) => (
                <FAQItem key={i} q={faq.q} a={faq.a} />
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
