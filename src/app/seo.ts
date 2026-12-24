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
export const PRODUCT_IMAGE_URL = `${SITE_URL}/images/og-homepage.jpg`;

export const products = [
  {
    name: 'Class 10 Question Bank',
    description:
      'One-year access to CBSE and Bihar Board Class 10 previous year questions, objective practice, mock tests, analytics, and chapter-wise preparation.',
    price: 199,
    currency: 'INR',
    duration: 'One Year',
  },
  {
    name: 'Class 12 Question Bank',
    description:
      'One-year access to CBSE and Bihar Board Class 12 previous year questions, stream-wise practice, mock tests, analytics, and board exam preparation.',
    price: 249,
    currency: 'INR',
    duration: 'One Year',
  },
];

export const pageMeta = {
  home: {
    title: 'Prepmagic - CBSE & Bihar Board Question Bank App | Class 10 & 12',
    description:
      'Prepmagic par CBSE aur Bihar Board ke 20,000+ previous year questions practice karo. Class 10 aur 12 ke liye Objective, Subjective, Short aur Long Answer questions.',
    path: '/',
  },
  about: {
    title: 'About Prepmagic | India Board Exam Preparation App',
    description:
      'Prepmagic features explained: 10 years question bank, AI exam prediction, repeated questions, mock tests, topic insights, tracking, syllabus coverage, and career assistant.',
    path: '/about',
  },
  contact: {
    title: 'Contact Us | Prepmagic',
    description:
      'Contact Prepmagic for app support, payments, refunds, account help, and CBSE or Bihar Board question bank assistance.',
    path: '/contact-us',
  },
  signup: {
    title: 'Sign Up | Prepmagic',
    description:
      'Create your Prepmagic student account for CBSE and Bihar Board Class 10 and 12 question bank, mock tests, and exam preparation.',
    path: '/signup',
  },
  onboarding: {
    title: 'Onboarding | Prepmagic',
    description:
      'Complete your Prepmagic profile with class, board, gender and location after creating your account.',
    path: '/onboarding',
  },
  choosePlan: {
    title: 'Choose Plan | Prepmagic',
    description:
      'Choose Prepmagic 2-day trial or 1-year Class 10 or Class 12 question bank plan with exclusive discount.',
    path: '/choose-plan',
  },
  paymentLogin: {
    title: 'Login for Payment | Prepmagic',
    description:
      'Sign in to your Prepmagic account with email and password to choose a subscription plan and pay.',
    path: '/login',
  },
  terms: {
    title: 'Terms & Conditions | Prepmagic',
    description:
      'Read the terms and conditions for using Prepmagic products, services, study material, mock tests, and subscriptions.',
    path: '/terms-and-conditions',
  },
  refunds: {
    title: 'Refunds & Cancellations | Prepmagic',
    description:
      'Read the refund and cancellation policy for Prepmagic Class 10 and Class 12 question bank plans priced in INR.',
    path: '/refunds-and-cancellations',
  },
  privacy: {
    title: 'Privacy Policy | Prepmagic',
    description:
      'Learn how Prepmagic handles student account data, support requests, payment records, and app usage information.',
    path: '/privacy-policy',
  },
  deleteAccount: {
    title: 'Delete Your PrepMagic Account | Account Deletion Guide',
    description:
      'How to permanently delete your PrepMagic account from the app, what data is removed, and what may be retained for legal compliance.',
    path: '/delete-account',
  },
  cbseQuestionBank: {
    title: 'CBSE Question Bank 2026-27 | Class 10 & 12 Previous Year Questions | Prepmagic',
    description:
      'CBSE question bank 2026-27 mein 20,000+ previous year questions, MCQ, subjective, short aur long answer questions. Class 10 aur 12 ke liye 2027 board exam preparation.',
    path: '/cbse-question-bank',
  },
  biharBoardQuestionBank: {
    title: 'Bihar Board Question Bank 2026-27 | BSEB Class 10 & 12 Questions | Prepmagic',
    description:
      'Bihar Board BSEB question bank 2026-27 mein 20,000+ previous year questions. Class 10 aur 12 ke Objective, Subjective, Short aur Long Answer questions.',
    path: '/bihar-board-question-bank',
  },
  class10QuestionBank: {
    title: '10th Question Bank 2027 (2026-27) | CBSE & Bihar Board Class 10 | Prepmagic',
    description:
      'Class 10 question bank 2026-27 (2027 board exam) mein CBSE aur Bihar Board ke 20,000+ previous year questions. Mathematics, Science, Social Science, Hindi, English practice.',
    path: '/class-10-question-bank',
  },
  class12QuestionBank: {
    title: '12th Question Bank 2027 (2026-27) | CBSE & Bihar Board Class 12 | Prepmagic',
    description:
      'Class 12 question bank 2026-27 (2027 board exam) mein CBSE aur Bihar Board ke previous year questions. Physics, Chemistry, Biology, Maths, Accountancy, Economics, History practice.',
    path: '/class-12-question-bank',
  },
  modelPaper2027Class10: {
    title: '10th Model Paper 2027 | Bihar Board (BSEB) Class 10 PDF Download | Prepmagic',
    description:
      'Download free Bihar Board (BSEB) Class 10 Matric Model Paper 2027 PDFs for Hindi, Sanskrit, Mathematics, Science, English, and Social Science.',
    path: '/10th-model-paper-2027',
  },
  modelPaper2027Class12: {
    title: '12th Model Paper 2027 | Bihar Board (BSEB) Class 12 PDF Download | Prepmagic',
    description:
      'Download free Bihar Board (BSEB) Class 12 Intermediate Model Paper 2027 PDFs for Science, Commerce, Arts, Hindi, and English.',
    path: '/12th-model-paper-2027',
  },
  blogBiharClass12Questions: {
    title: 'Bihar Board Class 12 Previous Year Questions 2027 | Prepmagic Blog',
    description:
      'Bihar Board Class 12 Inter previous year questions, BSEB exam pattern, important subjects, and 2027 preparation strategy.',
    path: '/blog/bihar-board-class-12-previous-year-questions',
  },
  blogCbseClass10RepeatedQuestions: {
    title: 'CBSE Class 10 Most Repeated Questions 2027 | Prepmagic Blog',
    description:
      'CBSE Class 10 board exam 2027 ke most repeated questions, important chapters, and subject-wise board preparation guide.',
    path: '/blog/cbse-class-10-most-repeated-questions',
  },
};

export function absoluteUrl(path: string) {
  return `${SITE_URL}${path === '/' ? '' : path}`;
}

export function buildHomeJsonLd() {
  return {
    '@context': SCHEMA_ORG_URL,
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        email: SUPPORT_EMAIL,
        telephone: SUPPORT_PHONE,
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
        sameAs: [],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        publisher: { '@id': `${SITE_URL}/#organization` },
        inLanguage: ['en-IN', 'hi-IN'],
      },
      {
        '@type': 'MobileApplication',
        '@id': `${SITE_URL}/#app`,
        name: SITE_NAME,
        operatingSystem: 'Android',
        applicationCategory: 'EducationalApplication',
        url: SITE_URL,
        description: pageMeta.home.description,
        offers: products.map((product) => ({
          '@type': 'Offer',
          name: product.name,
          price: product.price,
          priceCurrency: product.currency,
          availability: SCHEMA_IN_STOCK,
          category: 'Education',
        })),
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
      ...products.map((product) => ({
        '@type': 'Product',
        name: product.name,
        description: product.description,
        image: PRODUCT_IMAGE_URL,
        brand: {
          '@type': 'Brand',
          name: SITE_NAME,
        },
        category: 'Bihar Board exam preparation app',
        areaServed: 'IN',
        offers: {
          '@type': 'Offer',
          name: product.name,
          price: product.price,
          priceCurrency: product.currency,
          availability: SCHEMA_IN_STOCK,
          itemCondition: SCHEMA_NEW_CONDITION,
          url: absoluteUrl('/#pricing'),
        },
      })),
      {
        '@type': 'FAQPage',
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
