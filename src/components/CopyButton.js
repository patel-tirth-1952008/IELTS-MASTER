"use client";

import { Copy } from "@/components/icons";
import { useToast } from "@/components/Toast";

export default function CopyButton({ text, label = "Copy" }) {
  const { showToast } = useToast();
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      showToast("Copied.", "success");
    } catch {
      showToast("Your browser blocked copying. Select the text and copy it yourself.", "error");
    }
  };
  return (
    <button type="button" onClick={copy} className="chip"><Copy size={14} aria-hidden="true" /> {label}</button>
  );
}
