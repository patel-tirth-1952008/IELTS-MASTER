import Breadcrumbs from "@/components/Breadcrumbs";
import ObjectiveTest from "@/components/test/ObjectiveTest";
import WritingTest from "@/components/test/WritingTest";
import SpeakingTest from "@/components/test/SpeakingTest";
import { publicExam, examTopics, practiceSlugs, getPracticeExam } from "@/lib/exams";
import { pageMetadata } from "@/lib/site";

const NAME = { reading: "Reading", listening: "Listening", writing: "Writing", speaking: "Speaking" };
const HOW = {
  reading: "3 passages, 40 questions, 60 minutes. Start the timer when you are ready, or work without it.",
  listening: "4 sections, 40 questions, about 30 minutes. Your browser reads the audio aloud.",
  writing: "2 tasks, 60 minutes. Write your answer and get an estimated band with corrections.",
  speaking: "3 parts, 11 to 14 minutes. Speak or type, then get an estimated band for each answer.",
};

export function TestView({ exam, skill, title, intro, trail, nextHref, nextLabel = "Next test", listHref, listLabel }) {
  const props = { exam: publicExam(exam), nextHref, nextLabel, listHref, listLabel };
  return (
    <div className="page-wrap py-8 sm:py-10">
      <Breadcrumbs trail={trail} />
      <h1 className="type-h1">{title}</h1>
      <p className="type-lead mt-2 max-w-3xl">{intro}</p>
      <div className="mt-6">
        {(skill === "reading" || skill === "listening") && <ObjectiveTest kind={skill} {...props} />}
        {skill === "writing" && <WritingTest {...props} />}
        {skill === "speaking" && <SpeakingTest {...props} />}
      </div>
    </div>
  );
}

const sentence = (s) => s.replace(/\s+/g, " ").replace(/[.:]?$/, ".");
const clip = (s, n) => (s.length <= n ? s : `${s.slice(0, n).replace(/\s+\S*$/, "")}...`);

/** Page, metadata and static params for /reading/test-1 and friends. */
export function testRoute(skill) {
  const find = (slug) => getPracticeExam(skill, slug);
  return {
    generateStaticParams: () => practiceSlugs(skill).map((slug) => ({ slug })),
    generateMetadata: async ({ params }) => {
      const { slug } = await params;
      const exam = find(slug);
      if (!exam) return {};
      const n = slug.replace("test-", "");
      const topics = examTopics(exam);
      const about = {
        reading: `Free IELTS Academic Reading practice test ${n} with 40 questions, answers and explanations. Passages: ${topics.join("; ")}.`,
        listening: `Free IELTS-style Listening practice test ${n}: 4 sections, 40 questions, transcript and answers. Topics: ${topics.join("; ")}.`,
        writing: `IELTS Writing practice test ${n} with sample answers. Task 2: ${topics[0]}`,
        speaking: `IELTS Speaking practice test ${n} with Part 1, 2 and 3 questions. ${topics[0]}`,
      }[skill];
      return pageMetadata({
        title: skill === "reading" || skill === "listening"
          ? `IELTS ${NAME[skill]} Practice Test ${n} with Answers`
          : `IELTS ${NAME[skill]} Practice Test ${n}`,
        description: clip(sentence(about), 158),
        path: `/${skill}/${slug}`,
      });
    },
    Page: async ({ params }) => {
      const { slug } = await params;
      const exam = find(slug);
      const slugs = practiceSlugs(skill);
      const next = slugs[slugs.indexOf(slug) + 1];
      const label = `Test ${slug.replace("test-", "")}`;
      return (
        <TestView
          exam={exam}
          skill={skill}
          title={`IELTS ${NAME[skill]} ${label}`}
          intro={HOW[skill]}
          trail={[{ label: NAME[skill], href: `/${skill}` }, { label }]}
          nextHref={next ? `/${skill}/${next}` : null}
          listHref={`/${skill}`}
          listLabel={`All ${skill} tests`}
        />
      );
    },
  };
}
