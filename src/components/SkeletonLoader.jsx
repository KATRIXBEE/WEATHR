import React from 'react';

const variants = {
  hero: 'h-64 w-full',
  card: 'h-40 w-full',
  'strip-item': 'h-32 w-28 flex-shrink-0',
  'text-line': 'h-5 w-3/4',
  'text-short': 'h-5 w-1/3',
  circle: 'h-12 w-12 !rounded-full',
};

export default function SkeletonLoader({ variant = 'card', className = '', count = 1 }) {
  return Array.from({ length: count }).map((_, i) => (
    <div
      key={i}
      className={`skeleton-block ${variants[variant] || variants.card} ${className}`}
      aria-hidden="true"
    />
  ));
}
