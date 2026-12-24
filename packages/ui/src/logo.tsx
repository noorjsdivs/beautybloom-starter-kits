export function Logo({ caption }: { caption: string }) {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="10 7 42 52" className="h-8 w-7" aria-hidden="true">
        <path
          className="fill-ink"
          d="M12 14C11 9.5 15 7.5 19 8.5C27 9 37 10.5 44 15.5C48.5 18.5 49 24 45.5 26.5C42 29 38 27 34 24.5C28 21 21 20.5 16 20C13 19.6 12.4 17 12 14Z"
        />
        <path
          className="fill-ink"
          d="M14 33C13 28.5 17 27 22 27.5C33 28.5 45 31 49 39C52 45 50 54 44 56.5C40 58 36.5 56 36.5 51.5C36.5 45 31 40 22 39C17 38.5 14.8 36.5 14 33Z"
        />
        <ellipse
          className="fill-accent"
          cx="17.5"
          cy="51"
          rx="6.5"
          ry="4.2"
          transform="rotate(-8 17.5 51)"
        />
      </svg>
      <span className="leading-tight">
        <span className="block font-heading text-lg font-bold">Beauty Bloom</span>
        <span className="block text-xs text-ink-3">{caption}</span>
      </span>
    </span>
  );
}
