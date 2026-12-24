import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Lock,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import {
  clearVerifiedModelPaperLead,
  maskIndianMobile,
  readVerifiedModelPaperLead,
  trackModelPaperDownload,
  type ModelPaperLeadAction,
  type VerifiedModelPaperLead,
} from '../api/model-paper-lead-api';
import {
  ALL_SUBJECT_MODEL_PAPERS_2027,
  type SubjectModelPaperSeo,
  type SubjectPdfLink,
} from '../data/model-paper-subjects';
import { absoluteUrl, PRODUCT_IMAGE_URL, serializeJsonLd, SITE_NAME, SITE_URL } from '../seo';
import { Footer } from './Footer';
import {
  ModelPaperLeadModal,
  type SelectedModelPaperTarget,
} from './ModelPaperLeadModal';
import { SideNav } from './SideNav';

const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.prepmagic.app';

const F = {
  cta: '#0F8F84',
  heading: '#1B2A4A',
  body: '#444444',
  muted: '#64748B',
  border: '#E2E8F0',
} as const;

function upsertMeta(
  selector: string,
  create: () => HTMLMetaElement | HTMLLinkElement,
  value: string,
) {
  let element = document.head.querySelector(selector) as
    | HTMLMetaElement
    | HTMLLinkElement
    | null;
  if (!element) {
    element = create();
    document.head.appendChild(element);
  }
  if (element instanceof HTMLMetaElement) element.content = value;
  else element.href = value;
}

export function SubjectModelPaper2027Page({ item }: { item: SubjectModelPaperSeo }) {
  const [verifiedLead, setVerifiedLead] = useState<VerifiedModelPaperLead | null>(null);
  const [modalTarget, setModalTarget] = useState<SelectedModelPaperTarget | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [downloadNotice, setDownloadNotice] = useState('');

  const boardFull = item.board === 'BSEB' ? 'Bihar Board (BSEB)' : 'CBSE';
  const canonical = absoluteUrl(item.path);
  const seoTitle =
    item.board === 'BSEB'
      ? `${item.board} Class ${item.classLevel} ${item.subject} Model Paper 2027 PDF | AI-Powered | ${SITE_NAME}`
      : `CBSE Class ${item.classLevel} ${item.subject} Model Paper 2027 | AI-Powered Sample Paper | ${SITE_NAME}`;
  const seoDesc =
    item.pdfs.length > 0
      ? `Download ${boardFull} Class ${item.classLevel} ${item.subject} (${item.subjectHi}) Model Paper 2027 PDF in Hindi & English medium. ${item.marks} marks, ${item.duration}, ${item.pattern}. AI-powered exam prediction & mock tests on ${SITE_NAME}.`
      : `Prepare for ${boardFull} Class ${item.classLevel} ${item.subject} Model Paper 2027 with AI-powered sample papers, repeated questions, mock tests, and analytics on ${SITE_NAME}. ${item.marks} marks, ${item.duration}.`;

  useEffect(() => {
    setVerifiedLead(readVerifiedModelPaperLead());
  }, []);

  useEffect(() => {
    document.title = seoTitle;
    upsertMeta('meta[name="description"]', () => {
      const tag = document.createElement('meta');
      tag.name = 'description';
      return tag;
    }, seoDesc);
    upsertMeta('meta[name="robots"]', () => {
      const tag = document.createElement('meta');
      tag.name = 'robots';
      return tag;
    }, 'index, follow');
    upsertMeta('link[rel="canonical"]', () => {
      const tag = document.createElement('link');
      tag.rel = 'canonical';
      return tag;
    }, canonical);
    upsertMeta('meta[property="og:type"]', () => {
      const tag = document.createElement('meta');
      tag.setAttribute('property', 'og:type');
      return tag;
    }, 'article');
    upsertMeta('meta[property="og:site_name"]', () => {
      const tag = document.createElement('meta');
      tag.setAttribute('property', 'og:site_name');
      return tag;
    }, SITE_NAME);
    upsertMeta('meta[property="og:title"]', () => {
      const tag = document.createElement('meta');
      tag.setAttribute('property', 'og:title');
      return tag;
    }, seoTitle);
    upsertMeta('meta[property="og:description"]', () => {
      const tag = document.createElement('meta');
      tag.setAttribute('property', 'og:description');
      return tag;
    }, seoDesc);
    upsertMeta('meta[property="og:url"]', () => {
      const tag = document.createElement('meta');
      tag.setAttribute('property', 'og:url');
      return tag;
    }, canonical);
    upsertMeta('meta[property="og:image"]', () => {
      const tag = document.createElement('meta');
      tag.setAttribute('property', 'og:image');
      return tag;
    }, PRODUCT_IMAGE_URL);
    upsertMeta('meta[name="twitter:card"]', () => {
      const tag = document.createElement('meta');
      tag.name = 'twitter:card';
      return tag;
    }, 'summary_large_image');
    upsertMeta('meta[name="twitter:title"]', () => {
      const tag = document.createElement('meta');
      tag.name = 'twitter:title';
      return tag;
    }, seoTitle);
    upsertMeta('meta[name="twitter:description"]', () => {
      const tag = document.createElement('meta');
      tag.name = 'twitter:description';
      return tag;
    }, seoDesc);

    const parentHub = item.classLevel === '12' ? '/12th-model-paper-2027' : '/10th-model-paper-2027';
    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'LearningResource',
          '@id': `${canonical}#resource`,
          name: `${boardFull} Class ${item.classLevel} ${item.subject} Model Paper 2027`,
          description: seoDesc,
          url: canonical,
          inLanguage: item.pdfs.some((p) => p.language === 'Hindi') ? ['hi-IN', 'en-IN'] : ['en-IN'],
          educationalLevel: `Class ${item.classLevel}`,
          learningResourceType: 'Model Question Paper',
          isAccessibleForFree: item.pdfs.length > 0,
          provider: {
            '@type': 'Organization',
            '@id': `${SITE_URL}/#organization`,
            name: SITE_NAME,
            url: SITE_URL,
          },
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${canonical}#breadcrumb`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            {
              '@type': 'ListItem',
              position: 2,
              name: `${item.classLevel}th Model Paper 2027`,
              item: absoluteUrl(parentHub),
            },
            { '@type': 'ListItem', position: 3, name: `${item.board} ${item.subject}`, item: canonical },
          ],
        },
        {
          '@type': 'FAQPage',
          '@id': `${canonical}#faq`,
          mainEntity: item.faqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer },
          })),
        },
      ],
    };

    const schemaId = 'page-json-ld';
    let schema = document.getElementById(schemaId) as HTMLScriptElement | null;
    if (!schema) {
      schema = document.createElement('script');
      schema.id = schemaId;
      schema.type = 'application/ld+json';
      document.head.appendChild(schema);
    }
    schema.text = serializeJsonLd(jsonLd);
  }, [boardFull, canonical, item, seoDesc, seoTitle]);

  const sameBoardSubjects = useMemo(
    () =>
      ALL_SUBJECT_MODEL_PAPERS_2027.filter(
        (s) => s.board === item.board && s.classLevel === item.classLevel && s.path !== item.path,
      ),
    [item],
  );

  const otherBoardSameSubject = useMemo(
    () =>
      ALL_SUBJECT_MODEL_PAPERS_2027.find(
        (s) => s.board !== item.board && s.classLevel === item.classLevel && s.slug === item.slug,
      ),
    [item],
  );

  const executePdfAction = (pdf: SubjectPdfLink, action: ModelPaperLeadAction) => {
    if (action === 'download') {
      const link = document.createElement('a');
      link.href = pdf.pdfPath;
      link.download = pdf.fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setDownloadNotice(`Downloading ${item.subject} (${pdf.language}) PDF…`);
      window.setTimeout(() => setDownloadNotice(''), 4000);
      return;
    }
    window.open(pdf.pdfPath, '_blank', 'noopener,noreferrer');
  };

  const handlePdfClick = (pdf: SubjectPdfLink, action: ModelPaperLeadAction) => {
    const existingLead = readVerifiedModelPaperLead();
    if (existingLead) {
      setVerifiedLead(existingLead);
      executePdfAction(pdf, action);
      void trackModelPaperDownload({
        lead_token: existingLead.leadToken,
        class_level: item.classLevel,
        paper_id: pdf.id,
        paper_title: `${item.subject} (${pdf.language})`,
        file_name: pdf.fileName,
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
      id: pdf.id,
      code: item.code || '2027',
      subject: item.subject,
      language: pdf.language,
      fileName: pdf.fileName,
      pdfPath: pdf.pdfPath,
      classLevel: item.classLevel,
      action,
    });
    setModalOpen(true);
  };

  const handleVerified = (
    lead: VerifiedModelPaperLead,
    target: SelectedModelPaperTarget | null,
  ) => {
    setVerifiedLead(lead);
    setModalOpen(false);
    if (!target) return;
    const match = item.pdfs.find((p) => p.id === target.id);
    if (match) executePdfAction(match, target.action);
  };

  const hubHref = item.classLevel === '12' ? '/12th-model-paper-2027' : '/10th-model-paper-2027';
  const qbHref = item.classLevel === '12' ? '/class-12-question-bank' : '/class-10-question-bank';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <SideNav />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500">
          <a href="/" className="hover:text-[#0F8F84]">Home</a>
          <ChevronRight className="size-3.5" />
          <a href={hubHref} className="hover:text-[#0F8F84]">
            {item.classLevel}th Model Paper 2027
          </a>
          <ChevronRight className="size-3.5" />
          <span className="font-semibold text-[#1B2A4A]">
            {item.board} {item.subject}
          </span>
        </nav>

        {/* Hero Card */}
        <section
          className="overflow-hidden rounded-2xl border border-[#B2EAE0] bg-white shadow-sm"
        >
          <div
            className="border-b border-[#B2EAE0] px-6 py-7 sm:px-8"
            style={{
              background: 'linear-gradient(135deg, #CCFBF1 0%, #E6F7F5 55%, #FFFFFF 100%)',
            }}
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#0F8F84] shadow-xs">
                <Sparkles className="size-3.5" />
                AI-Powered Model Paper 2027
              </span>
              <span className="rounded-full bg-[#1B2A4A] px-3 py-1 text-xs font-bold text-white">
                {boardFull} · Class {item.classLevel}
              </span>
              {item.code ? (
                <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700">
                  Subject Code: {item.code}
                </span>
              ) : null}
              {item.streamLabel ? (
                <span className="rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">
                  {item.streamLabel}
                </span>
              ) : null}
            </div>

            <h1
              className="mt-4 text-2xl font-bold tracking-tight sm:text-4xl"
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                color: F.heading,
              }}
            >
              {boardFull} Class {item.classLevel} {item.subject} Model Paper 2027
            </h1>
            <p className="mt-1 text-base font-medium text-slate-600">{item.subjectHi}</p>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed sm:text-base" style={{ color: F.body }}>
              {seoDesc}
            </p>

            {/* Blueprint Stats */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-200/80 bg-white/90 px-4 py-3">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Total Marks</p>
                <p className="mt-0.5 text-lg font-bold text-[#1B2A4A]">{item.marks} Marks</p>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-white/90 px-4 py-3">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Exam Duration</p>
                <p className="mt-0.5 text-lg font-bold text-[#1B2A4A]">{item.duration}</p>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-white/90 px-4 py-3">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Question Pattern</p>
                <p className="mt-0.5 text-xs font-semibold text-[#1B2A4A] sm:text-sm">{item.pattern}</p>
              </div>
            </div>
          </div>

          <div className="px-6 py-6 sm:px-8">
            {downloadNotice ? (
              <div className="mb-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-800">
                <CheckCircle2 className="size-4 shrink-0 text-emerald-600" />
                <span>{downloadNotice}</span>
              </div>
            ) : null}

            {/* Download PDFs (BSEB) or Practice CTA (CBSE) */}
            {item.pdfs.length > 0 ? (
              <div>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-lg font-bold text-[#1B2A4A]">
                    Download {item.subject} Model Paper 2027 PDF
                  </h2>
                  {verifiedLead ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200">
                      <CheckCircle2 className="size-3.5" />
                      Verified ({maskIndianMobile(verifiedLead.mobileNumber)})
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-[#0F8F84] border border-teal-200">
                      <MessageCircle className="size-3.5 text-[#25D366]" />
                      1-Time WhatsApp Verification
                    </span>
                  )}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {item.pdfs.map((pdf) => (
                    <div
                      key={pdf.id}
                      className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#E6F7F5] text-[#0F8F84]">
                            <FileText className="size-4" />
                          </span>
                          <div>
                            <p className="text-sm font-bold text-[#1B2A4A]">
                              {item.subject} ({pdf.language})
                            </p>
                            <p className="text-xs text-slate-500">
                              {pdf.language} Medium · {item.marks} Marks
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handlePdfClick(pdf, 'view')}
                          className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                        >
                          <ExternalLink className="size-3.5" />
                          View PDF
                        </button>
                        <button
                          type="button"
                          onClick={() => handlePdfClick(pdf, 'download')}
                          className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg px-3 text-xs font-bold text-white transition hover:opacity-95"
                          style={{ backgroundColor: F.cta }}
                        >
                          {verifiedLead ? <Download className="size-3.5" /> : <Lock className="size-3.5" />}
                          Download PDF
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-teal-200 bg-[#F4FBF9] p-5">
                <h2 className="text-lg font-bold text-[#1B2A4A]">
                  Practice CBSE Class {item.classLevel} {item.subject} AI-Powered Model Papers 2027
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Access chapter-wise previous year questions, AI-predicted repeated questions, timed mock tests, and detailed performance analysis on the Prepmagic app.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={PLAY_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#0F8F84] px-5 text-sm font-bold text-white transition hover:bg-[#0C7A70]"
                  >
                    Open Prepmagic App
                    <ArrowRight className="size-4" />
                  </a>
                  <a
                    href={qbHref}
                    className="inline-flex h-10 items-center gap-2 rounded-lg border border-teal-300 bg-white px-5 text-sm font-bold text-[#0F8F84] transition hover:bg-teal-50"
                  >
                    Class {item.classLevel} Question Bank 2027
                  </a>
                </div>
              </div>
            )}

            {/* Highlights */}
            <div className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {item.highlights.map((h) => (
                <div
                  key={h}
                  className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700"
                >
                  <CheckCircle2 className="size-4 shrink-0 text-[#0F8F84]" />
                  <span>{h}</span>
                </div>
              ))}
            </div>

            {otherBoardSameSubject ? (
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs sm:text-sm">
                <span className="text-slate-600">
                  Looking for <strong>{otherBoardSameSubject.board} Class {item.classLevel} {otherBoardSameSubject.subject}</strong> Model Paper 2027?
                </span>
                <a
                  href={otherBoardSameSubject.path}
                  className="font-bold text-[#0F8F84] hover:underline"
                >
                  View {otherBoardSameSubject.board} Paper →
                </a>
              </div>
            ) : null}
          </div>
        </section>

        {/* FAQs */}
        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2
            className="text-xl font-bold text-[#1B2A4A] sm:text-2xl"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Frequently Asked Questions
          </h2>
          <div className="mt-4 space-y-4">
            {item.faqs.map((faq) => (
              <div key={faq.question} className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                <h3 className="text-sm font-bold text-[#1B2A4A]">{faq.question}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* All Related Subjects Grid */}
        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-[#1B2A4A]">
              All {item.board} Class {item.classLevel} Model Paper 2027 Subjects
            </h2>
            <a href={hubHref} className="text-xs font-bold text-[#0F8F84] hover:underline">
              View All Papers →
            </a>
          </div>
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {sameBoardSubjects.map((s) => (
              <a
                key={s.path}
                href={s.path}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-[#0F8F84]/50 hover:bg-teal-50/40 hover:text-[#0F8F84]"
              >
                <span className="truncate">
                  {s.subject}
                </span>
                <ChevronRight className="size-3.5 shrink-0 opacity-60" />
              </a>
            ))}
          </div>
        </section>
      </main>

      <ModelPaperLeadModal
        target={modalTarget}
        defaultClassLevel={item.classLevel}
        open={modalOpen}
        onOpenChange={setModalOpen}
        onVerified={handleVerified}
      />

      <Footer />
    </div>
  );
}
