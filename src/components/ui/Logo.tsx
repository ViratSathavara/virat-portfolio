import { site } from "@/lib/site";

/** VS mark traced from the approved brand sheet. The V is brand orange; the S takes the current text colour. */
export function Logo({ className = "h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 286.2 150.6" aria-hidden className={`w-auto shrink-0 ${className}`}>
      <path d="M0 0.1 H56.4 L97.8 64.3 L140.3 0 H192.9 L99.7 150.6 H94.4 Z" fill="#F97316" />
      <path d="M213.4 0.1 H286.2 L266.2 32.6 Q262.6 38.4 255.8 38.4 H185.6 L205.2 4.8 Q208 0.1 213.4 0.1 Z M177.2 53 H239 C268 53 285 75 285 101.1 C285 128.6 263.4 150.6 236.4 150.6 H117 L142.8 110 H234 C238.8 110 242.5 106.2 242.5 101.5 C242.5 96.7 238.8 92.9 234 92.9 H168.8 C163.2 92.9 159.6 89.2 159.6 84.6 Q159.6 82 161 79.7 Z" fill="currentColor" />
    </svg>
  );
}

/** Primary horizontal logo: mark, divider and the name on two lines. */
export function Lockup({ className = "h-8", text = "text-base" }: { className?: string; text?: string }) {
  return (
    <span className="flex items-center gap-3">
      <Logo className={className} />
      <span aria-hidden className="w-px self-stretch bg-current opacity-30" />
      <span className={`font-display font-bold leading-[0.98] tracking-tight ${text}`}>
        {site.name.split(" ").map((part) => <span key={part} className="block">{part} </span>)}
      </span>
    </span>
  );
}
