import Image from "next/image";

export default function Logo({ className = "w-16 h-16" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      className={className}
    >
      <defs>
        <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#1b4ea8" />
          <stop offset="1" stopColor="#163a80" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="12" fill="#fff" opacity="0" />
      <path
        d="M32 6c7.7 0 14 3.8 14 8.5v9.8c0 9.5-6.1 18.4-14 21.8-7.9-3.4-14-12.3-14-21.8V14.5C18 9.8 24.3 6 32 6z"
        fill="url(#g)"
      />
      <path
        d="M28 30l4 4 8-10"
        fill="none"
        stroke="#fff"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
