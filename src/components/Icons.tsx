import React from 'react';

interface IconProps {
  className?: string;
}

export const CvIcon = ({ className }: IconProps) => (
  <svg
    className={className}
    viewBox="0 0 16 16"
    width="15"
    height="15"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M3 1.5h6.5L13 5v9.5H3V1.5Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="miter"
    />
    <path d="M9.25 1.5V5.25H13" stroke="currentColor" strokeWidth="1.4" />
    <path
      d="M5.25 7.75h5.5M5.25 10.25h5.5M5.25 12.5h3.5"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="square"
    />
  </svg>
);

export const MailIcon = ({ className }: IconProps) => (
  <svg
    className={className}
    viewBox="0 0 16 16"
    width="15"
    height="15"
    fill="none"
    aria-hidden="true"
  >
    <rect
      x="1.75"
      y="3.25"
      width="12.5"
      height="9.5"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path
      d="M2.25 4L8 8.5L13.75 4"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="miter"
    />
  </svg>
);

export const LinkedInIcon = ({ className }: IconProps) => (
  <svg
    className={className}
    viewBox="0 0 16 16"
    width="15"
    height="15"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M2 1.75C2 1.336 2.336 1 2.75 1h10.5c.414 0 .75.336.75.75v12.5c0 .414-.336.75-.75.75H2.75A.75.75 0 0 1 2 14.25V1.75Zm2.35 4.5V12.5h1.95V6.25H4.35Zm.975-3.05a1.13 1.13 0 1 0 0 2.26 1.13 1.13 0 0 0 0-2.26ZM7.55 6.25V12.5H9.5V9.32c0-.84.16-1.65 1.18-1.65 1.01 0 1.02.95 1.02 1.7v3.13h1.95V8.98c0-1.74-.37-3.08-2.4-3.08-.97 0-1.62.53-1.89 1.04h-.03V6.25H7.55Z" />
  </svg>
);

export const GitHubIcon = ({ className }: IconProps) => (
  <svg
    className={className}
    viewBox="0 0 16 16"
    width="15"
    height="15"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M8 1.2a6.8 6.8 0 0 0-2.15 13.25c.34.06.46-.15.46-.33v-1.28c-1.89.41-2.29-.8-2.29-.8-.31-.78-.75-.99-.75-.99-.62-.42.05-.41.05-.41.68.05 1.04.7 1.04.7.61 1.04 1.59.74 1.98.57.06-.44.24-.74.43-.91-1.51-.17-3.1-.75-3.1-3.36 0-.74.27-1.35.7-1.83-.07-.17-.3-.86.07-1.8 0 0 .57-.18 1.87.7a6.5 6.5 0 0 1 3.4 0c1.3-.88 1.87-.7 1.87-.7.37.94.14 1.63.07 1.8.44.48.7 1.09.7 1.83 0 2.62-1.59 3.19-3.11 3.35.25.21.46.63.46 1.27v1.89c0 .18.12.4.47.33A6.8 6.8 0 0 0 8 1.2Z" />
  </svg>
);

export const BoltIcon = ({ className }: IconProps) => (
  <svg
    className={className}
    viewBox="0 0 12 12"
    width="11"
    height="11"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M6.8 1L2.2 6.6h3.1L4.6 11l5.2-5.8H6.6L6.8 1Z" />
  </svg>
);
