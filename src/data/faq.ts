import type { Lang } from '../i18n';

// The FAQ page's section headings, in the order they appear. Each question's `group` names one of these.
export const FAQ_GROUPS = ['basics', 'fees', 'lightning', 'bark', 'vaults', 'privacy'] as const;
export type FaqGroup = (typeof FAQ_GROUPS)[number];

export const faqGroupTitles: Record<Lang, Record<FaqGroup, string>> = {
  en: {
    basics: 'The basics',
    fees: 'Fees',
    lightning: 'Lightning Accounts',
    bark: 'Bark Vault',
    vaults: 'Vaults and capsules',
    privacy: 'Privacy and security',
  },
  ar: {
    basics: 'الأساسيات',
    fees: 'الرسوم',
    lightning: 'حسابات البرق',
    bark: 'خزنة Bark',
    vaults: 'الخزائن والكبسولات',
    privacy: 'الخصوصية والأمان',
  },
};
