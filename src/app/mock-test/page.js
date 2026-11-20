'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Clock,
  Award,
  Headphones,
  BookOpen,
  PenTool,
  Mic,
  ChevronRight,
  Home,
  CheckCircle2,
  ArrowRight,
  Zap,
  BarChart2,
  ShieldCheck,
  AlertCircle
} from 'lucide-react'
import PracticeSidebar from '@/components/PracticeSidebar'
import AdBanner from '@/components/AdBanner'

const mockTests = [
  {
    id: 'mock-1',
    title: 'IELTS Full Mock Test 1 (Academic)',
    difficulty: 'Medium',
    type: 'Academic',
    description: 'Complete simulation matching authentic Cambridge examination standards with all 4 skills.',
    targetBand: '7.0 – 8.5',
    totalTime: '2 hrs 45 mins',
    sections: {
      listening: {
        name: 'Listening Test',
        parts: '4 Sections • 40 Questions',
        time: '30 mins + 10 mins transfer',
        topics: 'Campus conversation, guided tour, academic tutorial, lecture on renewable marine power.',
        href: '/listening',
        icon: Headphones,
        color: 'text-amber-600',
        bg: 'bg-amber-50',
      },
      reading: {
        name: 'Reading Test',
        parts: '3 Passages • 40 Questions',
        time: '60 minutes',
        topics: 'Passage 1: Agricultural robotics; Passage 2: Psychology of memory; Passage 3: Space debris management.',
        href: '/reading',
        icon: BookOpen,
        color: 'text-emerald-600',
        bg: 'bg-emerald-50',
      },
      writing: {
        name: 'Writing Test',
        parts: 'Task 1 (Report) & Task 2 (Essay)',
        time: '60 minutes',
        topics: 'Task 1: Bar chart & line graph of energy sources. Task 2: Opinion essay on AI in tertiary education.',
        href: '/writing',
        icon: PenTool,
        color: 'text-sky-600',
        bg: 'bg-sky-50',
      },
      speaking: {
        name: 'Speaking Interview',
        parts: 'Part 1, Part 2 (Cue Card) & Part 3',
        time: '11–14 minutes',
        topics: 'Part 1: Hometown & Leisure; Part 2: A challenging project completed; Part 3: Technological innovation.',
        href: '/speaking',
        icon: Mic,
        color: 'text-purple-600',
        bg: 'bg-purple-50',
      },
    },
  },
  {
    id: 'mock-2',
    title: 'IELTS Full Mock Test 2 (Academic)',
    difficulty: 'Hard',
    type: 'Academic',
    description: 'Advanced difficulty mock test designed for candidates targeting Band 8.0 and higher.',
    targetBand: '7.5 – 9.0',
    totalTime: '2 hrs 45 mins',
    sections: {
      listening: {
        name: 'Listening Test',
        parts: '4 Sections • 40 Questions',
        time: '30 mins + 10 mins transfer',
        topics: 'Housing agency inquiry, museum exhibition, scientific research methodology, biodiversity loss.',
        href: '/listening',
        icon: Headphones,
        color: 'text-amber-600',
        bg: 'bg-amber-50',
      },
      reading: {
        name: 'Reading Test',
        parts: '3 Passages • 40 Questions',
        time: '60 minutes',
        topics: 'Passage 1: Ancient irrigation networks; Passage 2: Linguistic evolution; Passage 3: Quantum computing ethics.',
        href: '/reading',
        icon: BookOpen,
        color: 'text-emerald-600',
        bg: 'bg-emerald-50',
      },
      writing: {
        name: 'Writing Test',
        parts: 'Task 1 (Process) & Task 2 (Essay)',
        time: '60 minutes',
        topics: 'Task 1: Geothermal plant diagram. Task 2: Discuss both views on government arts funding.',
        href: '/writing',
        icon: PenTool,
        color: 'text-sky-600',
        bg: 'bg-sky-50',
      },
      speaking: {
        name: 'Speaking Interview',
        parts: 'Part 1, Part 2 (Cue Card) & Part 3',
        time: '11–14 minutes',
        topics: 'Part 1: Travel & Routine; Part 2: An environmental initiative; Part 3: Global environmental policy.',
        href: '/speaking',
        icon: Mic,
        color: 'text-purple-600',
        bg: 'bg-purple-50',
      },
    },
  },
  {
    id: 'mock-3',
    title: 'IELTS Full Mock Test 3 (General Training)',
    difficulty: 'Easy',
    type: 'General',
    description: 'General Training test format tailored for immigration and vocational work visas.',
    targetBand: '6.5 – 7.5',
    totalTime: '2 hrs 45 mins',
    sections: {
      listening: {
        name: 'Listening Test',
        parts: '4 Sections • 40 Questions',
        time: '30 mins + 10 mins transfer',
        topics: 'Sports center registration, community volunteer work, university orientation, urban planning.',
        href: '/listening',
        icon: Headphones,
        color: 'text-amber-600',
        bg: 'bg-amber-50',
      },
      reading: {
        name: 'Reading Test (General)',
        parts: '3 Sections • 40 Questions',
        time: '60 minutes',
        topics: 'Section 1: Workplace health policies; Section 2: Staff training manual; Section 3: History of aviation.',
        href: '/reading',
        icon: BookOpen,
        color: 'text-emerald-600',
        bg: 'bg-emerald-50',
      },
      writing: {
        name: 'Writing Test (Letter + Essay)',
        parts: 'Task 1 (Formal Letter) & Task 2 (Essay)',
        time: '60 minutes',
        topics: 'Task 1: Formal letter of complaint to airline. Task 2: Cause and solution essay on remote work stress.',
        href: '/writing',
        icon: PenTool,
        color: 'text-sky-600',
        bg: 'bg-sky-50',
      },
      speaking: {
        name: 'Speaking Interview',
        parts: 'Part 1, Part 2 (Cue Card) & Part 3',
        time: '11–14 minutes',
        topics: 'Part 1: Daily habits & hobbies; Part 2: A memorable journey; Part 3: Tourism and local economies.',
        href: '/speaking',
        icon: Mic,
        color: 'text-purple-600',
        bg: 'bg-purple-50',
      },
    },
  },
]

export default function MockTestPage() {
  const [filter, setFilter] = useState('All')
  const [selectedMockId, setSelectedMockId] = useState('mock-1')

  const filteredTests = filter === 'All'
    ? mockTests
    : mockTests.filter((t) => t.type === filter)

  const activeTest = mockTests.find((t) => t.id === selectedMockId) || mockTests[0]

  return (
    <div className="min-h-screen bg-[#FCF9F2] text-slate-800">
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Standard Side-by-Side Practice Sidebar */}
          <PracticeSidebar active="mock test" />

          {/* Right Main Column */}
          <main className="min-w-0 flex-1 space-y-6">
            {/* Breadcrumb Navigation */}
            <nav className="flex items-center gap-1.5 text-xs text-slate-500">
              <Link href="/" className="flex items-center gap-1 hover:text-amber-700 transition-colors">
                <Home size={13} /> Home
              </Link>
              <ChevronRight size={13} className="text-slate-400" />
              <span className="font-semibold text-slate-800">Mock Test</span>
            </nav>

            {/* Header */}
            <div className="space-y-2">
              <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
                Full-Length IELTS Mock Examinations
              </h1>
              <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                Experience complete, timed IELTS mock examinations matching the exact format, difficulty, and scoring rubric of the real British Council and IDP exams.
              </p>
            </div>

            <AdBanner />

            {/* Mock Test Selection & Filter Bar */}
            <div className="space-y-4 rounded-3xl border border-[#EBE3D5] bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                  Select a Full Mock Examination
                </h2>
                <div className="flex gap-2">
                  {['All', 'Academic', 'General'].map((btn) => (
                    <button
                      key={btn}
                      onClick={() => setFilter(btn)}
                      className={`rounded-full px-3.5 py-1 text-xs font-bold transition-all ${
                        filter === btn
                          ? 'bg-amber-500 text-slate-950 shadow-xs'
                          : 'bg-white border border-[#EBE3D5] text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {btn}
                    </button>
                  ))}
                </div>
              </div>

              {/* Cards Grid */}
              <div className="grid gap-3 sm:grid-cols-3">
                {filteredTests.map((test) => {
                  const isSelected = selectedMockId === test.id
                  return (
                    <button
                      key={test.id}
                      onClick={() => setSelectedMockId(test.id)}
                      className={`text-left rounded-2xl border p-4 transition-all ${
                        isSelected
                          ? 'border-amber-500 bg-[#FDF0D5] ring-2 ring-amber-400/40 shadow-sm'
                          : 'border-[#EBE3D5] bg-[#FAF6EE] hover:border-amber-400 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 mb-2">
                        <span className="text-[10px] font-extrabold uppercase tracking-wide bg-amber-100 text-amber-800 px-2 py-0.5 rounded-md">
                          {test.type}
                        </span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                          test.difficulty === 'Hard' ? 'bg-red-100 text-red-700' :
                          test.difficulty === 'Medium' ? 'bg-amber-100 text-amber-700' :
                          'bg-emerald-100 text-emerald-700'
                        }`}>
                          {test.difficulty}
                        </span>
                      </div>
                      <p className="font-bold text-slate-900 text-sm leading-snug">{test.title}</p>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-2">{test.description}</p>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Active Mock Test Section Breakdown Card */}
            <div className="space-y-6 rounded-3xl border border-[#EBE3D5] bg-white p-6 md:p-8 shadow-sm">
              {/* Test Header */}
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-amber-500/20 px-3 py-0.5 text-xs font-bold text-amber-900">
                      Active Mock Test
                    </span>
                    <span className="text-xs font-bold text-slate-500">&bull; Target: {activeTest.targetBand}</span>
                  </div>
                  <h2 className="text-2xl font-extrabold text-slate-900">{activeTest.title}</h2>
                  <p className="text-xs md:text-sm text-slate-600">{activeTest.description}</p>
                </div>

                <div className="flex items-center gap-3 bg-[#FAF6EE] border border-[#EBE3D5] px-4 py-2.5 rounded-2xl">
                  <Clock size={20} className="text-amber-600" />
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Duration</p>
                    <p className="text-sm font-black text-slate-900">{activeTest.totalTime}</p>
                  </div>
                </div>
              </div>

              {/* 4 Interactive Test Sections */}
              <div className="space-y-4">
                <h3 className="text-base font-bold text-slate-900">Sections Included in this Mock Test</h3>

                <div className="grid gap-4 md:grid-cols-2">
                  {/* Listening */}
                  <div className="rounded-2xl border border-[#EBE3D5] bg-[#FAF6EE] p-5 space-y-3 flex flex-col justify-between hover:border-amber-400 transition-colors">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-2 text-sm font-bold text-slate-900">
                          <Headphones size={18} className="text-amber-600" />
                          {activeTest.sections.listening.name}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500 bg-white px-2 py-0.5 rounded-md border border-[#EBE3D5]">
                          {activeTest.sections.listening.time}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-amber-900">{activeTest.sections.listening.parts}</p>
                      <p className="text-xs text-slate-600 leading-relaxed">{activeTest.sections.listening.topics}</p>
                    </div>
                    <Link
                      href={activeTest.sections.listening.href}
                      className="inline-flex items-center justify-between w-full rounded-xl bg-amber-500 hover:bg-amber-600 px-4 py-2 text-xs font-bold text-slate-950 transition-colors"
                    >
                      <span>Start Listening Section</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>

                  {/* Reading */}
                  <div className="rounded-2xl border border-[#EBE3D5] bg-[#FAF6EE] p-5 space-y-3 flex flex-col justify-between hover:border-emerald-400 transition-colors">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-2 text-sm font-bold text-slate-900">
                          <BookOpen size={18} className="text-emerald-600" />
                          {activeTest.sections.reading.name}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500 bg-white px-2 py-0.5 rounded-md border border-[#EBE3D5]">
                          {activeTest.sections.reading.time}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-emerald-900">{activeTest.sections.reading.parts}</p>
                      <p className="text-xs text-slate-600 leading-relaxed">{activeTest.sections.reading.topics}</p>
                    </div>
                    <Link
                      href={activeTest.sections.reading.href}
                      className="inline-flex items-center justify-between w-full rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2 text-xs font-bold text-white transition-colors"
                    >
                      <span>Start Reading Section</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>

                  {/* Writing */}
                  <div className="rounded-2xl border border-[#EBE3D5] bg-[#FAF6EE] p-5 space-y-3 flex flex-col justify-between hover:border-sky-400 transition-colors">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-2 text-sm font-bold text-slate-900">
                          <PenTool size={18} className="text-sky-600" />
                          {activeTest.sections.writing.name}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500 bg-white px-2 py-0.5 rounded-md border border-[#EBE3D5]">
                          {activeTest.sections.writing.time}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-sky-900">{activeTest.sections.writing.parts}</p>
                      <p className="text-xs text-slate-600 leading-relaxed">{activeTest.sections.writing.topics}</p>
                    </div>
                    <Link
                      href={activeTest.sections.writing.href}
                      className="inline-flex items-center justify-between w-full rounded-xl bg-sky-600 hover:bg-sky-700 px-4 py-2 text-xs font-bold text-white transition-colors"
                    >
                      <span>Start Writing Section</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>

                  {/* Speaking */}
                  <div className="rounded-2xl border border-[#EBE3D5] bg-[#FAF6EE] p-5 space-y-3 flex flex-col justify-between hover:border-purple-400 transition-colors">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-2 text-sm font-bold text-slate-900">
                          <Mic size={18} className="text-purple-600" />
                          {activeTest.sections.speaking.name}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500 bg-white px-2 py-0.5 rounded-md border border-[#EBE3D5]">
                          {activeTest.sections.speaking.time}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-purple-900">{activeTest.sections.speaking.parts}</p>
                      <p className="text-xs text-slate-600 leading-relaxed">{activeTest.sections.speaking.topics}</p>
                    </div>
                    <Link
                      href={activeTest.sections.speaking.href}
                      className="inline-flex items-center justify-between w-full rounded-xl bg-purple-600 hover:bg-purple-700 px-4 py-2 text-xs font-bold text-white transition-colors"
                    >
                      <span>Start Speaking Section</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Overall Band Score Calculation Card */}
              <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 space-y-3">
                <div className="flex items-center gap-2">
                  <BarChart2 size={20} className="text-amber-700" />
                  <h4 className="text-sm font-bold text-slate-900">How Your Overall Band Score is Calculated</h4>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Your overall band score is calculated by taking the average of all four components: <strong>(Listening + Reading + Writing + Speaking) &divide; 4</strong>. If the average ends in .25, it rounds up to the next half band (.50). If it ends in .75, it rounds up to the next whole band.
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-center text-xs">
                  <div className="bg-white p-2.5 rounded-xl border border-amber-200/80 font-semibold text-slate-800">
                    Listening: <span className="text-amber-700">Band 0–9</span>
                  </div>
                  <div className="bg-white p-2.5 rounded-xl border border-amber-200/80 font-semibold text-slate-800">
                    Reading: <span className="text-emerald-700">Band 0–9</span>
                  </div>
                  <div className="bg-white p-2.5 rounded-xl border border-amber-200/80 font-semibold text-slate-800">
                    Writing: <span className="text-sky-700">Band 0–9</span>
                  </div>
                  <div className="bg-white p-2.5 rounded-xl border border-amber-200/80 font-semibold text-slate-800">
                    Speaking: <span className="text-purple-700">Band 0–9</span>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
