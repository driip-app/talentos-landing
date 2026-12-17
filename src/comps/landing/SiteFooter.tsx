import Link from "next/link";

/** Site-wide footer with the legal links. */
export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <span>© {new Date().getFullYear()} Driip Inc.</span>
      <div className="site-footer-links">
        <Link href="/privacy">Privacy Policy</Link>
        <Link href="/terms">Terms of Service</Link>
      </div>
    </footer>
  );
}
