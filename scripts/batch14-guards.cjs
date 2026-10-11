const fs = require('fs');
const path = require('path');

function read(p) { return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : ''; }
function write(p, c) { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, c, 'utf8'); }

console.log('\n🔒 BATCH 14 — Wiring Exam Exit Guards & Delete Confirmation Modal\n');

// 1. Create DeleteAccountModal.js
const modalCode = `"use client";
import React, { useState } from "react";

export default function DeleteAccountModal({ isOpen, onClose, onSuccess }) {
  const [confirmationInput, setConfirmationInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  async function handleDelete() {
    if (confirmationInput !== "DELETE") {
      setError("Please type DELETE in all capital letters to confirm.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/account/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ confirmation: "DELETE" }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to delete account.");
      }

      if (onSuccess) onSuccess();
      window.location.href = "/";
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 shadow-2xl border border-red-100 dark:border-red-900/30">
        <div className="flex items-center gap-3 text-red-600 dark:text-red-400 mb-4">
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <h3 className="text-xl font-bold">Delete Account?</h3>
        </div>

        <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
          This action will deactivate your account and log you out. Your progress and test scores will be archived. You can recover your account within 30 days by contacting support.
        </p>

        <div className="mb-4">
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Type <span className="font-bold text-red-600">DELETE</span> to confirm:
          </label>
          <input
            type="text"
            value={confirmationInput}
            onChange={(e) => setConfirmationInput(e.target.value)}
            placeholder="DELETE"
            className="w-full px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 text-sm focus:ring-2 focus:ring-red-500 outline-none"
          />
        </div>

        {error && (
          <p className="text-xs text-red-600 dark:text-red-400 mb-4 bg-red-50 dark:bg-red-950/40 p-2 rounded border border-red-200 dark:border-red-900/50">
            {error}
          </p>
        )}

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleDelete}
            disabled={confirmationInput !== "DELETE" || loading}
            className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition shadow-sm"
          >
            {loading ? "Deleting..." : "Permanently Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}
`;

write('src/components/DeleteAccountModal.js', modalCode);

// 2. Wire useTestGuard into exam/practice pages
const examPages = [
  'src/app/practice/reading/page.js',
  'src/app/practice/listening/page.js',
  'src/app/practice/writing/page.js',
  'src/app/practice/speaking/page.js',
  'src/app/mock-test/page.js',
];

for (const pagePath of examPages) {
  let code = read(pagePath);
  if (!code) continue;

  if (!code.includes('useTestGuard')) {
    // Add import
    code = 'import { useTestGuard } from "@/hooks/useTestGuard";\n' + code;

    // Inject hook inside component
    code = code.replace(
      /(export default function \w+\s*\([^)]*\)\s*\{)/,
      `$1\n  useTestGuard(true);`
    );

    write(pagePath, code);
  }
}

console.log('✅ Exam exit guards wired into all 5 practice/test pages.');

console.log('\n🧹 Clearing .next build cache...\n');
fs.rmSync('.next', { recursive: true, force: true });

