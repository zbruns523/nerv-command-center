import Link from "next/link";

export default function Footer() {
  return (
    <footer
      style={{
        marginTop: "80px",
        padding: "32px 0",
        borderTop: "1px solid rgba(255,255,255,.08)",
        display: "flex",
        justifyContent: "center",
        gap: "24px",
        fontSize: ".8rem",
        opacity: .65,
      }}
    >
      <Link href="/privacy">Privacy</Link>
      <Link href="/security">Security</Link>
      <span>© 2026 Zachary Bruns</span>
    </footer>
  );
}