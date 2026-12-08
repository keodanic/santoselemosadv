type Props = {
  variant?: "light" | "dark";
  className?: string;
};

/** Monograma SL em serifa Spectral dentro de moldura fina champagne. */
export function MonogramSL({ variant = "light", className = "" }: Props) {
  const color = variant === "dark" ? "text-ivory" : "text-navy";
  return (
    <span
      aria-hidden="true"
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-none border border-champagne/60 font-serif ${color} ${className}`}
    >
      <span className="text-[17px] leading-none font-medium">S</span>
      <span className="-ml-[3px] translate-y-[3px] text-[17px] leading-none font-normal italic text-champagne">
        L
      </span>
    </span>
  );
}
