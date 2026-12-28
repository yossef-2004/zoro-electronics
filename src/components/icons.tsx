import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

export function FacebookIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.4c0-.9.4-1.7 1.8-1.7h1.6V3.9c-.3 0-1.3-.2-2.5-.2-2.6 0-4.3 1.6-4.3 4.4v2.4H7.3v3.3h2.8V22h3.4z" />
    </svg>
  );
}

export function TikTokIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M16.6 3c.3 2.3 1.6 3.7 3.9 3.9v3c-1.4.1-2.6-.3-3.9-1.1v5.6c0 7.1-7.700 9.300-10.800 4.200-2-3.400-.8-8.800 5.500-9v3.200c-.5.100-1 .2-1.500.5-1.400.8-1.500 2.700-.5 3.700 1.800 1.800 5 .5 4.900-2.300V3h2.400z" />
    </svg>
  );
}

export function WhatsAppIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 2a9.900 9.900 0 0 0-8.500 14.900L2 22l5.300-1.400A9.900 9.900 0 1 0 12 2zm0 18a8 8 0 0 1-4.100-1.100l-.3-.2-3.100.8.8-3-.2-.3A8 8 0 1 1 12 20zm4.400-6c-.2-.1-1.400-.7-1.600-.8-.2-.1-.4-.1-.5.100l-.7.900c-.1.200-.3.200-.5.100a6.500 6.500 0 0 1-3.200-2.800c-.2-.4.200-.4.700-1.300.1-.2 0-.3 0-.4l-.7-1.600c-.2-.4-.3-.4-.5-.4h-.4c-.2 0-.4.100-.6.300-.2.200-.8.800-.8 1.900s.8 2.200.9 2.300c.1.200 1.600 2.500 3.900 3.500 1.400.6 2 .7 2.700.6.400-.1 1.400-.6 1.600-1.100.2-.5.2-1 .1-1.100-.1-.1-.2-.1-.4-.2z" />
    </svg>
  );
}

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-grid place-items-center rounded-xl bg-gradient-to-br from-[#1d6bff] to-[#0a2a8a] text-white shadow-md shadow-blue-600/30 ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" className="h-[60%] w-[60%]" fill="none" stroke="currentColor" strokeWidth="2.600" strokeLinecap="round">
        <path d="M12 3v8" />
        <path d="M7 6.500a8 8 0 1 0 10 0" />
      </svg>
    </span>
  );
}
