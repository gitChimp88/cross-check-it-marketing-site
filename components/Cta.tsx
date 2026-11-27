// A button that becomes a normal link once its URL is set, and a disabled
// "Coming soon" button until then.
export function Cta({
  href,
  className,
  children,
}: {
  href?: string;
  className: string;
  children: React.ReactNode;
}) {
  if (href) {
    return (
      <a className={className} href={href}>
        {children}
      </a>
    );
  }
  return (
    <span className={`${className} soon`} aria-disabled="true" role="link">
      {children}
      <small className="soon-tag">Coming soon</small>
    </span>
  );
}
