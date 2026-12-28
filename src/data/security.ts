import type { IconName } from '../components/Icon.astro';
import type { Lang } from '../i18n';

// The security layers table on the Home page: each optional layer a user can add, in one line.
// Icon and colour are the same in both languages, so they live in LAYER_LOOK.
export type SecurityTone = 'green' | 'pink' | 'hot' | 'blue';
export const LAYER_LOOK: Record<string, { icon: IconName; tone: SecurityTone }> = {
  node: { icon: 'node', tone: 'green' },
  passphrase: { icon: 'key', tone: 'pink' },
  dice: { icon: 'dice', tone: 'hot' },
  'watch-only': { icon: 'eye', tone: 'blue' },
  seedqr: { icon: 'qr', tone: 'green' },
  multisig: { icon: 'keys', tone: 'pink' },
  decoy: { icon: 'mask', tone: 'hot' },
  'coin-control': { icon: 'capsule', tone: 'blue' },
};

export interface SecurityLayer {
  key: keyof typeof LAYER_LOOK & string;
  name: string;
  /** Optional page that explains the layer, as a full path (the Seed-Signing guide is in English only). */
  href?: string;
  line: string;
}

export interface SecurityCopy {
  eyebrow: string;
  title: string;
  lead: string;
  layers: SecurityLayer[];
}

export const security: Record<Lang, SecurityCopy> = {
  en: {
    eyebrow: 'Security layers',
    title: 'Add layers of protection at your own pace',
    lead: 'Every layer is optional. Add them as your savings grow.',
    layers: [
      { key: 'node', name: 'Your own node', href: '/faq/#own-node', line: 'Keeps your addresses and balances private from public servers.' },
      { key: 'passphrase', name: 'Passphrase', line: "A secret added to your 12 words, so the words alone can't spend your bitcoin." },
      { key: 'dice', name: 'Dice rolls', line: "Add real dice rolls to your seed, so it doesn't rely on the phone's randomness alone." },
      { key: 'watch-only', name: 'Cold Vault (Watch-only)', line: "The app holds only your public key, so your phone can't spend your savings." },
      {
        key: 'seedqr',
        name: 'SeedQR signing',
        href: '/offline-seed-signing-guide/',
        line: "An offline phone signs from your SeedQR (SeedSigner's format), then wipes the seed.",
      },
      { key: 'multisig', name: 'Multisig cosigning', line: 'Spending needs more than one key, with the signing phone as one of them.' },
      { key: 'decoy', name: 'Decoy wallet', href: '/faq/#decoy', line: 'A second password opens a decoy wallet if someone forces you to unlock the app.' },
      { key: 'coin-control', name: 'Coin control', href: '/capsules/', line: 'Choose exactly which capsules you spend, and label where each one came from.' },
    ],
  },
  ar: {
    eyebrow: 'طبقات الحماية',
    title: 'أضف طبقات الحماية على مهلك',
    lead: 'كل طبقة اختيارية. أضفها كلما كبرت مدخراتك.',
    layers: [
      { key: 'node', name: 'عقدتك الخاصة', href: '/ar/faq/#own-node', line: 'تحمي خصوصية عناوينك وأرصدتك من الخوادم العامة.' },
      { key: 'passphrase', name: 'عبارة المرور', line: 'سرّ تضيفه فوق كلماتك الـ 12، فلا تكفي الكلمات وحدها لإنفاق البيتكوين.' },
      { key: 'dice', name: 'رميات النرد', line: 'أضف رميات نرد حقيقية إلى عبارة الاسترداد، فلا تعتمد على عشوائية الهاتف وحدها.' },
      { key: 'watch-only', name: 'الخزنة الباردة (للمراقبة فقط)', line: 'يحفظ التطبيق مفتاحك العام فقط، فلا يستطيع هاتفك إنفاق مدخراتك.' },
      {
        key: 'seedqr',
        name: 'التوقيع بـ SeedQR',
        href: '/ar/offline-seed-signing-guide/',
        line: 'هاتف غير متصل بالإنترنت يوقّع من SeedQR (صيغة SeedSigner)، ثم يمحو عبارة الاسترداد.',
      },
      { key: 'multisig', name: 'التوقيع المتعدد', line: 'الإنفاق يحتاج إلى أكثر من مفتاح، وهاتف التوقيع واحد منها.' },
      { key: 'decoy', name: 'المحفظة التمويهية', href: '/ar/faq/#decoy', line: 'كلمة مرور ثانية تفتح محفظة تمويهية إذا أجبرك أحد على فتح التطبيق.' },
      { key: 'coin-control', name: 'التحكم في العملات', href: '/ar/capsules/', line: 'اختر بالضبط الكبسولات التي تنفقها، وسمّ مصدر كل واحدة.' },
    ],
  },
};
