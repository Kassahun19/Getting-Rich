import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig';

interface CtaLinkProps {
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
  hrefOverride?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export const CtaLink: React.FC<CtaLinkProps> = ({
  className = 'cta',
  children,
  ariaLabel,
  hrefOverride,
  onClick,
}) => {
  const targetHref = hrefOverride ?? SITE_CONFIG.paymentUrl;
  const isExternal =
    SITE_CONFIG.paymentOpensNewTab && /^https?:\/\//i.test(targetHref);

  const handlePointerDown = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const span = document.createElement('span');
    const size = Math.max(rect.width, rect.height) * 1.6;
    span.className = 'rip';
    span.style.width = `${size}px`;
    span.style.height = `${size}px`;
    span.style.left = `${e.clientX - rect.left - size / 2}px`;
    span.style.top = `${e.clientY - rect.top - size / 2}px`;
    el.appendChild(span);
    window.setTimeout(() => span.remove(), 700);
  };

  return (
    <a
      className={className}
      href={targetHref}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      aria-label={ariaLabel}
      onPointerDown={handlePointerDown}
      onClick={onClick}
    >
      {children}
    </a>
  );
};
