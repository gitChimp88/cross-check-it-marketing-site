import Link from "next/link";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <span>© {new Date().getFullYear()} Cross Check It</span>
        <span style={{ display: "flex", gap: 20 }}>
          <Link href="/blog">Blog</Link>
          <Link href="/privacy">Privacy</Link>
        </span>
      </div>
    </footer>
  );
}
