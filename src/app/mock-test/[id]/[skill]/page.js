import { TestView } from "@/components/test/TestPage";
import { mocks, getMock, getExam } from "@/lib/exams";
import { pageMetadata } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () =>
  mocks.flatMap((m) => m.sections.map(({ skill }) => ({ id: m.id, skill })));

const cap = (s) => s[0].toUpperCase() + s.slice(1);

export const generateMetadata = async ({ params }) => {
  const { id, skill } = await params;
  const mock = getMock(id);
  if (!mock) return {};
  return pageMetadata({
    title: `${mock.title}: ${cap(skill)}`,
    description: `The ${skill} section of ${mock.title}, with timer and results.`,
    path: `/mock-test/${id}/${skill}`,
    noindex: true, // short, exercise-like pages; the mock overview is indexed
  });
};

export default async function MockSectionPage({ params }) {
  const { id, skill } = await params;
  const mock = getMock(id);
  const i = mock.sections.findIndex((s) => s.skill === skill);
  const section = mock.sections[i];
  return (
    <TestView
      exam={getExam(section.id)}
      skill={section.skill}
      title={`${mock.title}: ${cap(section.skill)}`}
      intro={`Section ${i + 1} of 4 in this mini mock.`}
      trail={[{ label: "Mock tests", href: "/mock-test" }, { label: mock.title, href: `/mock-test/${mock.id}` }, { label: cap(section.skill) }]}
      nextHref={mock.sections[i + 1]?.href ?? `/mock-test/${mock.id}`}
      nextLabel={mock.sections[i + 1] ? `Next: ${mock.sections[i + 1].skill}` : "See all four bands"}
      listHref={`/mock-test/${mock.id}`}
      listLabel={mock.title}
    />
  );
}
