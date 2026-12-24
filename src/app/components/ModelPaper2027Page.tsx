import { Download, ExternalLink, FileText } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Footer } from './Footer';
import { SEO } from './SEO';
import { SideNav } from './SideNav';

const F = {
  cta: '#0F8F84',
  heading: '#1B2A4A',
  body: '#444444',
  muted: '#64748B',
  border: '#E2E8F0',
} as const;

type MediumFilter = 'All' | 'Hindi' | 'English';

type ModelPaperItem = {
  id: string;
  code: string;
  subject: string;
  subjectHi: string;
  language: 'Hindi' | 'English';
  marks: number;
  duration: string;
  questionsLabel: string;
  fileName: string;
  pdfPath: string;
};

const MODEL_PAPERS_2027: ModelPaperItem[] = [
  {
    id: 'hindi-mil',
    code: '101',
    subject: 'Hindi (MIL)',
    subjectHi: 'मातृभाषा हिन्दी',
    language: 'Hindi',
    marks: 100,
    duration: '3h 15m',
    questionsLabel: '100 MCQ + 6 Descriptive',
    fileName: '101_Hindi_MIL_2027.pdf',
    pdfPath: '/model-papers-2027/101_Hindi_MIL_2027.pdf',
  },
  {
    id: 'sanskrit-sil',
    code: '105',
    subject: 'Sanskrit (SIL)',
    subjectHi: 'संस्कृत',
    language: 'Hindi',
    marks: 100,
    duration: '3h 15m',
    questionsLabel: '100 MCQ + 5 Descriptive',
    fileName: '105_Sanskrit_SIL_2027.pdf',
    pdfPath: '/model-papers-2027/105_Sanskrit_SIL_2027.pdf',
  },
  {
    id: 'math-hi',
    code: '110',
    subject: 'Mathematics',
    subjectHi: 'गणित (हिन्दी माध्यम)',
    language: 'Hindi',
    marks: 100,
    duration: '3h 15m',
    questionsLabel: '100 MCQ + 30 Short + 8 Long',
    fileName: '110_Mathematics_Hindi_2027.pdf',
    pdfPath: '/model-papers-2027/110_Mathematics_Hindi_2027.pdf',
  },
  {
    id: 'math-en',
    code: '110',
    subject: 'Mathematics',
    subjectHi: 'Mathematics (English Medium)',
    language: 'English',
    marks: 100,
    duration: '3h 15m',
    questionsLabel: '100 MCQ + 30 Short + 8 Long',
    fileName: '110_Mathematics_English_2027.pdf',
    pdfPath: '/model-papers-2027/110_Mathematics_English_2027.pdf',
  },
  {
    id: 'science-hi',
    code: '112',
    subject: 'Science',
    subjectHi: 'विज्ञान (हिन्दी माध्यम)',
    language: 'Hindi',
    marks: 80,
    duration: '2h 45m',
    questionsLabel: '80 MCQ + 24 Short + 6 Long',
    fileName: '112_Science_Hindi_2027.pdf',
    pdfPath: '/model-papers-2027/112_Science_Hindi_2027.pdf',
  },
  {
    id: 'science-en',
    code: '112',
    subject: 'Science',
    subjectHi: 'Science (English Medium)',
    language: 'English',
    marks: 80,
    duration: '2h 45m',
    questionsLabel: '80 MCQ + 24 Short + 6 Long',
    fileName: '112_Science_English_2027.pdf',
    pdfPath: '/model-papers-2027/112_Science_English_2027.pdf',
  },
  {
    id: 'english',
    code: '113',
    subject: 'English',
    subjectHi: 'अंग्रेजी (अनिवार्य)',
    language: 'English',
    marks: 100,
    duration: '3h 15m',
    questionsLabel: '100 MCQ + 11 Descriptive',
    fileName: '113_English_2027.pdf',
    pdfPath: '/model-papers-2027/113_English_2027.pdf',
  },
  {
    id: 'sst-hi',
    code: '115',
    subject: 'Social Science',
    subjectHi: 'सामाजिक विज्ञान (हिन्दी माध्यम)',
    language: 'Hindi',
    marks: 80,
    duration: '2h 45m',
    questionsLabel: '80 MCQ + 24 Short + 8 Long',
    fileName: '115_Social_Science_Hindi_2027.pdf',
    pdfPath: '/model-papers-2027/115_Social_Science_Hindi_2027.pdf',
  },
  {
    id: 'sst-en',
    code: '115',
    subject: 'Social Science',
    subjectHi: 'Social Science (English Medium)',
    language: 'English',
    marks: 80,
    duration: '2h 45m',
    questionsLabel: '80 MCQ + 24 Short + 8 Long',
    fileName: '115_Social_Science_English_2027.pdf',
    pdfPath: '/model-papers-2027/115_Social_Science_English_2027.pdf',
  },
];

const FILTERS: MediumFilter[] = ['All', 'Hindi', 'English'];

export function ModelPaper2027Page() {
  const [medium, setMedium] = useState<MediumFilter>('All');

  const visiblePapers = useMemo(() => {
    if (medium === 'All') return MODEL_PAPERS_2027;
    return MODEL_PAPERS_2027.filter((p) => p.language === medium);
  }, [medium]);

  return (
    <>
      <SEO page="modelPaper2027Class10" />
      <div className="min-h-screen bg-white text-slate-900">
        <SideNav />

        <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <header className="border-b border-slate-200 pb-8">
            <span
              className="inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold"
              style={{
                borderColor: '#C7D0E6',
                color: F.cta,
                fontFamily: "'DM Sans', system-ui, sans-serif",
              }}
            >
              BSEB Matric · 2027 Pattern
            </span>

            <h1
              className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl"
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                color: F.heading,
              }}
            >
              10th Model Paper 2027
            </h1>

            <p
              className="mt-3 max-w-2xl text-base leading-relaxed"
              style={{
                fontFamily: "'DM Sans', system-ui, sans-serif",
                color: F.body,
              }}
            >
              Download Bihar Board (BSEB) Class 10 model question papers for 2027 in clean,
              print-ready PDF format.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              {FILTERS.map((item) => {
                const active = medium === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setMedium(item)}
                    className={`rounded-lg px-3.5 py-1.5 text-sm font-semibold transition ${
                      active
                        ? 'text-white'
                        : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
                    }`}
                    style={
                      active
                        ? { backgroundColor: F.cta, fontFamily: "'Inter', system-ui, sans-serif" }
                        : { fontFamily: "'Inter', system-ui, sans-serif" }
                    }
                  >
                    {item === 'All' ? `All (${MODEL_PAPERS_2027.length})` : `${item} Medium`}
                  </button>
                );
              })}
            </div>
          </header>

          <section aria-label="Downloadable Class 10 Model Papers 2027" className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visiblePapers.map((paper) => (
              <article
                key={paper.id}
                className="flex flex-col justify-between rounded-xl border bg-white p-5 transition hover:border-teal-600/40"
                style={{ borderColor: F.border }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                      <FileText className="size-3.5" style={{ color: F.cta }} />
                      Code {paper.code}
                    </span>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
                      {paper.language}
                    </span>
                  </div>

                  <h2
                    className="mt-3 text-lg font-bold leading-snug"
                    style={{
                      fontFamily: "'Inter', system-ui, sans-serif",
                      color: F.heading,
                    }}
                  >
                    {paper.subject}
                  </h2>
                  <p className="mt-0.5 text-sm text-slate-500">{paper.subjectHi}</p>

                  <p
                    className="mt-4 text-xs leading-relaxed"
                    style={{ color: F.muted }}
                  >
                    {paper.marks} Marks · {paper.duration}
                    <br />
                    {paper.questionsLabel}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4">
                  <a
                    href={paper.pdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    <ExternalLink className="size-3.5" />
                    View
                  </a>
                  <a
                    href={paper.pdfPath}
                    download={paper.fileName}
                    className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg px-3 text-xs font-bold text-white transition hover:opacity-95"
                    style={{ backgroundColor: F.cta }}
                  >
                    <Download className="size-3.5" />
                    Download
                  </a>
                </div>
              </article>
            ))}
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}
