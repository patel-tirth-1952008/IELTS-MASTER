import AdBanner from '@/components/AdBanner';
"use client";
import { useTestGuard } from "@/hooks/useTestGuard";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

import Breadcrumbs from "@/components/Breadcrumbs";
import ListeningTest from "@/components/ListeningTest";
import { getExamById, getExamsByType } from "@/data/sampleExams";

function Runner() {
  const params = useSearchParams();
  const id = (params.get("id") || params.get("exam")) ?? getExamsByType("listening")[0]?.id;
  const exam = getExamById(id);

  if (!exam || (exam.type || exam.kind) !== "listening") {
    return (
      <div className="warm-card p-8 text-center">
        <p className="type-h3">Exam not found.</p>
        <Link href="/listening" className="btn-primary mt-4">
          Back to listening
        </Link>
      </div>
    );
  }

  return (
    <>
      <Breadcrumbs trail={exam?.id?.includes('mock') ? [{ label: "Mock Tests", href: "/mock-test" }, { label: exam?.title || "Mock Test" }] : [{ label: "Listening", href: "/listening" }, { label: exam?.title || "Practice Test" }]} />
      <h1 className="type-h1">{exam.title}</h1>
      <p className="mb-6 mt-1 text-slate-600">{exam.description}</p>
      <ListeningTest exam={exam} />
    </>
  );
}

export default function PracticeListeningPage() {
  useTestGuard(true);
  return (
    <div className="min-h-screen bg-[#FCF9F2]">
      
      <main id="main" className="page-wrap max-w-4xl py-10">
        <Suspense fallback={<div className="skeleton h-96 rounded-2xl" />}>
          <Runner />
        </Suspense>
        <div className="max-w-7xl mx-auto px-4 my-6"><AdBanner /></div>
</main>
    </div>
  );
}
