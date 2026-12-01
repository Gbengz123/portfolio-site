"use client";

import { useState } from "react";

/**
 * Renders a project screenshot. If the file is not present yet, it falls back
 * to a typographic plate instead of a broken image, so the layout never breaks
 * while assets are being added.
 */
export function ProjectShot({
  src,
  alt,
  label,
  ratio = "16 / 10",
}: {
  src?: string;
  alt: string;
  label: string;
  ratio?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="shot shot--empty" style={{ aspectRatio: ratio }}>
        <span className="shot__label mono">{label}</span>
        <span className="shot__hint mono">screenshot pending</span>
      </div>
    );
  }

  return (
    <div className="shot" style={{ aspectRatio: ratio }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
      />
    </div>
  );
}