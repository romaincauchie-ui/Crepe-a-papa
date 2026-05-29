import React from 'react';

export default function SectionHeading({ eyebrow, title, description, light = false, center = true }) {
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''} mb-12`}>
      {eyebrow && (
        <span className={`inline-block text-sm font-medium tracking-widest uppercase mb-3 ${
          light ? 'text-primary-foreground/60' : 'text-primary'
        }`}>
          {eyebrow}
        </span>
      )}
      <h2 className={`font-heading text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight ${
        light ? 'text-primary-foreground' : 'text-foreground'
      }`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-lg leading-relaxed ${
          light ? 'text-primary-foreground/70' : 'text-muted-foreground'
        }`}>
          {description}
        </p>
      )}
    </div>
  );
}