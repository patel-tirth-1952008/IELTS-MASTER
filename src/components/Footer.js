'use client'

import Link from 'next/link'
import { GraduationCap, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-[#EBE3D5] bg-[#FAF6EE] text-slate-600">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          {/* Brand Col */}
          <div className="space-y-3 sm:col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500 font-black text-slate-950 shadow-sm">
                <GraduationCap size={20} strokeWidth={2.25} />
              </span>
              <span className="text-lg font-extrabold tracking-tight text-slate-900">
                IELTS <span className="text-amber-600">Master</span>
              </span>
            </Link>
            <p className="text-xs leading-relaxed text-slate-600">
              Free AI-Powered IELTS Preparation. Band scoring, model answers, and targeted practice for Reading, Writing, Listening, and Speaking.
            </p>
            <a
              href="mailto:support@ielts-master.com"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 hover:underline"
            >
              <Mail size={14} /> support@ielts-master.com
            </a>
          </div>

          {/* Practise Col */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-900">Practise</p>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link href="/practice" className="transition hover:text-amber-700">Practice Hub</Link>
              </li>
              <li>
                <Link href="/reading" className="transition hover:text-amber-700">Reading Practice</Link>
              </li>
              <li>
                <Link href="/writing" className="transition hover:text-amber-700">Writing Task 1 &amp; 2</Link>
              </li>
              <li>
                <Link href="/listening" className="transition hover:text-amber-700">Listening Tests</Link>
              </li>
              <li>
                <Link href="/speaking" className="transition hover:text-amber-700">Speaking Cue Cards</Link>
              </li>
              <li>
                <Link href="/mock-test" className="transition hover:text-amber-700">Full Mock Test</Link>
              </li>
            </ul>
          </div>

          {/* Improve Col */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-900">Improve</p>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link href="/vocab" className="transition hover:text-amber-700">Vocabulary Flashcards</Link>
              </li>
              <li>
                <Link href="/grammar" className="transition hover:text-amber-700">Grammar Lab</Link>
              </li>
              <li>
                <Link href="/guides" className="transition hover:text-amber-700">All IELTS Guides</Link>
              </li>
              <li>
                <Link href="/guides/band-score-chart" className="transition hover:text-amber-700">Band Score Chart</Link>
              </li>
              <li>
                <Link href="/guides/writing-task-2" className="transition hover:text-amber-700">Writing Band 9 Guide</Link>
              </li>
              <li>
                <Link href="/dashboard" className="transition hover:text-amber-700">Your Progress Dashboard</Link>
              </li>
            </ul>
          </div>

          {/* About / Legal Col */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-900">IELTS Master</p>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link href="/about" className="transition hover:text-amber-700">About Us</Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-amber-700">Contact</Link>
              </li>
              <li>
                <Link href="/privacy" className="transition hover:text-amber-700">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/terms" className="transition hover:text-amber-700">Terms of Service</Link>
              </li>
              <li>
                <Link href="/sitemap.xml" className="transition hover:text-amber-700">Sitemap</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#EBE3D5] pt-6 text-[11px] text-slate-500 sm:flex-row">
          <p>© 2026 IELTS Master. Built for self-study — all rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy" className="hover:text-amber-700">Privacy</Link>
            <Link href="/terms" className="hover:text-amber-700">Terms</Link>
            <Link href="/about" className="hover:text-amber-700">About</Link>
            <Link href="/contact" className="hover:text-amber-700">Contact</Link>
            <Link href="/sitemap.xml" className="hover:text-amber-700">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
