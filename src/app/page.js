import Link from 'next/link';
import AdBanner from '@/components/AdBanner';
import { BookOpen, PenTool, Headphones, Mic, CheckCircle2, Award, Zap, HelpCircle, ArrowRight, ShieldCheck, AlertTriangle, FileText, Globe } from 'lucide-react';
import { pageMetadata, structuredData } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Free IELTS Practice Tests with Instant AI Band Scores',
  description:
    'Practise IELTS Reading, Writing, Listening and Speaking free with authentic full-length tests, and get instant AI band scores and feedback for Writing and Speaking. No paywall, no credit card.',
  path: '/',
});

// FAQs mirror the questions shown on this page (Google requires visible answers).
const HOME_FAQS = [
  { q: 'Is IELTS Master completely free to use?', a: 'Yes, IELTS Master is 100% free for all students. You can take full practice tests across Reading, Writing, Listening and Speaking with instant AI evaluations, with no hidden fees or mandatory subscription.' },
  { q: 'How accurately does the AI evaluate Writing and Speaking submissions?', a: 'Our AI evaluation is built on the official IELTS assessment criteria and analyzes grammar, vocabulary range, coherence and task response to give a strong practice-level band estimate. It is a practice signal, not an official examiner verdict.' },
  { q: 'How are raw correct scores converted to IELTS Band Scores?', a: 'Reading and Listening have 40 questions each. For Academic Reading, about 30/40 maps to Band 7.0 and 35/40 to Band 8.0. The system converts your raw correct count into the 9-band scale automatically.' },
  { q: 'Can I retake practice tests multiple times?', a: 'Yes. You can retake any practice module as many times as you like, and every past score report and feedback breakdown is saved in your progress dashboard.' },
  { q: 'How long is an official IELTS score valid?', a: 'Official IELTS scores are valid for 2 years from the result release date. Universities, immigration authorities and employers generally do not accept results older than two years.' },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FCF9F2] text-slate-800 font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData({ faqs: HOME_FAQS })) }}
      />
      {/* Top Hero Section */}
      <header className="max-w-7xl mx-auto px-4 pt-12 pb-16 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-100 border border-amber-200 text-amber-800 rounded-full text-xs font-bold uppercase tracking-wider">
          <Zap size={16} className="text-amber-600" /> Powered by AI Band Evaluation Models
        </div>
        <h1 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight leading-tight max-w-4xl mx-auto">
          Master the IELTS Exam with Free Practice Tests & Instant AI Scoring
        </h1>
        <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
          Prepare for IELTS Academic and General Training with authentic full-length practice tests, real-time audio playback, full reading passages, and examiner-level AI feedback for Writing Task 1, Writing Task 2, and Speaking.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <Link href="/practice" className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-slate-900 font-extrabold rounded-2xl shadow-lg transition-all flex items-center gap-2 text-lg">
            Start Free Practice Test <ArrowRight size={20} />
          </Link>
          <Link href="/about" className="px-8 py-4 bg-white hover:bg-slate-50 text-slate-800 border border-[#EBE3D5] font-bold rounded-2xl transition-all text-lg">
            Learn About Scoring
          </Link>
        </div>
      </header>

      {/* Main Practice Modules Section */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
          <h2 className="text-3xl font-extrabold text-slate-900">Comprehensive 4-Skill IELTS Preparation</h2>
          <p className="text-slate-600">Select any module below to practice authentic test questions under real exam timing conditions.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-[#EBE3D5] shadow-sm space-y-4 hover:border-amber-400 transition-all">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center font-bold">
              <BookOpen size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-900">IELTS Reading</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Practice Passage 1, Passage 2, and Passage 3 academic texts with True/False/Not Given, Multiple Choice, Sentence Completion, and Matching Headings questions.
            </p>
            <Link href="/practice/reading" className="text-amber-600 font-extrabold text-sm inline-flex items-center gap-1 hover:underline pt-2">
              Practice Reading &rarr;
            </Link>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-[#EBE3D5] shadow-sm space-y-4 hover:border-amber-400 transition-all">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center font-bold">
              <PenTool size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-900">IELTS Writing</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Submit Task 1 report charts and Task 2 opinion essays for instant evaluation across Task Achievement, Coherence & Cohesion, Lexical Resource, and Grammar.
            </p>
            <Link href="/practice/writing" className="text-amber-600 font-extrabold text-sm inline-flex items-center gap-1 hover:underline pt-2">
              Practice Writing &rarr;
            </Link>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-[#EBE3D5] shadow-sm space-y-4 hover:border-amber-400 transition-all">
            <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center font-bold">
              <Headphones size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-900">IELTS Listening</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              High-definition audio tracks for Sections 1 to 4 with interactive answer keys, instant score reports, and official raw score to band scale conversions.
            </p>
            <Link href="/practice/listening" className="text-amber-600 font-extrabold text-sm inline-flex items-center gap-1 hover:underline pt-2">
              Practice Listening &rarr;
            </Link>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-[#EBE3D5] shadow-sm space-y-4 hover:border-amber-400 transition-all">
            <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center font-bold">
              <Mic size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-900">IELTS Speaking</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Record live audio for Speaking Parts 1, 2, and 3 cue cards. Receive immediate examiner feedback on Fluency, Pronunciation, and Vocabulary range.
            </p>
            <Link href="/practice/speaking" className="text-amber-600 font-extrabold text-sm inline-flex items-center gap-1 hover:underline pt-2">
              Practice Speaking &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Primary Ad Banner Container */}
      <div className="max-w-7xl mx-auto px-4 my-8">
        <AdBanner />
      </div>

      {/* Educational Article 1: Understanding IELTS Scoring Rubrics */}
      <section className="max-w-5xl mx-auto px-4 py-12 space-y-8 bg-white my-8 p-8 md:p-12 rounded-3xl border border-[#EBE3D5] shadow-sm">
        <h2 className="text-3xl font-extrabold text-slate-900">Understanding Official IELTS Band Descriptors</h2>
        <p className="text-slate-600 leading-relaxed text-base">
          The International English Language Testing System (IELTS) evaluates non-native English speakers across a standardized 9-band scale. Whether you need Band 7.0 for university admission or Band 8.0 for skilled migration, understanding the four assessment pillars is critical for success:
        </p>
        
        <div className="grid md:grid-cols-2 gap-6 pt-4">
          <div className="space-y-3 p-6 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5]">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="text-emerald-600" size={20} /> Writing Evaluation Pillars
            </h3>
            <ul className="text-slate-600 text-sm space-y-3 list-disc pl-5">
              <li><strong>Task Achievement / Response:</strong> Fully answering every prompt question with relevant main ideas, supporting evidence, and a consistent thesis statement throughout Task 2 essays.</li>
              <li><strong>Coherence & Cohesion:</strong> Organizing paragraphs logically with clear topic sentences and utilizing varied linking words without overusing mechanical transition markers.</li>
              <li><strong>Lexical Resource:</strong> Utilizing advanced vocabulary, correct idiomatic expressions, precise word choice, and accurate spelling across all tasks.</li>
              <li><strong>Grammatical Range & Accuracy:</strong> Balancing simple, compound, and complex sentence structures with accurate punctuation and minimal tense errors.</li>
            </ul>
          </div>

          <div className="space-y-3 p-6 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5]">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="text-amber-600" size={20} /> Speaking Evaluation Pillars
            </h3>
            <ul className="text-slate-600 text-sm space-y-3 list-disc pl-5">
              <li><strong>Fluency & Coherence:</strong> Speaking continuously without noticeable pauses, hesitations, or self-correction, connecting ideas logically across Part 1, Part 2 cue cards, and Part 3 discussions.</li>
              <li><strong>Lexical Resource:</strong> Expressing ideas flexibly using less common vocabulary, paraphrasing effectively when words are unknown, and avoiding repetitive vocabulary.</li>
              <li><strong>Grammatical Range:</strong> Demonstrating accurate usage of past modal verbs, conditionals, complex relative clauses, and appropriate passive structures.</li>
              <li><strong>Pronunciation:</strong> Clear articulation, natural sentence rhythm, correct word stress, and intelligible pronunciation throughout the interview.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Educational Article 2: Academic vs General Training */}
      <section className="max-w-5xl mx-auto px-4 py-12 space-y-6">
        <h2 className="text-3xl font-extrabold text-slate-900 text-center">IELTS Academic vs General Training: Key Differences</h2>
        <p className="text-slate-600 text-center max-w-3xl mx-auto text-base">
          Before starting your preparation, ensure you select the correct test type based on your educational or visa requirements.
        </p>

        <div className="grid md:grid-cols-2 gap-6 pt-4">
          <div className="bg-white p-8 rounded-3xl border border-[#EBE3D5] space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center font-bold">
                <FileText size={20} />
              </div>
              <h3 className="text-xl font-bold text-slate-900">IELTS Academic</h3>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed">
              Designed for candidates applying for higher education, undergraduate or postgraduate university degrees, or professional registration (medical, engineering, nursing).
            </p>
            <ul className="text-slate-700 text-sm space-y-2 list-disc pl-5">
              <li><strong>Reading:</strong> 3 long academic texts sourced from journals, books, and scientific reports.</li>
              <li><strong>Writing Task 1:</strong> Summarize or describe visual data from line graphs, bar charts, pie charts, tables, or process diagrams (minimum 150 words).</li>
              <li><strong>Writing Task 2:</strong> Write a formal essay in response to a debate, problem, or argument (minimum 250 words).</li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-[#EBE3D5] space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center font-bold">
                <Globe size={20} />
              </div>
              <h3 className="text-xl font-bold text-slate-900">IELTS General Training</h3>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed">
              Designed for candidates seeking secondary education, work experience, vocational training programs, or permanent residency migration in English-speaking countries.
            </p>
            <ul className="text-slate-700 text-sm space-y-2 list-disc pl-5">
              <li><strong>Reading:</strong> Short everyday workplace notices, advertisements, company handbooks, and general interest articles.</li>
              <li><strong>Writing Task 1:</strong> Write a personal, semi-formal, or formal letter explaining a situation or requesting information (minimum 150 words).</li>
              <li><strong>Writing Task 2:</strong> Write an essay on a general topic with a slightly more personal style allowed (minimum 250 words).</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Educational Article 3: Top Mistakes to Avoid */}
      <section className="max-w-5xl mx-auto px-4 py-12 space-y-8 bg-white my-8 p-8 md:p-12 rounded-3xl border border-[#EBE3D5] shadow-sm">
        <h2 className="text-3xl font-extrabold text-slate-900 flex items-center gap-3">
          <AlertTriangle className="text-amber-500" size={32} /> Common Mistakes That Lower Your IELTS Score
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="space-y-3 p-5 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5]">
            <h3 className="font-bold text-slate-900 text-lg">1. Memorizing Essay Models</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Examiners are trained to detect memorized templates and formulaic phrases. Essays using copied memorized chunks receive lower Band scores in Task Achievement and Lexical Resource.
            </p>
          </div>

          <div className="space-y-3 p-5 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5]">
            <h3 className="font-bold text-slate-900 text-lg">2. Ignoring Singular/Plural Details</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              In Listening and Reading, writing singular when the passage uses plural (or vice-versa) results in zero points for that question. Always check grammar accuracy when transferring answers.
            </p>
          </div>

          <div className="space-y-3 p-5 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5]">
            <h3 className="font-bold text-slate-900 text-lg">3. Overusing Complex Vocabulary</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Using rare words in incorrect contexts harms your Lexical Resource score. Focus on precise collocations and natural English phrasing rather than obscure dictionary words.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-5xl mx-auto px-4 py-12 space-y-6">
        <h2 className="text-3xl font-extrabold text-slate-900 text-center flex items-center justify-center gap-2">
          <HelpCircle className="text-amber-500" /> Frequently Asked Questions (FAQ)
        </h2>
        
        <div className="space-y-4">
          <div className="bg-white p-6 rounded-2xl border border-[#EBE3D5]">
            <h3 className="font-bold text-lg text-slate-900">Is IELTS Master completely free to use?</h3>
            <p className="text-slate-600 mt-2 text-sm leading-relaxed">
              Yes, IELTS Master is 100% free for all students. You can take full practice tests across Reading, Writing, Listening, and Speaking with instant AI evaluations without any hidden fees or mandatory subscription plans.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#EBE3D5]">
            <h3 className="font-bold text-lg text-slate-900">How accurately does the AI evaluate Writing and Speaking submissions?</h3>
            <p className="text-slate-600 mt-2 text-sm leading-relaxed">
              Our AI evaluation engine is built on official Cambridge IELTS assessment criteria. It analyzes grammar structures, vocabulary range, paragraph coherence, and task response to deliver scores aligned with official IELTS examiners.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#EBE3D5]">
            <h3 className="font-bold text-lg text-slate-900">How are raw correct scores converted to IELTS Band Scores?</h3>
            <p className="text-slate-600 mt-2 text-sm leading-relaxed">
              Reading and Listening consist of 40 questions each. For Academic Reading, scoring 30 out of 40 yields Band 7.0, while 35 out of 40 yields Band 8.0. Our system automatically converts your raw correct count into official 9-band scale equivalents.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#EBE3D5]">
            <h3 className="font-bold text-lg text-slate-900">Can I retake practice tests multiple times?</h3>
            <p className="text-slate-600 mt-2 text-sm leading-relaxed">
              Yes! You can retake any practice test module as many times as you like. All past score reports and detailed feedback breakdowns are saved in your progress dashboard.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#EBE3D5]">
            <h3 className="font-bold text-lg text-slate-900">How long is an official IELTS score valid?</h3>
            <p className="text-slate-600 mt-2 text-sm leading-relaxed">
              Official IELTS test scores are valid for 2 years from the date of your exam result release. Universities, immigration authorities, and employers will generally not accept TRFs older than two years.
            </p>
          </div>
        </div>
      </section>

      {/* Footer Navigation */}
      
    </div>
  );
}

