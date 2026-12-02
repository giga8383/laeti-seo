'use client';

import { useRef } from 'react';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
  strength?: number;
  as?: 'button' | 'a';
  href?: string;
  target?: string;
  rel?: string;
}

export default function MagneticButton({
  children,
  className = '',
  style,
  onClick,
  strength = 0.3,
  as = 'button',
  href,
  target,
  rel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement & HTMLAnchorElement>(null);

  // Déplacement direct de l'élément (propriété CSS `translate`) avec une transition douce :
  // même effet qu'avant sans charger de bibliothèque d'animation.
  const move = (x: number, y: number) => {
    if (ref.current) ref.current.style.translate = `${x}px ${y}px`;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    move(
      (e.clientX - (rect.left + rect.width / 2)) * strength,
      (e.clientY - (rect.top + rect.height / 2)) * strength,
    );
  };

  const handleMouseLeave = () => move(0, 0);

  const Tag = as === 'a' ? 'a' : 'button';

  return (
    <Tag
      ref={ref}
      href={as === 'a' ? href : undefined}
      target={as === 'a' ? target : undefined}
      rel={as === 'a' ? rel : undefined}
      style={{ transition: 'translate 0.25s cubic-bezier(0.22, 1, 0.36, 1)', ...style }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`${className} active:scale-[0.97]`}
    >
      {children}
    </Tag>
  );
}
