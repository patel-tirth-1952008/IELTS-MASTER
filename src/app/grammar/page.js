'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Sparkles, CheckCircle2, XCircle, RotateCcw, Send, Info, ChevronRight, Home } from 'lucide-react'
import PracticeSidebar from '@/components/PracticeSidebar'
import AdBanner from '@/components/AdBanner'

const grammarRules = [
  {
    id: 'all',
    title: 'All Topics',
  },
  {
    id: 'agreement',
    title: 'Subject-Verb Agreement',
    summary: 'A singular subject takes a singular verb, whereas a plural subject takes a plural verb.',
    tip: 'Watch out for prepositional phrases between subject and verb (e.g., "The variety of renewable solutions is expanding").',
  },
  {
    id: 'conditionals',
    title: 'Conditionals (Types 1-3 & Mixed)',
    summary: 'Essential for expressing hypotheses, hypothetical outcomes, and academic nuance in Writing Task 2.',
    tip: 'Mixed conditional example: "If governments had acted sooner, atmospheric emissions would not be this acute today."',
  },
  {
    id: 'passive',
    title: 'Passive Voice for Task 1',
    summary: 'Used when the focus is on the action or process rather than the actor.',
    tip: 'Task 1 report example: "Raw materials are collected, purified, and subsequently packaged for export."',
  },
  {
    id: 'clauses',
    title: 'Relative Clauses',
    summary: 'Combine complex ideas to elevate your Grammatical Range and Accuracy score to Band 7.0+.',
    tip: 'Non-defining clauses require commas: "Solar panels, which generate clean power, require low maintenance."',
  },
  {
    id: 'inversion',
    title: 'Academic Inversion',
    summary: 'Fronting negative adverbs (Not only, Seldom, Rarely) creates authoritative academic tone.',
    tip: 'Example: "Not only does public transit reduce emissions, but it also alleviates urban gridlock."',
  },
]

const grammarQuestions = [
  {
    id: 1,
    category: 'agreement',
    topic: 'Subject-Verb Agreement',
    question: 'The group of international researchers ______ conducting longitudinal studies on climate adaptation.',
    options: ['is', 'are', 'were', 'have been'],
    answer: 'is',
    explanation: 'The head noun "group" is a singular collective noun requiring the singular verb "is".',
  },
  {
    id: 2,
    category: 'conditionals',
    topic: 'Conditionals',
    question: 'If municipal leaders ______ in renewable infrastructure earlier, air pollution would be lower today.',
    options: ['invested', 'have invested', 'had invested', 'would invest'],
    answer: 'had invested',
    explanation: 'A mixed conditional combines past unfulfilled action ("had invested") with present state ("would be").',
  },
  {
    id: 3,
    category: 'passive',
    topic: 'Passive Voice',
    question: 'The recycled glass ______ at high temperatures before being reshaped into reusable containers.',
    options: ['melts', 'is melted', 'melting', 'has melt'],
    answer: 'is melted',
    explanation: 'The passive voice ("is melted") is required because the glass is receiving the manufacturing action.',
  },
  {
    id: 4,
    category: 'clauses',
    topic: 'Relative Clauses',
    question: 'Geothermal energy, ______ provides continuous base-load power, emits negligible carbon emissions.',
    options: ['that', 'which', 'what', 'whose'],
    answer: 'which',
    explanation: 'Non-defining relative clauses set off with commas must use "which", never "that".',
  },
  {
    id: 5,
    category: 'inversion',
    topic: 'Inversion',
    question: 'Seldom ______ such a pronounced shift in consumer preference toward sustainable packaging.',
    options: ['we have seen', 'have we seen', 'we had seen', 'did we saw'],
    answer: 'have we seen',
    explanation: 'Sentences beginning with negative adverb "Seldom" require auxiliary-subject inversion ("have we seen").',
  },
]

export default function GrammarPage() {
  const [selectedTopic, setSelectedTopic] = useState('all')
  const [answers, setAnswers] = useState({})
  const [checked, setChecked] = useState(false)
  const [inputSentence, setInputSentence] = useState('')
  const [checkResult, setCheckResult] = useState(null)
  const [isChecking, setIsChecking] = useState(false)

  const filteredQuestions = selectedTopic === 'all'
    ? grammarQuestions
    : grammarQuestions.filter((q) => q.category === selectedTopic)

  const score = Object.entries(answers).filter(([id, ans]) => {
    const q = grammarQuestions.find((item) => item.id === Number(id))
    return q && q.answer === ans
  }).length

  const handleSentenceCheck = () => {
    if (!inputSentence.trim()) return
    setIsChecking(true)
    setTimeout(() => {
      const text = inputSentence.trim()
      const issues = []

      if (/\b(everybody|everyone|somebody|someone|nobody|no one)\s+(are|were|have)\b/i.test(text)) {
        issues.push({
          rule: 'Indefinite Pronoun Agreement',
          fix: 'Indefinite pronouns take singular verbs (e.g., "Everyone is", not "Everyone are").',
        })
      }
      if (/\b(he|she|it)\s+(don't|have|go|do)\b/i.test(text)) {
        issues.push({
          rule: 'Third Person Singular',
          fix: 'Use third-person singular verbs with he/she/it (e.g., "doesn\'t", "has", "goes").',
        })
      }
      if (/\b(could of|should of|would of)\b/i.test(text)) {
        issues.push({
          rule: 'Modal Auxiliary Error',
          fix: 'Write "could have", "should have", or "would have" instead of "of".',
        })
      }

      setCheckResult({
        clean: issues.length === 0,
        issues,
        tip: 'For high IELTS band scores, aim for a balanced mix of compound and complex sentence structures with accurate punctuation.',
      })
      setIsChecking(false)
    }, 400)
  }

  return (
    <div className="min-h-screen bg-[#FCF9F2] text-slate-800">
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Standard Side-by-Side Practice Sidebar */}
          <PracticeSidebar active="grammar" />

          {/* Right Main Column */}
          <main className="min-w-0 flex-1 space-y-6">
            {/* Breadcrumb Navigation */}
            <nav className="flex items-center gap-1.5 text-xs text-slate-500">
              <Link href="/" className="flex items-center gap-1 hover:text-amber-700 transition-colors">
                <Home size={13} /> Home
              </Link>
              <ChevronRight size={13} className="text-slate-400" />
              <span className="font-semibold text-slate-800">Grammar</span>
            </nav>

            {/* Header */}
            <div className="space-y-2">
              <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
                IELTS Grammar Practice &amp; Error Lab
              </h1>
              <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                Grammatical Range and Accuracy accounts for 25% of your IELTS Writing and Speaking scores. Inspect complex sentence structures, practice Band 7+ rules, and verify sentences.
              </p>
            </div>

            <AdBanner />

            {/* Grammar Topic Filter Pills */}
            <div className="rounded-2xl border border-[#EBE3D5] bg-white p-5 shadow-sm space-y-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">Select a Grammar Topic</h2>
              <div className="flex flex-wrap gap-2">
                {grammarRules.map((rule) => {
                  const isSelected = selectedTopic === rule.id
                  return (
                    <button
                      key={rule.id}
                      onClick={() => setSelectedTopic(rule.id)}
                      className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
                        isSelected
                          ? 'bg-amber-500 text-slate-950 shadow-sm'
                          : 'bg-white border border-[#EBE3D5] text-slate-600 hover:border-amber-400 hover:text-slate-900'
                      }`}
                    >
                      {rule.title}
                    </button>
                  )
                })}
              </div>

              {selectedTopic !== 'all' && (
                <div className="mt-3 rounded-xl bg-[#FAF6EE] border border-[#EBE3D5] p-4 text-xs space-y-1.5">
                  <p className="font-bold text-slate-900">
                    {grammarRules.find((r) => r.id === selectedTopic)?.title}
                  </p>
                  <p className="text-slate-600">
                    {grammarRules.find((r) => r.id === selectedTopic)?.summary}
                  </p>
                  <p className="italic text-amber-900 font-medium">
                    {grammarRules.find((r) => r.id === selectedTopic)?.tip}
                  </p>
                </div>
              )}
            </div>

            {/* Sentence Checker Card */}
            <section className="space-y-4 rounded-3xl border border-[#EBE3D5] bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2">
                <Sparkles size={20} className="text-amber-600" />
                <h2 className="text-lg md:text-xl font-bold text-slate-900">Sentence Structure Checker</h2>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Type an IELTS practice sentence below to check for common subject-verb agreement, modal, or syntax issues.
              </p>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={inputSentence}
                  onChange={(e) => setInputSentence(e.target.value)}
                  placeholder="e.g. If the government had invested in green energy, urban pollution would be lower."
                  className="flex-1 rounded-xl border border-[#EBE3D5] bg-[#FAF6EE] px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none"
                  onKeyDown={(e) => e.key === 'Enter' && handleSentenceCheck()}
                />
                <button
                  onClick={handleSentenceCheck}
                  disabled={isChecking || !inputSentence.trim()}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-bold text-slate-950 transition-colors hover:bg-amber-600 disabled:opacity-50"
                >
                  <Send size={15} /> Check
                </button>
              </div>

              {checkResult && (
                <div
                  className={`space-y-2 rounded-2xl border p-4 text-xs ${
                    checkResult.clean
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                      : 'border-amber-200 bg-amber-50 text-amber-900'
                  }`}
                >
                  <p className="font-bold flex items-center gap-1.5">
                    {checkResult.clean ? (
                      <>
                        <CheckCircle2 size={16} className="text-emerald-600" /> No common agreement errors detected.
                      </>
                    ) : (
                      <>
                        <Info size={16} className="text-amber-700" /> Feedback and suggestions:
                      </>
                    )}
                  </p>
                  {checkResult.issues.map((iss, i) => (
                    <p key={i}>
                      <span className="font-semibold text-amber-900">{iss.rule}:</span> {iss.fix}
                    </p>
                  ))}
                  {checkResult.tip && <p className="italic text-slate-600">Tip: {checkResult.tip}</p>}
                </div>
              )}
            </section>

            {/* Quiz Section */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg md:text-xl font-bold text-slate-900">Grammar Practice Quiz</h2>
                {checked && (
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
                    Score: {score}/{grammarQuestions.length}
                  </span>
                )}
              </div>

              <div className="space-y-4">
                {filteredQuestions.map((q, i) => (
                  <div key={q.id} className="space-y-3 rounded-2xl border border-[#EBE3D5] bg-white p-5 shadow-sm">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Question {i + 1} &bull; <span className="text-amber-600">{q.topic}</span>
                    </p>
                    <p className="font-semibold text-slate-900 text-sm">{q.question}</p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {q.options.map((opt) => {
                        const picked = answers[q.id] === opt
                        let cls = 'border-[#EBE3D5] bg-white text-slate-700 hover:border-amber-400'
                        if (checked && opt === q.answer) cls = 'border-emerald-400 bg-emerald-50 text-emerald-800 font-bold'
                        else if (checked && picked) cls = 'border-red-300 bg-red-50 text-red-600'
                        else if (picked) cls = 'border-amber-500 bg-amber-500 text-slate-950 font-bold'
                        return (
                          <button
                            key={opt}
                            onClick={() => !checked && setAnswers((a) => ({ ...a, [q.id]: opt }))}
                            className={`rounded-xl border px-4 py-2 text-xs transition-colors ${cls}`}
                          >
                            {opt}
                          </button>
                        )
                      })}
                    </div>
                    {checked && (
                      <p className={`mt-2 flex items-start gap-1.5 text-xs ${answers[q.id] === q.answer ? 'text-emerald-700' : 'text-slate-600'}`}>
                        {answers[q.id] === q.answer ? (
                          <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                        ) : (
                          <XCircle size={16} className="text-red-500 shrink-0 mt-0.5" />
                        )}
                        <span>{q.explanation}</span>
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex gap-3 pt-2">
                {!checked ? (
                  <button
                    onClick={() => setChecked(true)}
                    className="rounded-xl bg-amber-500 px-6 py-2.5 text-sm font-bold text-slate-950 hover:bg-amber-600 transition-colors shadow-sm"
                  >
                    Check Answers
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setChecked(false)
                      setAnswers({})
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#EBE3D5] bg-white px-5 py-2.5 text-sm font-bold text-slate-800 hover:bg-[#FAF6EE] transition-colors"
                  >
                    <RotateCcw size={16} /> Retry Quiz
                  </button>
                )}
              </div>
            </section>

            {/* Comprehensive Grammar Guide for Band 7+ */}
            <section className="space-y-6 rounded-3xl border border-[#EBE3D5] bg-white p-6 md:p-8 shadow-sm">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                  Grammar Reference
                </span>
                <h2 className="text-xl md:text-2xl font-extrabold text-slate-900">
                  Band 7+ Grammar Blueprint for IELTS Writing &amp; Speaking
                </h2>
                <p className="text-slate-600 leading-relaxed text-xs md:text-sm">
                  To achieve Band 7.0 or higher in Grammatical Range and Accuracy, candidates must demonstrate a flexible variety of complex sentence structures with frequent error-free sentences.
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-2 pt-2">
                <div className="p-4 md:p-5 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5] space-y-2">
                  <p className="font-bold text-slate-900 text-sm">1. Mixed Conditionals</p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Used to link past actions with present consequences. Example: <em>&quot;If governments had invested in public transit a decade ago, urban congestion would not be so severe today.&quot;</em>
                  </p>
                </div>

                <div className="p-4 md:p-5 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5] space-y-2">
                  <p className="font-bold text-slate-900 text-sm">2. Passive Academic Voice</p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Essential for Task 1 reports and objective Task 2 arguments. Example: <em>&quot;Substantial funds were allocated to renewable energy initiatives throughout the five-year trial period.&quot;</em>
                  </p>
                </div>

                <div className="p-4 md:p-5 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5] space-y-2">
                  <p className="font-bold text-slate-900 text-sm">3. Inversion for Emphasis</p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Showcases advanced grammatical control. Example: <em>&quot;Not only does higher education expand career prospects, but it also fosters critical thinking skills.&quot;</em>
                  </p>
                </div>

                <div className="p-4 md:p-5 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5] space-y-2">
                  <p className="font-bold text-slate-900 text-sm">4. Relative Clauses with Prepositions</p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Provides seamless sentence integration. Example: <em>&quot;Telecommuting introduces flexible schedules, through which employees can achieve greater work-life balance.&quot;</em>
                  </p>
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  )
}
