import Breadcrumbs from "@/components/Breadcrumbs";
import MockProgress from "@/components/MockProgress";
import { mocks, getMock } from "@/lib/exams";
import { pageMetadata } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => mocks.map(({ id }) => ({ id }));

export const generateMetadata = async ({ params }) => {
  const mock = getMock((await params).id);
  if (!mock) return {};
  const topics = mock.sections.find((s) => s.skill === "reading").topics.join(", ");
  return pageMetadata({
    title: mock.title,
    description: `${mock.title} covers all four IELTS skills. Reading topics: ${topics}.`,
    path: `/mock-test/${mock.id}`,
    noindex: true,
  });
};

export default async function MockPage({ params }) {
  const mock = getMock((await params).id);
  return (
    <div className="page-wrap max-w-4xl py-8 sm:py-10">
      <Breadcrumbs trail={[{ label: "Mini mock tests", href: "/mock-test" }, { label: mock.title }]} />
      <h1 className="type-h1">{mock.title}</h1>
      <p className="type-lead mt-2">Do the sections in this order, as in the real test. Your bands appear here after each one.</p>
      <MockProgress sections={mock.sections} />
    </div>
  );
}
