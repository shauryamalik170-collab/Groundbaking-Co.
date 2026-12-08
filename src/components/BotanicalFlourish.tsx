import React from 'react';

export const BotanicalSprig: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 24 36"
    fill="none"
    aria-hidden="true"
    className={`gbc-flourish w-3.5 h-5 shrink-0 ${className}`}
  >
    <path
      d="M12 33C12 24 12 14 12 4"
      stroke="#2E5A36"
      strokeWidth="1.25"
      strokeLinecap="round"
    />
    <path
      d="M12 23C8 21 5 18 5 14C8.5 14 11 16.5 12 20"
      fill="#2E5A36"
      fillOpacity="0.85"
    />
    <path
      d="M12 16C16 14 19 11 19 7C15.5 7 13 9.5 12 13"
      fill="#D9381E"
      fillOpacity="0.85"
    />
    <circle cx="12" cy="4" r="1.8" fill="#D9381E" />
  </svg>
);

export const GbcMonogram: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <circle
      cx="60"
      cy="60"
      r="54"
      stroke="#F7F3EB"
      strokeOpacity="0.28"
      strokeWidth="1.2"
      strokeDasharray="3 4"
    />
    <path
      d="M78 36C69 27 52 27 41 37C30 47 29 67 40 79C50 90 68 91 79 81C86 74 88 63 82 57H62"
      stroke="#F7F3EB"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="62" cy="57" r="3.2" fill="#D9381E" />
  </svg>
);
