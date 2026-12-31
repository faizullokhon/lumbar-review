export function Logo({ size = 28 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden><rect width="32" height="32" rx="8" fill="var(--accent)" />
    <g fill="var(--on-accent)"><path d="M9.5 6h11q1.5 0 1.5 1.5v2q0 1.5-1.5 1.5h-11Q8 11 8 9.500v-2Q8 6 9.500 6z" /><path d="M11.500 13.500h11q1.500 0 1.500 1.500v2q0 1.500-1.500 1.500h-11q-1.500 0-1.500-1.500v-2q0-1.500 1.500-1.500z" /><path d="M9.500 21h11q1.500 0 1.500 1.500v2q0 1.500-1.500 1.500h-11Q8 26 8 24.500v-2Q8 21 9.500 21z" /></g></svg>;
}
