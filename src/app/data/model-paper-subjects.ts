export type SubjectBoard = 'BSEB' | 'CBSE';
export type SubjectClass = '10' | '12';

export type SubjectPdfLink = {
  id: string;
  language: 'Hindi' | 'English';
  fileName: string;
  pdfPath: string;
};

export type SubjectModelPaperSeo = {
  path: string;
  slug: string;
  board: SubjectBoard;
  classLevel: SubjectClass;
  subject: string;
  subjectHi: string;
  code?: string;
  streams?: ('Science' | 'Commerce' | 'Arts')[];
  streamLabel?: string;
  marks: number;
  duration: string;
  pattern: string;
  highlights: string[];
  faqs: { question: string; answer: string }[];
  pdfs: SubjectPdfLink[];
};

const makeBseb10Pdf = (
  id: string,
  language: 'Hindi' | 'English',
  fileName: string,
): SubjectPdfLink => ({
  id,
  language,
  fileName,
  pdfPath: `/model-papers-2027/10th/${fileName}`,
});

const makeBseb12Pdf = (
  id: string,
  language: 'Hindi' | 'English',
  fileName: string,
): SubjectPdfLink => ({
  id,
  language,
  fileName,
  pdfPath: `/model-papers-2027/12th/${fileName}`,
});

function buildFaqs(
  board: SubjectBoard,
  classLevel: SubjectClass,
  subject: string,
  marks: number,
  duration: string,
  hasPdf: boolean,
): { question: string; answer: string }[] {
  const boardFull = board === 'BSEB' ? 'Bihar Board (BSEB)' : 'CBSE';
  return [
    {
      question: `Where can I get ${boardFull} Class ${classLevel} ${subject} Model Paper 2027?`,
      answer: hasPdf
        ? `You can download the free ${boardFull} Class ${classLevel} ${subject} Model Paper 2027 PDF on Prepmagic with one-time WhatsApp verification, and also practice chapter-wise questions with AI-powered exam insights on the Prepmagic app.`
        : `You can prepare for ${boardFull} Class ${classLevel} ${subject} 2027 board exams with AI-powered model paper practice, previous year questions, mock tests, and chapter-wise analytics on Prepmagic.`,
    },
    {
      question: `What is the exam pattern and marks for ${boardFull} Class ${classLevel} ${subject} 2027?`,
      answer: `The ${boardFull} Class ${classLevel} ${subject} theory paper is designed for ${marks} marks with a duration of ${duration}. Regular timed practice with model papers and repeated questions helps improve speed and accuracy.`,
    },
    {
      question: `Why is Prepmagic a helpful AI-powered model paper app for ${subject}?`,
      answer: `Prepmagic combines ${boardFull} previous year questions, AI exam prediction for repeated topics, timed mock tests, and weak-chapter performance analysis so Class ${classLevel} students can focus on high-priority ${subject} chapters first.`,
    },
  ];
}

// ─── BSEB Class 10 (Matric) 2027 — 6 Subjects (9 PDFs) ───────────────────────
const BSEB_10_SUBJECTS: SubjectModelPaperSeo[] = [
  {
    path: '/bseb-10th-hindi-model-paper-2027',
    slug: 'hindi',
    board: 'BSEB',
    classLevel: '10',
    subject: 'Hindi (MIL)',
    subjectHi: 'मातृभाषा हिन्दी',
    code: '101',
    marks: 100,
    duration: '3h 15m',
    pattern: '100 Objective MCQ + 6 Descriptive Questions',
    highlights: ['Gadya & Padya Khand', 'Vyakaran & Rachna', 'OMR Objective Practice', 'AI Repeated Questions'],
    pdfs: [makeBseb10Pdf('10-hindi-mil', 'Hindi', '101_Hindi_MIL_2027.pdf')],
    faqs: buildFaqs('BSEB', '10', 'Hindi', 100, '3h 15m', true),
  },
  {
    path: '/bseb-10th-sanskrit-model-paper-2027',
    slug: 'sanskrit',
    board: 'BSEB',
    classLevel: '10',
    subject: 'Sanskrit (SIL)',
    subjectHi: 'संस्कृत',
    code: '105',
    marks: 100,
    duration: '3h 15m',
    pattern: '100 Objective MCQ + 5 Descriptive Questions',
    highlights: ['Piyusham Chapters', 'Sandhi, Samas & Pratyay', 'Anuvad & Patra Lekhan', 'AI Exam Prediction'],
    pdfs: [makeBseb10Pdf('10-sanskrit-sil', 'Hindi', '105_Sanskrit_SIL_2027.pdf')],
    faqs: buildFaqs('BSEB', '10', 'Sanskrit', 100, '3h 15m', true),
  },
  {
    path: '/bseb-10th-mathematics-model-paper-2027',
    slug: 'mathematics',
    board: 'BSEB',
    classLevel: '10',
    subject: 'Mathematics',
    subjectHi: 'गणित',
    code: '110',
    marks: 100,
    duration: '3h 15m',
    pattern: '100 Objective MCQ + 30 Short + 8 Long Questions',
    highlights: ['Trigonometry & Geometry', 'Quadratic Equations & AP', 'Statistics & Probability', 'Hindi & English Medium PDFs'],
    pdfs: [
      makeBseb10Pdf('10-math-hi', 'Hindi', '110_Mathematics_Hindi_2027.pdf'),
      makeBseb10Pdf('10-math-en', 'English', '110_Mathematics_English_2027.pdf'),
    ],
    faqs: buildFaqs('BSEB', '10', 'Mathematics', 100, '3h 15m', true),
  },
  {
    path: '/bseb-10th-science-model-paper-2027',
    slug: 'science',
    board: 'BSEB',
    classLevel: '10',
    subject: 'Science',
    subjectHi: 'विज्ञान',
    code: '112',
    marks: 80,
    duration: '2h 45m',
    pattern: '80 Objective MCQ + 24 Short + 6 Long Questions',
    highlights: ['Physics (Light, Electricity)', 'Chemistry (Reactions, Acids)', 'Biology (Life Processes)', 'Hindi & English Medium PDFs'],
    pdfs: [
      makeBseb10Pdf('10-science-hi', 'Hindi', '112_Science_Hindi_2027.pdf'),
      makeBseb10Pdf('10-science-en', 'English', '112_Science_English_2027.pdf'),
    ],
    faqs: buildFaqs('BSEB', '10', 'Science', 80, '2h 45m', true),
  },
  {
    path: '/bseb-10th-english-model-paper-2027',
    slug: 'english',
    board: 'BSEB',
    classLevel: '10',
    subject: 'English',
    subjectHi: 'अंग्रेजी (अनिवार्य)',
    code: '113',
    marks: 100,
    duration: '3h 15m',
    pattern: '100 Objective MCQ + 11 Descriptive Questions',
    highlights: ['Panorama Prose & Poetry', 'Grammar & Comprehension', 'Letter & Essay Writing', 'AI Repeated Questions'],
    pdfs: [makeBseb10Pdf('10-english', 'English', '113_English_2027.pdf')],
    faqs: buildFaqs('BSEB', '10', 'English', 100, '3h 15m', true),
  },
  {
    path: '/bseb-10th-social-science-model-paper-2027',
    slug: 'social-science',
    board: 'BSEB',
    classLevel: '10',
    subject: 'Social Science',
    subjectHi: 'सामाजिक विज्ञान',
    code: '115',
    marks: 80,
    duration: '2h 45m',
    pattern: '80 Objective MCQ + 24 Short + 8 Long Questions',
    highlights: ['History & Civics', 'Geography & Economics', 'Disaster Management', 'Hindi & English Medium PDFs'],
    pdfs: [
      makeBseb10Pdf('10-sst-hi', 'Hindi', '115_Social_Science_Hindi_2027.pdf'),
      makeBseb10Pdf('10-sst-en', 'English', '115_Social_Science_English_2027.pdf'),
    ],
    faqs: buildFaqs('BSEB', '10', 'Social Science', 80, '2h 45m', true),
  },
];

// ─── BSEB Class 12 (Intermediate) 2027 — 17 Subjects (32 PDFs) ───────────────
const BSEB_12_SUBJECTS: SubjectModelPaperSeo[] = [
  {
    path: '/bseb-12th-english-model-paper-2027',
    slug: 'english',
    board: 'BSEB',
    classLevel: '12',
    subject: 'English (Compulsory)',
    subjectHi: 'अंग्रेजी (अनिवार्य)',
    code: '105',
    streams: ['Science', 'Commerce', 'Arts'],
    streamLabel: 'All Streams',
    marks: 100,
    duration: '3h 15m',
    pattern: '100 Objective MCQ + 7 Descriptive Questions',
    highlights: ['Rainbow Prose & Poetry', 'Story of English', 'Grammar & Essay Writing', 'All Streams Compulsory'],
    pdfs: [makeBseb12Pdf('12-en-105', 'English', '105_English_Compulsory_2027.pdf')],
    faqs: buildFaqs('BSEB', '12', 'English', 100, '3h 15m', true),
  },
  {
    path: '/bseb-12th-hindi-model-paper-2027',
    slug: 'hindi',
    board: 'BSEB',
    classLevel: '12',
    subject: 'Hindi (Compulsory)',
    subjectHi: 'हिन्दी (अनिवार्य)',
    code: '106',
    streams: ['Science', 'Commerce', 'Arts'],
    streamLabel: 'All Streams',
    marks: 100,
    duration: '3h 15m',
    pattern: '100 Objective MCQ + 6 Descriptive Questions',
    highlights: ['Digant Gadya & Padya', 'Hindi Vyakaran', 'Nibandh & Patra Lekhan', 'All Streams Compulsory'],
    pdfs: [makeBseb12Pdf('12-hi-106', 'Hindi', '106_Hindi_Compulsory_2027.pdf')],
    faqs: buildFaqs('BSEB', '12', 'Hindi', 100, '3h 15m', true),
  },
  ...(
    [
      ['physics', '117', 'Physics', 'भौतिक विज्ञान', 70, '70 MCQ + 20 Short + 6 Long', ['Science'], 'Science'],
      ['chemistry', '118', 'Chemistry', 'रसायन विज्ञान', 70, '70 MCQ + 20 Short + 6 Long', ['Science'], 'Science'],
      ['biology', '119', 'Biology', 'जीव विज्ञान', 70, '70 MCQ + 20 Short + 6 Long', ['Science'], 'Science'],
      ['mathematics', '121', 'Mathematics', 'गणित', 100, '100 MCQ + 30 Short + 8 Long', ['Science', 'Commerce'], 'Science / Commerce'],
      ['business-studies', '217', 'Business Studies', 'व्यवसाय अध्ययन', 100, '100 MCQ + 30 Short + 8 Long', ['Commerce'], 'Commerce'],
      ['entrepreneurship', '218', 'Entrepreneurship', 'उद्यमिता', 70, '70 MCQ + 20 Short + 6 Long', ['Commerce'], 'Commerce'],
      ['accountancy', '220', 'Accountancy', 'लेखाशास्त्र', 100, '100 MCQ + 30 Short + 8 Long', ['Commerce'], 'Commerce'],
      ['economics', '219', 'Economics', 'अर्थशास्त्र', 100, '100 MCQ + 30 Short + 8 Long', ['Arts', 'Commerce'], 'Arts / Commerce'],
      ['home-science', '319', 'Home Science', 'गृह विज्ञान', 70, '70 MCQ + 20 Short + 6 Long', ['Arts'], 'Arts'],
      ['philosophy', '320', 'Philosophy', 'दर्शनशास्त्र', 100, '100 MCQ + 30 Short + 8 Long', ['Arts'], 'Arts'],
      ['history', '321', 'History', 'इतिहास', 100, '100 MCQ + 30 Short + 8 Long', ['Arts'], 'Arts'],
      ['political-science', '322', 'Political Science', 'राजनीतिक विज्ञान', 100, '100 MCQ + 30 Short + 8 Long', ['Arts'], 'Arts'],
      ['geography', '323', 'Geography', 'भूगोल', 70, '70 MCQ + 20 Short + 6 Long', ['Arts'], 'Arts'],
      ['psychology', '324', 'Psychology', 'मनोविज्ञान', 70, '70 MCQ + 20 Short + 6 Long', ['Arts'], 'Arts'],
      ['sociology', '325', 'Sociology', 'समाजशास्त्र', 100, '100 MCQ + 30 Short + 8 Long', ['Arts'], 'Arts'],
    ] as const
  ).map(([slug, code, subject, subjectHi, marks, pattern, streams, streamLabel]) => {
    const fileBase = subject.replace(/\s+/g, '_');
    return {
      path: `/bseb-12th-${slug}-model-paper-2027`,
      slug,
      board: 'BSEB' as const,
      classLevel: '12' as const,
      subject,
      subjectHi,
      code,
      streams: [...streams],
      streamLabel,
      marks,
      duration: '3h 15m',
      pattern,
      highlights: [
        `${streamLabel} Stream`,
        'Hindi & English Medium PDFs',
        'Objective + Subjective Pattern',
        'AI-Powered Exam Prediction',
      ],
      pdfs: [
        makeBseb12Pdf(`12-${code}-hindi`, 'Hindi', `${code}_${fileBase}_Hindi_2027.pdf`),
        makeBseb12Pdf(`12-${code}-english`, 'English', `${code}_${fileBase}_English_2027.pdf`),
      ],
      faqs: buildFaqs('BSEB', '12', subject, marks, '3h 15m', true),
    };
  }),
];

// ─── CBSE Class 10 — 2027 (6 Subjects) ──────────────────────────────────────
const CBSE_10_SUBJECTS: SubjectModelPaperSeo[] = (
  [
    ['mathematics', 'Mathematics', 'गणित (Standard & Basic)', 80],
    ['science', 'Science', 'विज्ञान', 80],
    ['social-science', 'Social Science', 'सामाजिक विज्ञान', 80],
    ['english', 'English', 'अंग्रेजी', 80],
    ['hindi', 'Hindi', 'हिन्दी', 80],
    ['sanskrit', 'Sanskrit', 'संस्कृत', 80],
  ] as const
).map(([slug, subject, subjectHi, marks]) => ({
  path: `/cbse-10th-${slug}-model-paper-2027`,
  slug,
  board: 'CBSE' as const,
  classLevel: '10' as const,
  subject,
  subjectHi,
  marks,
  duration: '3h',
  pattern: 'MCQ + Case-Based + Short & Long Answer Questions',
  highlights: [
    'CBSE 2027 Sample Paper Pattern',
    'Competency & Case-Based Questions',
    'AI-Powered Repeated Topics',
    'Timed Mock Tests & Analytics',
  ],
  pdfs: [],
  faqs: buildFaqs('CBSE', '10', subject, marks, '3h', false),
}));

// ─── CBSE Class 12 — 2027 (14 Subjects) ─────────────────────────────────────
const CBSE_12_SUBJECTS: SubjectModelPaperSeo[] = (
  [
    ['physics', 'Physics', 'भौतिक विज्ञान', 70, ['Science'], 'Science'],
    ['chemistry', 'Chemistry', 'रसायन विज्ञान', 70, ['Science'], 'Science'],
    ['biology', 'Biology', 'जीव विज्ञान', 70, ['Science'], 'Science'],
    ['mathematics', 'Mathematics', 'गणित', 80, ['Science', 'Commerce'], 'Science / Commerce'],
    ['english', 'English', 'अंग्रेजी', 80, ['Science', 'Commerce', 'Arts'], 'All Streams'],
    ['hindi', 'Hindi', 'हिन्दी', 80, ['Science', 'Commerce', 'Arts'], 'All Streams'],
    ['accountancy', 'Accountancy', 'लेखाशास्त्र', 80, ['Commerce'], 'Commerce'],
    ['business-studies', 'Business Studies', 'व्यवसाय अध्ययन', 80, ['Commerce'], 'Commerce'],
    ['economics', 'Economics', 'अर्थशास्त्र', 80, ['Commerce', 'Arts'], 'Commerce / Arts'],
    ['history', 'History', 'इतिहास', 80, ['Arts'], 'Arts'],
    ['political-science', 'Political Science', 'राजनीतिक विज्ञान', 80, ['Arts'], 'Arts'],
    ['geography', 'Geography', 'भूगोल', 70, ['Arts'], 'Arts'],
    ['psychology', 'Psychology', 'मनोविज्ञान', 70, ['Arts'], 'Arts'],
    ['sociology', 'Sociology', 'समाजशास्त्र', 80, ['Arts'], 'Arts'],
  ] as const
).map(([slug, subject, subjectHi, marks, streams, streamLabel]) => ({
  path: `/cbse-12th-${slug}-model-paper-2027`,
  slug,
  board: 'CBSE' as const,
  classLevel: '12' as const,
  subject,
  subjectHi,
  streams: [...streams],
  streamLabel,
  marks,
  duration: '3h',
  pattern: 'MCQ + Assertion-Reason + Case-Based + Descriptive',
  highlights: [
    `CBSE Class 12 ${streamLabel}`,
    '2027 Competency-Based Pattern',
    'AI-Powered Exam Prediction',
    'Chapter-wise PYQ & Mock Tests',
  ],
  pdfs: [],
  faqs: buildFaqs('CBSE', '12', subject, marks, '3h', false),
}));

export const ALL_SUBJECT_MODEL_PAPERS_2027: SubjectModelPaperSeo[] = [
  ...BSEB_10_SUBJECTS,
  ...BSEB_12_SUBJECTS,
  ...CBSE_10_SUBJECTS,
  ...CBSE_12_SUBJECTS,
];

export {
  BSEB_10_SUBJECTS,
  BSEB_12_SUBJECTS,
  CBSE_10_SUBJECTS,
  CBSE_12_SUBJECTS,
};

export function findSubjectModelPaperByPath(pathname: string): SubjectModelPaperSeo | undefined {
  const normalized = pathname.replace(/\/$/, '') || '/';
  return ALL_SUBJECT_MODEL_PAPERS_2027.find((item) => item.path === normalized);
}
