import Link from 'next/link';
import { ArrowLeft, BookOpen, CheckCircle2, Award, PenTool, Sparkles } from 'lucide-react';
import AdBanner from '@/components/AdBanner';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'IELTS Writing Task 2 Guide: Structure, Band Descriptors & Model Essays',
  description:
    'A complete IELTS Writing Task 2 guide: essay structure, the four band descriptors examiners use, linking language and model Band 8+ paragraphs.',
  path: '/guides/writing-task-2',
  type: 'article',
});

export default function WritingTask2Guide() {
  return (
    <div className="min-h-screen bg-[#FCF9F2] py-12 px-4 sm:px-6 text-slate-800">
      <div className="max-w-4xl mx-auto space-y-8 bg-white p-8 md:p-12 rounded-3xl border border-[#EBE3D5] shadow-sm">
        <Link href="/writing" className="inline-flex items-center gap-2 text-sm font-bold text-amber-600 hover:text-amber-700">
          <ArrowLeft size={16} /> Back to Writing Practice
        </Link>
        
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-bold uppercase">
            <PenTool size={14} className="text-amber-600" /> Band 8.5 Essay Blueprint
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">IELTS Writing Task 2: 4-Paragraph Essay Structure</h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            Learn the exact 4-paragraph essay template used by Band 8.0+ candidates for Agree/Disagree, Discussion, Problem-Solution, and Advantage-Disadvantage essay prompts.
          </p>
        </div>

        <div className="my-6">
          <AdBanner />
        </div>

        <div className="space-y-6 pt-4 border-t border-slate-100">
          <h2 className="text-2xl font-bold text-slate-900">The 4-Paragraph Essay Architecture</h2>
          
          <div className="space-y-4">
            <div className="p-5 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5] space-y-2">
              <h3 className="font-bold text-slate-900 text-base">Paragraph 1: Introduction (45–55 Words)</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                <strong>Sentence 1 (Paraphrase):</strong> Rephrase the prompt background using synonyms and altered grammatical voice.<br />
                <strong>Sentence 2 (Thesis & Outline):</strong> State your clear position and outline the two main arguments explored in your body paragraphs.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5] space-y-2">
              <h3 className="font-bold text-slate-900 text-base">Paragraph 2: Body 1 - Primary Argument (90–100 Words)</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                <strong>Topic Sentence:</strong> State the primary claim clearly.<br />
                <strong>Explanation:</strong> Explain the logical mechanism (why/how this occurs).<br />
                <strong>Concrete Example:</strong> Provide an empirical example, academic case study, or real-world trend.<br />
                <strong>Concluding Link:</strong> Connect the example back to your thesis statement.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5] space-y-2">
              <h3 className="font-bold text-slate-900 text-base">Paragraph 3: Body 2 - Secondary Argument (90–100 Words)</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                <strong>Topic Sentence:</strong> Introduce your second distinct supporting point.<br />
                <strong>Elaboration:</strong> Discuss wider socioeconomic or psychological implications.<br />
                <strong>Example / Counter-argument:</strong> Demonstrate nuanced perspective without contradicting your thesis.<br />
                <strong>Result Sentence:</strong> Summarize the significance of this argument.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5] space-y-2">
              <h3 className="font-bold text-slate-900 text-base">Paragraph 4: Conclusion (35–45 Words)</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                <strong>Sentence 1 (Restate Thesis):</strong> Reiterate your central position using fresh vocabulary.<br />
                <strong>Sentence 2 (Synthesis/Prediction):</strong> Summarize main supporting points and provide a brief forward-looking recommendation. Never introduce brand-new arguments in your conclusion.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex justify-between items-center border-t border-slate-100">
          <Link href="/writing" className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold rounded-xl text-sm transition-all">
            Submit an Essay for AI Scoring →
          </Link>
          <Link href="/guides/speaking-cue-cards" className="text-sm font-semibold text-slate-600 hover:text-slate-900">
            Speaking Cue Card Guide →
          </Link>
        </div>
      </div>
    </div>
  );
}
