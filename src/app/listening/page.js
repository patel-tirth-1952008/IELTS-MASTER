import Sidebar from "@/components/Sidebar";
import Breadcrumbs from "@/components/Breadcrumbs";
import ExamListFilter from "@/components/ExamListFilter";
import { getExamsByType } from "@/data/sampleExams";
import { pageMetadata } from "@/lib/site";
import { Headphones, Clock, CheckCircle2, AlertTriangle, BookOpen, Award } from "lucide-react";
import AdBanner from "@/components/AdBanner";

export const metadata = pageMetadata({
  title: "IELTS Listening Practice Tests & Audio Transcripts — Free Online",
  description:
    "Free online IELTS listening practice tests with authentic accents, interactive audio transcripts, instant band scoring, and comprehensive question-by-question explanations.",
  path: "/listening",
  keywords: ["ielts listening practice", "ielts listening test", "free ielts listening", "ielts audio transcripts", "ielts band 8 listening"],
});

export const revalidate = 3600;

export default function ListeningPage() {
  const exams = getExamsByType("listening");
  return (
    <div className="min-h-screen bg-[#FCF9F2]">
      <main id="main" className="page-wrap flex gap-6 py-10">
        <Sidebar active="/listening" />
        <div className="min-w-0 flex-1 space-y-8">
          <div>
            <Breadcrumbs trail={[{ label: "Listening" }]} />
            <h1 className="type-h1 mt-2">IELTS Listening Practice Tests</h1>
            <p className="type-lead mt-1">
              Authentic multi-accent audio tests with live transcripts, real-time scoring, and band score analysis.
            </p>
          </div>

          <div className="my-4">
            <AdBanner />
          </div>

          {/* Test Selector */}
          <div className="rounded-2xl border border-[#EBE3D5] bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Available Listening Modules</h2>
            <ExamListFilter exams={exams} practicePath="/practice/listening" />
          </div>

          {/* Comprehensive Educational Guide */}
          <div className="space-y-6 rounded-3xl border border-[#EBE3D5] bg-white p-8 shadow-sm">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                Official Exam Format Guide
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
                IELTS Listening Test Structure & Strategy Guide
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                The IELTS Listening test consists of 40 questions divided across 4 distinct sections, designed to assess your ability to understand main ideas, factual details, speaker opinions, and purposeful reasoning in English.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 pt-2">
              <div className="p-5 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5] space-y-2">
                <div className="flex items-center gap-2 text-slate-900 font-bold">
                  <Headphones size={18} className="text-amber-600" /> Section 1: Social Dialogue
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  A conversation between two speakers in an everyday social context (e.g., booking hotel accommodation or inquiring about a local training club). Questions typically involve filling in names, addresses, phone numbers, and dates.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5] space-y-2">
                <div className="flex items-center gap-2 text-slate-900 font-bold">
                  <Clock size={18} className="text-amber-600" /> Section 2: Social Monologue
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  A single speaker providing practical information in an everyday social setting (e.g., a guided tour of a historic museum or an orientation speech for new park volunteers). Common question types include map labeling and multiple choice.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5] space-y-2">
                <div className="flex items-center gap-2 text-slate-900 font-bold">
                  <BookOpen size={18} className="text-amber-600" /> Section 3: Academic Discussion
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  A conversation between 2 to 4 people set in an educational or training context (e.g., university students and a tutor planning an empirical research project). Focuses on identifying nuances, agreement, and disagreement.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5] space-y-2">
                <div className="flex items-center gap-2 text-slate-900 font-bold">
                  <Award size={18} className="text-amber-600" /> Section 4: Academic Lecture
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  A continuous university-level monologue on an academic subject (e.g., marine biodiversity, evolutionary biology, or renewable energy economics). Requires strong note-taking skills and comprehension of formal vocabulary.
                </p>
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-slate-100">
              <h3 className="text-xl font-bold text-slate-900">Proven Strategies to Score Band 8.0+ in Listening</h3>
              <ul className="space-y-3 text-slate-700 text-sm">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 mt-0.5 shrink-0" />
                  <span><strong>Read Ahead During Silence Intervals:</strong> Always use the 30–45 seconds before each audio section to underline keywords and predict word classes (nouns, adjectives, numbers) expected in gaps.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 mt-0.5 shrink-0" />
                  <span><strong>Watch Out for Distractors:</strong> Speakers frequently correct themselves mid-sentence (e.g., <em>"We will meet on Wednesday—oh wait, let's make that Thursday"</em>). Never write down the first number or date without listening for confirmation.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 mt-0.5 shrink-0" />
                  <span><strong>Strict Word Limit Compliance:</strong> If an instruction specifies <em>NO MORE THAN TWO WORDS AND/OR A NUMBER</em>, writing three words results in zero marks regardless of factual accuracy.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
