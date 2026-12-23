// Interface words for each language. Page copy lives in src/data/home.ts and in src/content.
export type Lang = 'en' | 'ar';

export const ui = {
  en: {
    dir: 'ltr',
    skip: 'Skip to content',
    navVaults: 'Vaults',
    navSigning: 'Seed-Signing',
    navArticles: 'Articles',
    navFaq: 'FAQ',
    getApp: 'Get the app',
    menu: 'Menu',
    otherLang: 'العربية',
    footerTagline: 'Progressive Bitcoin self-custody. Free and open source.',
    terms: 'Terms of Service & Privacy Policy',
    contact: 'Contact',
    donate: 'Donate',
    rights: 'All rights reserved.',
    allArticles: 'All articles',
    updated: 'Updated',
    kinds: { announcement: 'Announcement', tutorial: 'Tutorial', article: 'Article' },
    inEnglish: '',
    draft: 'Draft (not on the live site)',
    appStoreSmall: 'Download on the',
    googlePlaySmall: 'Get it on',
    githubSmall: 'Read the code on',
    apkSmall: 'Download the',
    verifyLink: 'Android builds are reproducible from source',
    navVerify: 'Verify the app',
    backToArticles: 'All articles',
    moreArticles: 'More to read',
    videoLanguage: 'Video language',
    notFoundTitle: 'Page not found',
    notFoundText: "This page doesn't exist, or it moved when we rebuilt the site.",
    home: 'Home',
  },
  ar: {
    dir: 'rtl',
    skip: 'انتقل إلى المحتوى',
    navVaults: 'الخزائن',
    navSigning: 'التوقيع المعزول',
    navArticles: 'المقالات',
    navFaq: 'الأسئلة الشائعة',
    getApp: 'حمّل التطبيق',
    menu: 'القائمة',
    otherLang: 'English',
    footerTagline: 'الحفظ الذاتي للبيتكوين خطوة بخطوة. مجاني ومفتوح المصدر.',
    terms: 'شروط الخدمة وسياسة الخصوصية (بالإنجليزية)',
    contact: 'تواصل معنا',
    donate: 'تبرّع',
    rights: 'جميع الحقوق محفوظة.',
    allArticles: 'كل المقالات',
    updated: 'آخر تحديث',
    kinds: { announcement: 'إعلان', tutorial: 'دليل', article: 'مقال' },
    inEnglish: 'بالإنجليزية',
    draft: 'مسودة (غير منشورة)',
    appStoreSmall: 'حمّله من',
    googlePlaySmall: 'حمّله من',
    githubSmall: 'اقرأ الشيفرة على',
    apkSmall: 'حمّل ملف',
    verifyLink: 'نسخة Android قابلة لإعادة البناء من الشيفرة المصدرية',
    navVerify: 'تحقّق من التطبيق',
    backToArticles: 'كل المقالات',
    moreArticles: 'اقرأ أيضًا',
    videoLanguage: 'لغة الفيديو',
    notFoundTitle: 'الصفحة غير موجودة',
    notFoundText: 'هذه الصفحة غير موجودة، أو انتقلت إلى مكان آخر.',
    home: 'الرئيسية',
  },
} as const;

/** A site path in the given language: localePath('ar', '/faq/') is '/ar/faq/'. */
export function localePath(lang: Lang, path: string): string {
  return lang === 'ar' ? `/ar${path}` : path;
}

/** Dates always use the digits 1 2 3, in both languages. */
export function formatDate(date: Date, lang: Lang): string {
  return date.toLocaleDateString(lang === 'ar' ? 'ar-u-nu-latn' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
