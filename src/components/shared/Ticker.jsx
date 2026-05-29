import React from 'react';

export default function Ticker({ items, bgColor = 'bg-primary', textColor = 'text-primary-foreground', separator = '✦', rotate = -1.5 }) {
  const repeated = [...items, ...items, ...items, ...items];
  return (
    <div
      className={`${bgColor} overflow-hidden`}
      style={{
        transform: `rotate(${rotate}deg)`,
        transformOrigin: 'center',
        filter: 'url(#roughen)',
        margin: '0 -9999px',
        paddingTop: '20px',
        paddingBottom: '20px',
        paddingLeft: '9999px',
        paddingRight: '9999px',
      }}
    >
      <div className="flex whitespace-nowrap animate-ticker">
        {repeated.map((item, i) => (
          <span key={i} className={`${textColor} font-display text-sm tracking-widest uppercase mx-5`}>
            {item} <span className="mx-3 opacity-50">{separator}</span>
          </span>
        ))}
      </div>
    </div>
  );
}