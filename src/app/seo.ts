import {
  SCHEMA_IN_STOCK,
  SCHEMA_NEW_CONDITION,
  SCHEMA_ORG_URL,
  SITE_URL,
  SUPPORT_EMAIL,
} from './config/env';
import { generalFaqs } from './lib/faq-data';

export { SITE_URL, SUPPORT_EMAIL };
export const SITE_NAME = 'Prepmagic';
export const SUPPORT_PHONE = '8084048167';
// SITE_URL must be your real, public production URL, not a preview URL.
const BASE_URL = SITE_URL.replace(/\/+$/, '');
export const PRODUCT_IMAGE_URL = `${BASE_URL}/images/og-homepage.jpg`;

export const products = [
  {
    name: 'Class 10 Question Bank',
    description:
      'One-year access to CBSE and Bihar Board Class 10 previous year questions, objective practice, mock tests, analytics, and chapter-wise preparation.',
    price: 99,
    currency: 'INR',
    duration: 'One Year',
  },
  {
    name: 'Class 12 Question Bank',
    description:
      'One-year access to CBSE and Bihar Board Class 12 previous year questions, stream-wise practice, mock tests, analytics, and board exam preparation.',
    price: 99,
    currency: 'INR',
    duration: 'One Year',
  },
];

export type PageMetadata = {
  title: string;
  description: string;
  path: string;
  robots: 'index, follow' | 'noindex, follow';
};

// Apply robots in the page head; this configuration alone does not block indexing.
export const pageMeta = {
  home: {
    title: "CBSE & Bihar Board Question Bank: Class 10, 12 | Prepmagic",
    description: "Prepare for CBSE and Bihar Board Class 10 and 12 exams with previous year questions, chapter-wise practice, mock tests and progress tracking.",
    path: "/",
    robots: "index, follow",
  },
  about: {
    title: "About Prepmagic | CBSE & Bihar Board Exam Preparation",
    description: "Learn how Prepmagic supports Class 10 and 12 board exam preparation with previous year questions, mock tests, chapter-wise practice and progress tracking.",
    path: "/about",
    robots: "index, follow",
  },
  contact: {
    title: "Contact Prepmagic | Student Support & Payment Help",
    description: "Contact Prepmagic for help with your account, question bank access, subscription payments and refund requests for Class 10 and 12 plans.",
    path: "/contact-us",
    robots: "index, follow",
  },
  signup: {
    title: "Create Your Student Account | Prepmagic",
    description: "Create a Prepmagic account to access CBSE and Bihar Board Class 10 and 12 question banks, practice questions and mock tests.",
    path: "/signup",
    robots: "noindex, follow",
  },
  onboarding: {
    title: "Set Up Your Student Profile | Prepmagic",
    description: "Set up your Prepmagic student profile and choose your class and board to personalise your board exam preparation.",
    path: "/onboarding",
    robots: "noindex, follow",
  },
  choosePlan: {
    title: "Class 10 & 12 Question Bank Plans & Pricing | Prepmagic",
    description: "Compare Prepmagic one-year question bank plans: Class 10 for INR 99 and Class 12 for INR 99. Practice CBSE and Bihar Board exam questions.",
    path: "/choose-plan",
    robots: "index, follow",
  },
  paymentLogin: {
    title: "Sign In to Your Account | Prepmagic",
    description: "Sign in to your Prepmagic student account to choose your question bank subscription and continue to payment.",
    path: "/login",
    robots: "noindex, follow",
  },
  terms: {
    title: "Terms & Conditions | Prepmagic",
    description: "Read the terms for using Prepmagic question banks, study materials, mock tests and Class 10 and 12 subscriptions.",
    path: "/terms-and-conditions",
    robots: "index, follow",
  },
  refunds: {
    title: "Refunds & Cancellations | Prepmagic",
    description: "Read the Prepmagic refund and cancellation policy for Class 10 and 12 question bank subscriptions and payment-related requests.",
    path: "/refunds-and-cancellations",
    robots: "index, follow",
  },
  privacy: {
    title: "Privacy Policy | Prepmagic",
    description: "Read how Prepmagic handles student account information, support requests, payment records and app usage data.",
    path: "/privacy-policy",
    robots: "index, follow",
  },
  deleteAccount: {
    title: "Delete Your Prepmagic Account | Account Deletion Guide",
    description: "Learn how to request permanent deletion of your Prepmagic account, which data is removed and which records may need to be retained.",
    path: "/delete-account",
    robots: "index, follow",
  },
  cbseQuestionBank: {
    title: "CBSE Question Bank 2027: Class 10 & 12 | Prepmagic",
    description: "Practise CBSE Class 10 and 12 previous year questions for the 2027 board exams. Explore MCQs, short answers and long answers with Prepmagic.",
    path: "/cbse-question-bank",
    robots: "index, follow",
  },
  biharBoardQuestionBank: {
    title: "Bihar Board Question Bank 2027: Class 10 & 12 | Prepmagic",
    description: "Practise Bihar Board Class 10 and 12 previous year questions for the 2027 BSEB exams, including objective, short-answer and long-answer questions.",
    path: "/bihar-board-question-bank",
    robots: "index, follow",
  },
  class10QuestionBank: {
    title: "Class 10 Question Bank 2027: CBSE & BSEB | Prepmagic",
    description: "Prepare for CBSE and Bihar Board Class 10 exams with previous year questions in Maths, Science, Social Science, Hindi and English.",
    path: "/class-10-question-bank",
    robots: "index, follow",
  },
  class12QuestionBank: {
    title: "Class 12 Question Bank 2027: CBSE & BSEB | Prepmagic",
    description: "Prepare for CBSE and Bihar Board Class 12 exams with previous year questions and subject-wise practice for Science, Commerce and Arts.",
    path: "/class-12-question-bank",
    robots: "index, follow",
  },
  modelPaper2027Class10: {
    title: "Bihar Board Class 10 Model Paper 2027 PDF | Prepmagic",
    description: "Find Bihar Board Class 10 model paper 2027 PDFs for Maths, Science, Social Science, Hindi, English and Sanskrit to support your exam preparation.",
    path: "/10th-model-paper-2027",
    robots: "index, follow",
  },
  modelPaper2027Class12: {
    title: "Bihar Board Class 12 Model Paper 2027 PDF | Prepmagic",
    description: "Find Bihar Board Class 12 model paper 2027 PDFs for Science, Commerce, Arts, Hindi and English to support your BSEB exam preparation.",
    path: "/12th-model-paper-2027",
    robots: "index, follow",
  },
  blogBiharClass12Questions: {
    title: "Bihar Board Class 12 Previous Year Questions | Prepmagic",
    description: "Explore Bihar Board Class 12 previous year questions, the BSEB exam pattern and subject-wise preparation tips for the 2027 board exams.",
    path: "/blog/bihar-board-class-12-previous-year-questions",
    robots: "index, follow",
  },
  blogCbseClass10RepeatedQuestions: {
    title: "CBSE Class 10 Repeated Questions & Exam Tips | Prepmagic",
    description: "Explore repeated CBSE Class 10 questions, important chapters and subject-wise preparation tips to plan your practice for the 2027 board exams.",
    path: "/blog/cbse-class-10-most-repeated-questions",
    robots: "index, follow",
  },
} satisfies Record<string, PageMetadata>;

export type PageMetaKey = keyof typeof pageMeta;

export function absoluteUrl(path: string) {
  if (!path.startsWith('/') || path.startsWith('//')) {
    throw new Error('absoluteUrl expects a site-relative path starting with a single slash.');
  }
  return `${BASE_URL}${path === '/' ? '' : path}`;
}

export function buildHomeJsonLd() {
  return {
    '@context': SCHEMA_ORG_URL,
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${BASE_URL}/#organization`,
        name: SITE_NAME,
        url: BASE_URL,
        email: SUPPORT_EMAIL,
        telephone: `+91${SUPPORT_PHONE}`,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Patna',
          addressRegion: 'Bihar',
          addressCountry: 'IN',
        },
        areaServed: [
          { '@type': 'State', name: 'Bihar' },
          { '@type': 'Country', name: 'India' },
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${BASE_URL}/#website`,
        name: SITE_NAME,
        url: BASE_URL,
        publisher: { '@id': `${BASE_URL}/#organization` },
        inLanguage: ['en-IN', 'hi-IN'],
      },
      {
        '@type': 'MobileApplication',
        '@id': `${BASE_URL}/#app`,
        name: SITE_NAME,
        operatingSystem: 'Android',
        applicationCategory: 'EducationalApplication',
        url: BASE_URL,
        description: pageMeta.home.description,
        offers: products.map((product) => ({
          '@type': 'Offer',
          name: product.name,
          price: product.price,
          priceCurrency: product.currency,
          availability: SCHEMA_IN_STOCK,
          url: absoluteUrl('/choose-plan'),
          description: `${product.duration} access.`,
          category: 'Education',
        })),
        publisher: { '@id': `${BASE_URL}/#organization` },
      },
      ...products.map((product, index) => ({
        '@type': 'Product',
        '@id': `${BASE_URL}/#product-class-${index === 0 ? '10' : '12'}`,
        url: absoluteUrl(index === 0 ? '/class-10-question-bank' : '/class-12-question-bank'),
        name: product.name,
        description: product.description,
        image: PRODUCT_IMAGE_URL,
        brand: {
          '@type': 'Brand',
          name: SITE_NAME,
        },
        category: 'CBSE and Bihar Board exam preparation',
        offers: {
          '@type': 'Offer',
          name: product.name,
          price: product.price,
          priceCurrency: product.currency,
          availability: SCHEMA_IN_STOCK,
          itemCondition: SCHEMA_NEW_CONDITION,
          url: absoluteUrl('/choose-plan'),
          seller: { '@id': `${BASE_URL}/#organization` },
          description: `${product.duration} access.`,
        },
      })),
      {
        // Keep this node only if these exact FAQs are visible on the homepage.
        '@type': 'FAQPage',
        '@id': `${BASE_URL}/#faq`,
        url: absoluteUrl('/'),
        mainEntity: generalFaqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };
}


/** Use these values in your existing head/SEO component on every page. */
export function buildPageSeo(key: PageMetaKey) {
  const meta = pageMeta[key];
  const canonical = absoluteUrl(meta.path);
  return {
    ...meta,
    canonical,
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      title: meta.title,
      description: meta.description,
      url: canonical,
      images: [{ url: PRODUCT_IMAGE_URL, alt: 'Prepmagic board exam preparation' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
      image: PRODUCT_IMAGE_URL,
    },
  };
}

/** Public page identity; do not add product offers to unrelated pages. */
export function buildPageJsonLd(key: PageMetaKey) {
  const meta = pageMeta[key];
  if (meta.robots === 'noindex, follow') return null;
  const url = absoluteUrl(meta.path);
  return {
    '@context': SCHEMA_ORG_URL,
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: meta.title,
    description: meta.description,
    isPartOf: { '@id': `${BASE_URL}/#website` },
    publisher: { '@id': `${BASE_URL}/#organization` },
  };
}

/** Prevent HTML/script termination when embedding JSON-LD in a script tag. */
export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}