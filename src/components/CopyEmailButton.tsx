"use client";

import React, { useState } from "react";

interface CopyEmailButtonProps {
  email: string;
}

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={`mailto:${email}`}
        className="text-lg sm:text-2xl font-semibold tracking-tight text-[#141413] underline decoration-[#D9381E] decoration-2 underline-offset-4 hover:text-[#D9381E] transition-colors"
      >
        {email}
      </a>
      <button
        type="button"
        onClick={handleCopy}
        className="min-h-9 rounded-sm border border-[#141413]/30 px-3 py-1 font-mono text-xs uppercase tracking-[0.14em] text-[#141413] hover:bg-[#141413] hover:text-[#F4F1EA] transition-colors cursor-pointer"
      >
        {copied ? "Copied ✓" : "Copy"}
      </button>
    </div>
  );
}
