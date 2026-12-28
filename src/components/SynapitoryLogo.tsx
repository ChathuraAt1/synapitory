interface SynapitoryLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export function SynapitoryLogo({ className = '' }: SynapitoryLogoProps) {
  return (
    <span className={`inline-flex items-center whitespace-nowrap shrink-0 select-none ${className}`}>
      <img
        src="/logo.svg"
        alt="Synapitory"
        className="h-16 w-auto object-contain sm:h-[72px]"
      />
    </span>
  );
}
