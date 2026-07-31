import Link from "next/link";

export const metadata = {
  title: "Security",
  description:
    "Security posture and vulnerability disclosure information for Zachary Bruns' portfolio.",
};

export default function SecurityPage() {
  return (
    <main
      style={{
        width: "min(900px, 92vw)",
        margin: "0 auto",
        padding: "80px 0",
        lineHeight: 1.7,
      }}
    >
      <p style={{ marginBottom: 24 }}>
        <Link href="/dashboard">← Back to portfolio</Link>
      </p>

      <h1>Security</h1>

      <p>
        This website is a public portfolio operated by Zachary Bruns. It does
        not provide user accounts, authentication, payment processing, or
        intentional collection of personal information through forms.
      </p>

      <h2>Security Controls</h2>

      <p>
        The site is designed with a limited attack surface and uses controls
        including HTTPS, security response headers, Content Security Policy,
        dependency management, secure defaults, and least functionality.
      </p>

      <h2>Reporting a Vulnerability</h2>

      <p>
        Security issues may be reported privately by email. Please include a
        description of the issue, reproduction steps, potential impact, and any
        suggested remediation.
      </p>

      <p>
        Contact:{" "}
        <a href="">
          
        </a>
      </p>

      <p>
        Please avoid publicly disclosing a suspected vulnerability before a
        reasonable opportunity has been provided to investigate and remediate
        it.
      </p>

      <h2>Scope</h2>

      <p>In scope:</p>

      <ul>
        <li>The public portfolio website</li>
        <li>Static assets served by the website</li>
        <li>Source code maintained in the associated repository</li>
      </ul>

      <p>Out of scope:</p>

      <ul>
        <li>Third-party hosting infrastructure</li>
        <li>Third-party websites linked from this portfolio</li>
        <li>Visitor devices, browsers, or extensions</li>
      </ul>

      <p style={{ marginTop: 56, opacity: 0.65 }}>
        Last updated: July 31, 2026
      </p>
    </main>
  );
}