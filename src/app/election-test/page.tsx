"use client";

// Dev-harness for the election home page box + section. Rendered inside a
// shadow root, as Webflow mounts code islands. Not shipped to Webflow.
// Visit /election-test
import React, { useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import ElectionCtaCard from "../../components/HomePage/ElectionCtaCard";
import ElectionSection from "../../components/HomePage/ElectionSection";

function ShadowMount({ children }: { children: React.ReactNode }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!host.current || host.current.shadowRoot) return;
    const shadow = host.current.attachShadow({ mode: "open" });
    const mount = document.createElement("div");
    shadow.appendChild(mount);
    createRoot(mount).render(<>{children}</>);
  }, [children]);
  return <div ref={host} />;
}

const bar = { padding: 12, background: "#14302f", color: "#fff", fontFamily: "Rubik, sans-serif" } as const;

export default function ElectionTest() {
  return (
    <div style={{ background: "#fdf7ea" }}>
      <div style={bar}>Election CTA Card (box) inside a shadow root</div>
      <ShadowMount><ElectionCtaCard /></ShadowMount>
      <div style={bar}>Election Section inside a shadow root</div>
      <ShadowMount><ElectionSection /></ShadowMount>
    </div>
  );
}
