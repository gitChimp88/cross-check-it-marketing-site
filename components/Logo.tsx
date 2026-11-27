// Animated pixel mascot, served from public/mascot.svg
export function Logo({ className }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={className} src="/mascot.svg" alt="" width={27} height={44} />;
}
