import Link from "next/link";

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100svh",
        display: "grid",
        placeItems: "center",
        padding: 24,
        background: "#000",
        color: "#fff0f7",
        textAlign: "center",
      }}
    >
      <div>
        <p
          style={{
            fontSize: "0.75rem",
            letterSpacing: "0.28em",
            opacity: 0.6,
            marginBottom: 16,
          }}
        >
          NERV SYSTEM MESSAGE
        </p>

        <h1
          style={{
            fontSize: "clamp(4rem, 14vw, 10rem)",
            lineHeight: 1,
            margin: 0,
          }}
        >
          404
        </h1>

        <p
          style={{
            marginTop: 24,
            fontSize: "1rem",
            letterSpacing: "0.08em",
          }}
        >
          REQUESTED SECTOR NOT FOUND
        </p>

        <Link
          href="/dashboard"
          style={{
            display: "inline-block",
            marginTop: 32,
            padding: "12px 18px",
            border: "1px solid rgba(255,240,247,0.7)",
            letterSpacing: "0.16em",
            fontSize: "0.75rem",
          }}
        >
          RETURN TO COMMAND CENTER
        </Link>
      </div>
    </main>
  );
}