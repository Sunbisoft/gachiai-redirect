"use client";

import { useEffect, useState } from "react";

// Swap the old apex (gachiai.site) for the new one (namo.site), keeping the
// site-id subdomain intact. Path, query string and hash are preserved so deep
// links keep working on the new domain.
function buildTargetUrl() {
  const { protocol, host, pathname, search, hash } = window.location;
  const newHost = host.replace(/gachiai\.site$/i, "namo.site");
  return {
    newHost,
    url: `${protocol}//${newHost}${pathname}${search}${hash}`,
  };
}

export default function RedirectNotice() {
  const [target, setTarget] = useState(null);

  useEffect(() => {
    setTarget(buildTargetUrl());
  }, []);

  return (
    <main
      style={{
        maxWidth: 440,
        width: "calc(100% - 48px)",
        padding: "40px 32px",
        borderRadius: 16,
        background: "#1e293b",
        boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
        textAlign: "center",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logo.png"
        alt="Logo"
        width={64}
        height={64}
        style={{ display: "block", margin: "0 auto 20px" }}
      />
      <h1 style={{ fontSize: 22, fontWeight: 600, margin: "0 0 12px" }}>
        This page has moved
      </h1>
      <p style={{ margin: "0 0 8px", lineHeight: 1.5, color: "#cbd5e1" }}>
        We&apos;ve moved to a new address:
      </p>
      <p
        style={{
          margin: "0 0 28px",
          fontSize: 16,
          fontWeight: 600,
          wordBreak: "break-all",
          color: "#38bdf8",
        }}
      >
        {target ? target.newHost : " "}
      </p>
      <a
        href={target ? target.url : undefined}
        aria-disabled={!target}
        style={{
          display: "inline-block",
          width: "100%",
          boxSizing: "border-box",
          padding: "14px 20px",
          borderRadius: 10,
          background: target ? "#38bdf8" : "#334155",
          color: target ? "#0f172a" : "#64748b",
          fontWeight: 700,
          fontSize: 16,
          textDecoration: "none",
          cursor: target ? "pointer" : "default",
          pointerEvents: target ? "auto" : "none",
        }}
      >
        Continue
      </a>
    </main>
  );
}
