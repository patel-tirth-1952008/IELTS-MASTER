'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BookOpen, PenTool, Headphones, Mic, Sparkles, CheckCheck, Clock, Trophy } from 'lucide-react'

const navItems = [
  { name: 'Reading', href: '/reading', icon: BookOpen },
  { name: 'Writing', href: '/writing', icon: PenTool },
  { name: 'Listening', href: '/listening', icon: Headphones },
  { name: 'Speaking', href: '/speaking', icon: Mic },
  { name: 'Vocabulary', href: '/vocab', icon: Sparkles },
  { name: 'Grammar', href: '/grammar', icon: CheckCheck },
  { name: 'Mock Test', href: '/mock-test', icon: Clock },
  { name: 'Leaderboard', href: '/leaderboard', icon: Trophy },
]

export default function PracticeSidebar({ active = '' }) {
  const pathname = usePathname()

  return (
    <aside className="w-full shrink-0 lg:w-60">
      <div className="rounded-2xl border border-[#EBE3D5] bg-white p-4 shadow-sm lg:sticky lg:top-24">
        <p className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
          Practice Modules
        </p>
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const isCurrent = active.toLowerCase() === item.name.toLowerCase() || pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all ${
                  isCurrent
                    ? 'bg-[#FDF0D5] text-amber-950 font-bold border border-amber-200/80 shadow-xs'
                    : 'text-slate-600 hover:bg-[#FAF6EE] hover:text-slate-900'
                }`}
              >
                <Icon size={17} className={isCurrent ? 'text-amber-700' : 'text-slate-400'} />
                <span>{item.name}</span>
              </Link>
            )
          })}
        </nav>
      </div>
    </aside>
  )
}
