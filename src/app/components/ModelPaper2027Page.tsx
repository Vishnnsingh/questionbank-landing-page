import { CheckCircle2, Download, ExternalLink, FileText, Lock, MessageCircle, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  clearVerifiedModelPaperLead,
  maskIndianMobile,
  readVerifiedModelPaperLead,
  trackModelPaperDownload,
  type ModelPaperLeadAction,
  type VerifiedModelPaperLead,
} from '../api/model-paper-lead-api';
import {
  BSEB_10_SUBJECTS,
  BSEB_12_SUBJECTS,
  CBSE_10_SUBJECTS,
  CBSE_12_SUBJECTS,
} from '../data/model-paper-subjects';
import { Footer } from './Footer';
import {
  ModelPaperLeadModal,
  type SelectedModelPaperTarget,
} from './ModelPaperLeadModal';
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
type StreamFilter = 'All' | 'Science' | 'Commerce' | 'Arts';
type StreamName = 'Science' | 'Commerce' | 'Arts';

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
  streams?: StreamName[];
  streamLabel?: string;
};

const MODEL_PAPERS_10_2027: ModelPaperItem[] = [
  {
    id: '10-hindi-mil',
    code: '101',
    subject: 'Hindi (MIL)',
    subjectHi: 'मातृभाषा हिन्दी',
    language: 'Hindi',
    marks: 100,
    duration: '3h 15m',
    questionsLabel: '100 MCQ + 6 Descriptive',
    fileName: '101_Hindi_MIL_2027.pdf',
    pdfPath: '/model-papers-2027/10th/101_Hindi_MIL_2027.pdf',
  },
  {
    id: '10-sanskrit-sil',
    code: '105',
    subject: 'Sanskrit (SIL)',
    subjectHi: 'संस्कृत',
    language: 'Hindi',
    marks: 100,
    duration: '3h 15m',
    questionsLabel: '100 MCQ + 5 Descriptive',
    fileName: '105_Sanskrit_SIL_2027.pdf',
    pdfPath: '/model-papers-2027/10th/105_Sanskrit_SIL_2027.pdf',
  },
  {
    id: '10-math-hi',
    code: '110',
    subject: 'Mathematics',
    subjectHi: 'गणित (हिन्दी माध्यम)',
    language: 'Hindi',
    marks: 100,
    duration: '3h 15m',
    questionsLabel: '100 MCQ + 30 Short + 8 Long',
    fileName: '110_Mathematics_Hindi_2027.pdf',
    pdfPath: '/model-papers-2027/10th/110_Mathematics_Hindi_2027.pdf',
  },
  {
    id: '10-math-en',
    code: '110',
    subject: 'Mathematics',
    subjectHi: 'Mathematics (English Medium)',
    language: 'English',
    marks: 100,
    duration: '3h 15m',
    questionsLabel: '100 MCQ + 30 Short + 8 Long',
    fileName: '110_Mathematics_English_2027.pdf',
    pdfPath: '/model-papers-2027/10th/110_Mathematics_English_2027.pdf',
  },
  {
    id: '10-science-hi',
    code: '112',
    subject: 'Science',
    subjectHi: 'विज्ञान (हिन्दी माध्यम)',
    language: 'Hindi',
    marks: 80,
    duration: '2h 45m',
    questionsLabel: '80 MCQ + 24 Short + 6 Long',
    fileName: '112_Science_Hindi_2027.pdf',
    pdfPath: '/model-papers-2027/10th/112_Science_Hindi_2027.pdf',
  },
  {
    id: '10-science-en',
    code: '112',
    subject: 'Science',
    subjectHi: 'Science (English Medium)',
    language: 'English',
    marks: 80,
    duration: '2h 45m',
    questionsLabel: '80 MCQ + 24 Short + 6 Long',
    fileName: '112_Science_English_2027.pdf',
    pdfPath: '/model-papers-2027/10th/112_Science_English_2027.pdf',
  },
  {
    id: '10-english',
    code: '113',
    subject: 'English',
    subjectHi: 'अंग्रेजी (अनिवार्य)',
    language: 'English',
    marks: 100,
    duration: '3h 15m',
    questionsLabel: '100 MCQ + 11 Descriptive',
    fileName: '113_English_2027.pdf',
    pdfPath: '/model-papers-2027/10th/113_English_2027.pdf',
  },
  {
    id: '10-sst-hi',
    code: '115',
    subject: 'Social Science',
    subjectHi: 'सामाजिक विज्ञान (हिन्दी माध्यम)',
    language: 'Hindi',
    marks: 80,
    duration: '2h 45m',
    questionsLabel: '80 MCQ + 24 Short + 8 Long',
    fileName: '115_Social_Science_Hindi_2027.pdf',
    pdfPath: '/model-papers-2027/10th/115_Social_Science_Hindi_2027.pdf',
  },
  {
    id: '10-sst-en',
    code: '115',
    subject: 'Social Science',
    subjectHi: 'Social Science (English Medium)',
    language: 'English',
    marks: 80,
    duration: '2h 45m',
    questionsLabel: '80 MCQ + 24 Short + 8 Long',
    fileName: '115_Social_Science_English_2027.pdf',
    pdfPath: '/model-papers-2027/10th/115_Social_Science_English_2027.pdf',
  },
];

const MODEL_PAPERS_12_2027: ModelPaperItem[] = [
  {
    id: '12-en-105',
    code: '105',
    subject: 'English (Compulsory)',
    subjectHi: 'अंग्रेजी (अनिवार्य)',
    language: 'English',
    marks: 100,
    duration: '3h 15m',
    questionsLabel: '100 MCQ + 7 Descriptive',
    fileName: '105_English_Compulsory_2027.pdf',
    pdfPath: '/model-papers-2027/12th/105_English_Compulsory_2027.pdf',
    streams: ['Science', 'Commerce', 'Arts'],
    streamLabel: 'All Streams',
  },
  {
    id: '12-hi-106',
    code: '106',
    subject: 'Hindi (Compulsory)',
    subjectHi: 'हिन्दी (अनिवार्य)',
    language: 'Hindi',
    marks: 100,
    duration: '3h 15m',
    questionsLabel: '100 MCQ + 6 Descriptive',
    fileName: '106_Hindi_Compulsory_2027.pdf',
    pdfPath: '/model-papers-2027/12th/106_Hindi_Compulsory_2027.pdf',
    streams: ['Science', 'Commerce', 'Arts'],
    streamLabel: 'All Streams',
  },
  // Science
  ...([
    ['117', 'Physics', 'भौतिक विज्ञान', 70, '70 MCQ + 20 Short + 6 Long', ['Science'], 'Science'],
    ['118', 'Chemistry', 'रसायन विज्ञान', 70, '70 MCQ + 20 Short + 6 Long', ['Science'], 'Science'],
    ['119', 'Biology', 'जीव विज्ञान', 70, '70 MCQ + 20 Short + 6 Long', ['Science'], 'Science'],
    ['121', 'Mathematics', 'गणित', 100, '100 MCQ + 30 Short + 8 Long', ['Science', 'Commerce'], 'Science / Commerce'],
    // Commerce
    ['217', 'Business Studies', 'व्यवसाय अध्ययन', 100, '100 MCQ + 30 Short + 8 Long', ['Commerce'], 'Commerce'],
    ['218', 'Entrepreneurship', 'उद्यमिता', 70, '70 MCQ + 20 Short + 6 Long', ['Commerce'], 'Commerce'],
    ['220', 'Accountancy', 'लेखाशास्त्र', 100, '100 MCQ + 30 Short + 8 Long', ['Commerce'], 'Commerce'],
    // Arts (+ Economics shared with Commerce)
    ['219', 'Economics', 'अर्थशास्त्र', 100, '100 MCQ + 30 Short + 8 Long', ['Arts', 'Commerce'], 'Arts / Commerce'],
    ['319', 'Home Science', 'गृह विज्ञान', 70, '70 MCQ + 20 Short + 6 Long', ['Arts'], 'Arts'],
    ['320', 'Philosophy', 'दर्शनशास्त्र', 100, '100 MCQ + 30 Short + 8 Long', ['Arts'], 'Arts'],
    ['321', 'History', 'इतिहास', 100, '100 MCQ + 30 Short + 8 Long', ['Arts'], 'Arts'],
    ['322', 'Political Science', 'राजनीतिक विज्ञान', 100, '100 MCQ + 30 Short + 8 Long', ['Arts'], 'Arts'],
    ['323', 'Geography', 'भूगोल', 70, '70 MCQ + 20 Short + 6 Long', ['Arts'], 'Arts'],
    ['324', 'Psychology', 'मनोविज्ञान', 70, '70 MCQ + 20 Short + 6 Long', ['Arts'], 'Arts'],
    ['325', 'Sociology', 'समाजशास्त्र', 100, '100 MCQ + 30 Short + 8 Long', ['Arts'], 'Arts'],
  ] as const).flatMap(([code, subject, subjectHi, marks, questionsLabel, streams, streamLabel]) =>
    (['Hindi', 'English'] as const).map((language) => {
      const slug = subject.replace(/\s+/g, '_');
      const fileName = `${code}_${slug}_${language}_2027.pdf`;
      return {
        id: `12-${code}-${language.toLowerCase()}`,
        code,
        subject,
        subjectHi: `${subjectHi} (${language === 'Hindi' ? 'हिन्दी माध्यम' : 'English Medium'})`,
        language,
        marks,
        duration: '3h 15m',
        questionsLabel,
        fileName,
        pdfPath: `/model-papers-2027/12th/${fileName}`,
        streams: [...streams],
        streamLabel,
      };
    }),
  ),
];

const MEDIUM_FILTERS: MediumFilter[] = ['All', 'Hindi', 'English'];
const STREAM_FILTERS: StreamFilter[] = ['All', 'Science', 'Commerce', 'Arts'];

export function ModelPaper2027Page({ classLevel = '10' }: { classLevel?: '10' | '12' }) {
  const [medium, setMedium] = useState<MediumFilter>('All');
  const [stream, setStream] = useState<StreamFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [verifiedLead, setVerifiedLead] = useState<VerifiedModelPaperLead | null>(null);
  const [modalTarget, setModalTarget] = useState<SelectedModelPaperTarget | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [fallbackOpenPaper, setFallbackOpenPaper] = useState<ModelPaperItem | null>(null);
  const [downloadNotice, setDownloadNotice] = useState('');

  useEffect(() => {
    setVerifiedLead(readVerifiedModelPaperLead());
  }, []);

  const isClass12 = classLevel === '12';
  const basePapers = isClass12 ? MODEL_PAPERS_12_2027 : MODEL_PAPERS_10_2027;

  const visiblePapers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return basePapers.filter((p) => {
      if (medium !== 'All' && p.language !== medium) return false;
      if (isClass12 && stream !== 'All' && !(p.streams || []).includes(stream)) return false;
      if (
        q &&
        !p.subject.toLowerCase().includes(q) &&
        !p.subjectHi.toLowerCase().includes(q) &&
        !p.code.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [basePapers, medium, stream, isClass12, searchQuery]);

  const executePaperAction = (paper: ModelPaperItem, action: ModelPaperLeadAction) => {
    setFallbackOpenPaper(null);
    if (action === 'download') {
      const link = document.createElement('a');
      link.href = paper.pdfPath;
      link.download = paper.fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setDownloadNotice(`Downloading ${paper.subject} (${paper.language}) PDF…`);
      window.setTimeout(() => setDownloadNotice(''), 4000);
      return;
    }
    const opened = window.open(paper.pdfPath, '_blank', 'noopener,noreferrer');
    if (!opened) {
      setFallbackOpenPaper(paper);
    }
  };

  const handlePaperAction = (paper: ModelPaperItem, action: ModelPaperLeadAction) => {
    const existingLead = readVerifiedModelPaperLead();
    if (existingLead) {
      setVerifiedLead(existingLead);
      executePaperAction(paper, action);
      void trackModelPaperDownload({
        lead_token: existingLead.leadToken,
        class_level: classLevel,
        paper_id: paper.id,
        paper_title: `${paper.subject} (${paper.language})`,
        file_name: paper.fileName,
        action_type: action,
      }).then((res) => {
        if (res.unauthorized) {
          clearVerifiedModelPaperLead();
          setVerifiedLead(null);
        }
      });
      return;
    }

    setModalTarget({
      id: paper.id,
      code: paper.code,
      subject: paper.subject,
      language: paper.language,
      fileName: paper.fileName,
      pdfPath: paper.pdfPath,
      classLevel,
      action,
    });
    setModalOpen(true);
  };

  const handleLeadVerified = (
    lead: VerifiedModelPaperLead,
    target: SelectedModelPaperTarget | null,
  ) => {
    setVerifiedLead(lead);
    setModalOpen(false);
    if (!target) {
      setDownloadNotice('WhatsApp verified! Click any Model Paper to download instantly.');
      window.setTimeout(() => setDownloadNotice(''), 5000);
      return;
    }
    const matchingPaper =
      basePapers.find((p) => p.id === target.id) || {
        id: target.id,
        code: target.code,
        subject: target.subject,
        subjectHi: target.subject,
        language: (target.language === 'Hindi' ? 'Hindi' : 'English') as 'Hindi' | 'English',
        marks: 100,
        duration: '3h 15m',
        questionsLabel: '',
        fileName: target.fileName,
        pdfPath: target.pdfPath,
      };
    executePaperAction(matchingPaper, target.action);
  };

  return (
    <>
      <SEO page={isClass12 ? 'modelPaper2027Class12' : 'modelPaper2027Class10'} />
      <div className="min-h-screen bg-white text-slate-900">
        <SideNav />

        <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <header className="border-b border-slate-200 pb-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span
                className="inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold"
                style={{
                  borderColor: '#C7D0E6',
                  color: F.cta,
                  fontFamily: "'DM Sans', system-ui, sans-serif",
                }}
              >
                {isClass12 ? 'BSEB Intermediate · 2026-27 (2027 Pattern)' : 'BSEB Matric · 2026-27 (2027 Pattern)'}
              </span>

              <div className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1">
                <a
                  href="/10th-model-paper-2027"
                  className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
                    !isClass12 ? 'bg-[#0F8F84] text-white' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Class 10th
                </a>
                <a
                  href="/12th-model-paper-2027"
                  className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
                    isClass12 ? 'bg-[#0F8F84] text-white' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Class 12th
                </a>
                <a
                  href={isClass12 ? '/class-12-question-bank' : '/class-10-question-bank'}
                  className="rounded-lg px-3 py-1 text-xs font-semibold text-slate-600 transition hover:bg-white hover:text-[#0F8F84]"
                >
                  {isClass12 ? '12th Question Bank 2027' : '10th Question Bank 2027'}
                </a>
              </div>
            </div>

            <h1
              className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl"
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                color: F.heading,
              }}
            >
              {isClass12 ? '12th Model Paper 2027' : '10th Model Paper 2027'}
            </h1>

            <p
              className="mt-3 max-w-2xl text-base leading-relaxed"
              style={{
                fontFamily: "'DM Sans', system-ui, sans-serif",
                color: F.body,
              }}
            >
              {isClass12
                ? 'Download Bihar Board (BSEB) Class 12 Science, Commerce & Arts model question papers for 2027 in clean, print-ready PDF format.'
                : 'Download Bihar Board (BSEB) Class 10 model question papers for 2027 in clean, print-ready PDF format.'}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#B2EAE0] bg-gradient-to-r from-[#F4FBF9] via-[#E6F7F5]/70 to-[#F4FBF9] px-4 py-3.5 text-xs sm:text-sm">
              {verifiedLead ? (
                <>
                  <div className="flex items-center gap-2.5 font-medium text-[#1B2A4A]">
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                      <CheckCircle2 className="size-4" />
                    </span>
                    <span>
                      WhatsApp verified as <strong>{verifiedLead.name}</strong> ({maskIndianMobile(verifiedLead.mobileNumber)}) — All 10th &amp; 12th Model Paper downloads unlocked.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      clearVerifiedModelPaperLead();
                      setVerifiedLead(null);
                    }}
                    className="font-bold text-[#0F8F84] hover:underline"
                  >
                    Switch number
                  </button>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-2.5 font-medium text-[#1B2A4A]">
                    <img
                      src="/iconb.png"
                      alt="PrepMagic"
                      className="size-8 shrink-0 rounded-lg bg-white p-0.5 object-contain shadow-xs"
                      width={32}
                      height={32}
                    />
                    <span>
                      Verify once with your <strong>Name</strong> &amp; <strong>WhatsApp number</strong> to unlock all 10th &amp; 12th Model Paper 2027 PDFs free.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setModalTarget(null);
                      setModalOpen(true);
                    }}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-[10px] bg-[#0F8F84] px-3.5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-[#0C7A70]"
                  >
                    <MessageCircle className="size-3.5" />
                    Verify on WhatsApp
                  </button>
                </>
              )}
            </div>

            {downloadNotice ? (
              <div className="mt-3 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-800">
                <CheckCircle2 className="size-4 shrink-0 text-emerald-600" />
                <span>{downloadNotice}</span>
              </div>
            ) : null}

            {fallbackOpenPaper ? (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-700">
                <span>
                  Your browser blocked the new tab popup for <strong>{fallbackOpenPaper.subject}</strong>.
                </span>
                <a
                  href={fallbackOpenPaper.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#0F8F84] underline"
                >
                  Open PDF Now
                </a>
              </div>
            ) : null}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="relative min-w-[220px] flex-1 sm:max-w-xs">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search subject or code (e.g. Maths, 110)…"
                  className="h-9 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#0F8F84] focus:ring-2 focus:ring-[#0F8F84]/15"
                />
              </div>
              {isClass12 ? (
                <div className="flex flex-wrap items-center gap-2">
                  {STREAM_FILTERS.map((item) => {
                    const active = stream === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setStream(item)}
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
                        {item === 'All' ? `All Streams (${basePapers.length})` : item}
                      </button>
                    );
                  })}
                </div>
              ) : null}

              <div className="flex flex-wrap items-center gap-2">
                {MEDIUM_FILTERS.map((item) => {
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
                          ? { backgroundColor: isClass12 ? F.heading : F.cta, fontFamily: "'Inter', system-ui, sans-serif" }
                          : { fontFamily: "'Inter', system-ui, sans-serif" }
                      }
                    >
                      {item === 'All'
                        ? isClass12
                          ? 'All Mediums'
                          : `All (${basePapers.length})`
                        : `${item} Medium`}
                    </button>
                  );
                })}
              </div>
            </div>
          </header>

          <section
            aria-label={`Downloadable Class ${classLevel} Model Papers 2027`}
            className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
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
                      {paper.streamLabel ? ` · ${paper.streamLabel}` : ''}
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

                  <p className="mt-4 text-xs leading-relaxed" style={{ color: F.muted }}>
                    {paper.marks} Marks · {paper.duration}
                    <br />
                    {paper.questionsLabel}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => handlePaperAction(paper, 'view')}
                    className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    <ExternalLink className="size-3.5" />
                    View
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePaperAction(paper, 'download')}
                    className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg px-3 text-xs font-bold text-white transition hover:opacity-95"
                    style={{ backgroundColor: F.cta }}
                  >
                    {verifiedLead ? <Download className="size-3.5" /> : <Lock className="size-3.5" />}
                    Download
                  </button>
                </div>
              </article>
            ))}
          </section>

          {/* Subject-wise SEO Internal Links (BSEB + CBSE) */}
          <section className="mt-14 space-y-6 border-t border-slate-200 pt-10">
            <div>
              <h2
                className="text-xl font-bold sm:text-2xl"
                style={{ fontFamily: "'Playfair Display', Georgia, serif", color: F.heading }}
              >
                BSEB Class {classLevel} Subject-Wise Model Paper 2027 (Hindi &amp; English)
              </h2>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {(isClass12 ? BSEB_12_SUBJECTS : BSEB_10_SUBJECTS).map((s) => (
                  <a
                    key={s.path}
                    href={s.path}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-[#0F8F84]/50 hover:bg-teal-50/40 hover:text-[#0F8F84]"
                  >
                    BSEB {classLevel}th {s.subject} Model Paper 2027
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h2
                className="text-xl font-bold sm:text-2xl"
                style={{ fontFamily: "'Playfair Display', Georgia, serif", color: F.heading }}
              >
                CBSE Class {classLevel} Subject-Wise Model Paper 2027 (AI-Powered)
              </h2>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {(isClass12 ? CBSE_12_SUBJECTS : CBSE_10_SUBJECTS).map((s) => (
                  <a
                    key={s.path}
                    href={s.path}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-[#0F8F84]/50 hover:bg-teal-50/40 hover:text-[#0F8F84]"
                  >
                    CBSE {classLevel}th {s.subject} Model Paper 2027
                  </a>
                ))}
              </div>
            </div>
          </section>
        </main>

        <ModelPaperLeadModal
          target={modalTarget}
          defaultClassLevel={classLevel}
          open={modalOpen}
          onOpenChange={setModalOpen}
          onVerified={handleLeadVerified}
        />

        <Footer />
      </div>
    </>
  );
}
