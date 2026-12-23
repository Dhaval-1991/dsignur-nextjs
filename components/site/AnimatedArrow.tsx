'use client';

import { useRef } from 'react';

type AnimatedArrowProps = {
  text: string;
  href?: string;
  variant?: 'link' | 'button' | 'ghost';
  className?: string;
  onClick?: () => void;
};

export function AnimatedArrow({
  text,
  href,
  variant = 'link',
  className = '',
  onClick,
}: AnimatedArrowProps) {
  const lineRef = useRef<SVGLineElement>(null);
  const headRef = useRef<SVGGElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  const handleEnter = () => {
    const line = lineRef.current;
    const head = headRef.current;
    const txt = textRef.current;
    if (!line || !head || !txt) return;

    line.animate(
      [
        { strokeDashoffset: '0' },
      ],
      { duration: 0, fill: 'forwards' },
    );

    const currentWidth = line.getBoundingClientRect().width;
    line.animate(
      [
        { strokeDasharray: `${currentWidth}`, strokeDashoffset: '0' },
        { strokeDasharray: `${currentWidth * 1.6}`, strokeDashoffset: '0' },
      ],
      { duration: 400, easing: 'cubic-bezier(0.76, 0, 0.24, 1)', fill: 'forwards' },
    );

    head.animate(
      [
        { transform: 'translateX(0)' },
        { transform: 'translateX(6px)' },
      ],
      { duration: 400, easing: 'cubic-bezier(0.76, 0, 0.24, 1)', fill: 'forwards' },
    );

    txt.animate(
      [{ transform: 'translateX(0)' }, { transform: 'translateX(3px)' }],
      { duration: 400, easing: 'cubic-bezier(0.76, 0, 0.24, 1)', fill: 'forwards' },
    );
  };

  const handleLeave = () => {
    const line = lineRef.current;
    const head = headRef.current;
    const txt = textRef.current;
    if (!line || !head || !txt) return;

    const currentWidth = line.getBoundingClientRect().width;
    line.animate(
      [
        { strokeDasharray: `${currentWidth * 1.6}`, strokeDashoffset: '0' },
        { strokeDasharray: `${currentWidth}`, strokeDashoffset: '0' },
      ],
      { duration: 400, easing: 'cubic-bezier(0.76, 0, 0.24, 1)', fill: 'forwards' },
    );

    head.animate(
      [
        { transform: 'translateX(6px)' },
        { transform: 'translateX(0)' },
      ],
      { duration: 400, easing: 'cubic-bezier(0.76, 0, 0.24, 1)', fill: 'forwards' },
    );

    txt.animate(
      [{ transform: 'translateX(3px)' }, { transform: 'translateX(0)' }],
      { duration: 400, easing: 'cubic-bezier(0.76, 0, 0.24, 1)', fill: 'forwards' },
    );
  };

  const baseClass = `group inline-flex items-center gap-2 transition-colors ${className}`;
  const variantClass =
    variant === 'button'
      ? 'rounded-full bg-ink px-6 py-3 text-background hover:opacity-90'
      : variant === 'ghost'
        ? 'rounded-full border border-ink px-6 py-3 hover:bg-ink hover:text-background'
        : 'border-b border-current pb-1 hover:opacity-70';

  const content = (
    <>
      <span ref={textRef} className="inline-block will-transform">
        {text}
      </span>
      <svg
        width="32"
        height="10"
        viewBox="0 0 32 10"
        fill="none"
        className="overflow-visible"
      >
        <line
          ref={lineRef}
          x1="0"
          y1="5"
          x2="26"
          y2="5"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <g ref={headRef}>
          <path
            d="M22 1 L28 5 L22 9"
            stroke="currentColor"
            strokeWidth="1"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className={`${baseClass} ${variantClass}`}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      onClick={onClick}
      className={`${baseClass} ${variantClass}`}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      {content}
    </button>
  );
}
