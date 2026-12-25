// The Home page copy, in English and Arabic. Keep both languages saying the same thing.
// Arabic follows the app's own terms (حساب البرق، خزنة Bark، الخزنة الساخنة، الخزنة الباردة،
// التوقيع المعزول، وصائي، لاوصائي، عبارة الاسترداد، سات) and uses the digits 1 2 3.
import type { Lang } from '../i18n';

export type VaultKey = 'lightning' | 'bark' | 'hot' | 'cold' | 'signing';
export type ShowcaseKey = 'onchain' | 'strike';

export interface HomeCopy {
  title: string;
  description: string;
  hero: {
    eyebrow: string;
    title: string;
    note: string;
    promo: string;
    pause: string;
    play: string;
    // the new feature under the download buttons, linking to its guide
  };
  vaults: {
    eyebrow: string;
    title: string;
    lead: string;
    more: string;
    less: string;
    cards: { key: VaultKey; level: string; name: string; custody: string; text: string }[];
  };
  showcase: {
    eyebrow: string;
    title: string;
    lead: string;
    items: { key: ShowcaseKey; title: string; text: string; note?: string }[];
  };
  signing: { tag: string; eyebrow: string; title: string; text: string; bullets: string[]; cta: string; imageAlt: string };
  video: { title: string; text: string; play: string; privacy: string };
  articles: { title: string; note: string };
  faq: { title: string; lead: string; all: string };
  support: { title: string; text: string; button: string };
  community: { warning: string; warningNote: string; title: string; text: string };
}

export const home: Record<Lang, HomeCopy> = {
  en: {
    title: 'Cypher Box: progressive Bitcoin self-custody',
    description:
      'A free and open-source Bitcoin wallet that starts you on near zero-fee Lightning payments and moves your savings into vaults you hold the keys to.',
    hero: {
      eyebrow: 'Free and open-source Bitcoin app',
      title: 'One dashboard. Many independent wallets. No single point of failure.',
      note: 'For iPhone and Android. MIT licensed.',
      promo: 'A short silent clip of the Cypher Box app',
      pause: 'Pause the clip',
      play: 'Play the clip',
    },
    vaults: {
      eyebrow: 'How it works',
      title: 'Four ways to hold Bitcoin, plus an offline signer',
      lead: 'Each step trades a little convenience for more control. Set a withdrawal threshold, and Cypher Box tells you when your Lightning balance is big enough to move into a vault.',
      more: 'More control',
      less: 'Easier',
      cards: [
        {
          key: 'lightning',
          level: 'Absolute beginner',
          name: 'Lightning Account',
          custody: 'Custodial',
          text: 'Buy, sell, send and receive Bitcoin over Lightning for almost nothing in fees. Your balance sits with Strike or CoinOS, so they hold the keys.',
        },
        {
          key: 'bark',
          level: 'Beginner to intermediate',
          name: 'Bark Vault',
          custody: 'Non-custodial until the exit expires',
          text: 'A self-custodial Lightning wallet on Ark, through the Second server. Easy setup and no channel liquidity to manage. Its capsules expire, so open the app to refresh them.',
        },
        {
          key: 'hot',
          level: 'Intermediate',
          name: 'Hot Vault',
          custody: 'Self-custodial',
          text: "A 12-word wallet on your phone, on the Bitcoin network. You own the key, but a phone that's online is no place for large amounts.",
        },
        {
          key: 'cold',
          level: 'Advanced',
          name: 'Cold Vault',
          custody: 'Self-custodial, keys offline',
          text: "Long-term savings that only move with your signer's approval: an air-gapped hardware wallet, or a spare Android phone in Offline Seed-Signing mode.",
        },
        {
          key: 'signing',
          level: 'Advanced',
          name: 'Offline Seed-Signing',
          custody: 'Offline, keeps no seed',
          text: "Turn a spare Android phone into your Cold Vault's signer. It makes your seed from your own dice rolls, signs only while the phone is offline, and wipes the seed after each signature.",
        },
      ],
    },
    showcase: {
      eyebrow: 'Inside the app',
      title: 'See what each part does',
      lead: "Drawn from the app's own screens, with sample amounts.",
      items: [
        {
          key: 'onchain',
          title: 'Swaps between Lightning and on-chain',
          text: 'Move sats between your Lightning Accounts and your vaults on the Bitcoin network. Withdraw sends them from Strike, CoinOS or your Bark Vault to your Hot or Cold Vault, and Top-up sends capsules the other way. Using more than one provider spreads the risk: if one of them has trouble, only the part of your balance you keep there is affected.',
          note: 'Strike and CoinOS are not available in every country.',
        },
        {
          key: 'strike',
          title: 'Strike: buy, sell and send to your Cold Vault',
          text: 'If you have a Strike account, you can log in with your email, and Strike sends you a confirmation code (no password). Your Strike Lightning Account then shows on the Home screen, with its fiat balance next to your bitcoin. Pick an amount with + and −, then press BUY to buy bitcoin with your fiat balance, or SELL to turn bitcoin back into it. When you buy, you choose where the bitcoin goes: it can stay in Strike, or go on-chain straight to your Cold Vault.',
          note: 'Strike is not available in every country.',
        },
      ],
    },
    signing: {
      tag: 'New',
      eyebrow: 'Offline Seed-Signing',
      title: "Don't trust commercial hardware wallets? Turn a spare Android phone into a cold storage signer",
      text: 'Make your seed from your own dice rolls, keep nothing secret on the phone, and check each step in EntropyLab, a free tool that shares no code with Cypher Box.',
      bullets: [
        'A seed from your own dice',
        'No seed or private key kept on the phone',
        'Double-checked in EntropyLab',
      ],
      cta: 'Read the guide',
      imageAlt: 'Offline Seed-Signing: cold storage on a spare Android phone',
    },
    video: {
      title: 'Watch the introduction',
      text: 'A six-minute tour of Cypher Box, from Lightning payments to cold storage.',
      play: 'Play the video',
      privacy: 'The video loads from YouTube only when you press play.',
    },
    articles: { title: 'Guides and articles', note: '' },
    faq: { title: 'Frequently asked questions', lead: 'Recovery, fees, security and more.', all: 'All questions on one page' },
    support: {
      title: 'Support Cypher Box',
      text: 'Cypher Box is free and open source. If it helps you, you can support its development with a Bitcoin donation on Geyser.',
      button: 'Donate on Geyser',
    },
    community: {
      warning: 'Never share your seed words or private keys with anyone.',
      warningNote: 'No one from Cypher Box will ever ask for them.',
      title: 'Join the community',
      text: 'Share your journey, feedback and technical questions with our open-source community and user support on Telegram.',
    },
  },

  ar: {
    title: 'Cypher Box: الحفظ الذاتي للبيتكوين خطوة بخطوة',
    description:
      'محفظة بيتكوين مجانية ومفتوحة المصدر، تبدأ معك بمدفوعات البرق شبه المجانية، ثم تنقل مدخراتك إلى خزائن تملك أنت مفاتيحها.',
    hero: {
      eyebrow: 'تطبيق بيتكوين مجاني ومفتوح المصدر',
      title: 'لوحة تحكم واحدة. محافظ مستقلة متعددة. بدون نقطة فشل أحادية.',
      note: 'على iPhone وAndroid. برخصة MIT.',
      promo: 'مقطع قصير صامت عن تطبيق Cypher Box',
      pause: 'أوقف المقطع',
      play: 'شغّل المقطع',
    },
    vaults: {
      eyebrow: 'كيف يعمل',
      title: 'أربع طرق لحفظ البيتكوين، وجهاز توقيع معزول',
      lead: 'كل خطوة تمنحك تحكمًا أكبر مقابل قليل من الراحة. حدّد حد السحب، وسينبّهك Cypher Box عندما يكبر رصيدك في حساب البرق بما يكفي لنقله إلى خزنة.',
      more: 'تحكم أكبر',
      less: 'أسهل',
      cards: [
        {
          key: 'lightning',
          level: 'للمبتدئين تمامًا',
          name: 'حساب البرق',
          custody: 'وصائي',
          text: 'اشترِ وبِع وأرسل واستلم البيتكوين عبر البرق برسوم شبه معدومة. رصيدك محفوظ لدى Strike أو CoinOS، فهما يملكان المفاتيح.',
        },
        {
          key: 'bark',
          level: 'من مبتدئ إلى متوسط',
          name: 'خزنة Bark',
          custody: 'لاوصائي حتى انتهاء صلاحية الخروج الأحادي',
          text: 'محفظة برق لاوصائية تعمل على Ark عبر خادم Second. إعدادها سهل، ولا تحتاج إلى إدارة سيولة القنوات. لكبسولاتها مدة صلاحية، لذا افتح التطبيق لتجديدها.',
        },
        {
          key: 'hot',
          level: 'متوسط',
          name: 'الخزنة الساخنة',
          custody: 'لاوصائي',
          text: 'محفظة من 12 كلمة على هاتفك، على شبكة البيتكوين. أنت تملك المفتاح، لكن الهاتف المتصل بالإنترنت ليس مكانًا للمبالغ الكبيرة.',
        },
        {
          key: 'cold',
          level: 'متقدم',
          name: 'الخزنة الباردة',
          custody: 'لاوصائي، والمفاتيح معزولة',
          text: 'مدخرات طويلة الأجل لا تتحرك إلا بموافقة جهاز التوقيع: محفظة عتادية معزولة عن الشبكة، أو هاتف Android احتياطي في وضع التوقيع المعزول.',
        },
        {
          key: 'signing',
          level: 'متقدم',
          name: 'التوقيع المعزول',
          custody: 'معزول، ولا يحفظ عبارة الاسترداد',
          text: 'حوّل هاتف Android احتياطيًا إلى جهاز التوقيع لخزنتك الباردة. ينشئ عبارة الاسترداد من رميات النرد بنفسك، ولا يوقّع إلا والهاتف غير متصل، ثم يمسح عبارة الاسترداد بعد كل توقيع.',
        },
      ],
    },
    showcase: {
      eyebrow: 'داخل التطبيق',
      title: 'شاهد ما يفعله كل جزء',
      lead: 'هذه الشاشات مرسومة كما يعرضها التطبيق، بمبالغ للتوضيح فقط.',
      items: [
        {
          key: 'onchain',
          title: 'المبادلة بين البرق وشبكة البيتكوين',
          text: 'انقل الساتوشيات بين حسابات البرق وخزائنك على شبكة البيتكوين. السحب يرسلها من Strike أو CoinOS أو خزنة Bark إلى خزنتك الساخنة أو الباردة، والشحن يرسل الكبسولات في الاتجاه المعاكس. وعندما تستخدم أكثر من مزوّد، تتوزّع المخاطر: إذا واجه أحدهم مشكلة، لا يتأثر إلا الجزء الذي تحتفظ به عنده.',
          note: 'Strike وCoinOS غير متاحين في كل البلدان.',
        },
        {
          key: 'strike',
          title: 'الشراء والبيع مع Strike، والإرسال إلى خزنتك الباردة',
          text: 'إذا كان لديك حساب في Strike، يمكنك تسجيل الدخول ببريدك الإلكتروني، ويرسل لك Strike رمز تأكيد (بلا كلمة مرور). بعدها يظهر حساب البرق في Strike على الشاشة الرئيسية، ورصيد الفيات بجانب البيتكوين. اختر المبلغ بزرّي + و−، ثم اضغط شراء لتشتري بيتكوين من رصيد الفيات، أو بيع لتحوّل البيتكوين إليه. وعندما تشتري، تختار أين يذهب البيتكوين: يبقى في Strike، أو يذهب مباشرة إلى خزنتك الباردة على شبكة البيتكوين.',
          note: 'Strike غير متاح في كل البلدان.',
        },
      ],
    },
    signing: {
      tag: 'جديد',
      eyebrow: 'التوقيع المعزول',
      title: 'لا تثق بأجهزة المحافظ الباردة التجارية؟ حوّل هاتف Android احتياطيًا إلى جهاز توقيع للتخزين البارد',
      text: 'أنشئ عبارة الاسترداد من رميات النرد بنفسك، ولا تُبقِ أي سرّ على الهاتف، وتحقّق من كل خطوة في EntropyLab، وهي أداة مجانية لا تشارك Cypher Box أي شيفرة.',
      bullets: [
        'عبارة استرداد من رميات النرد بنفسك',
        'لا تبقى عبارة الاسترداد ولا أي مفتاح خاص على الهاتف',
        'تحقّق مزدوج في EntropyLab',
      ],
      cta: 'اقرأ الدليل (بالإنجليزية)',
      imageAlt: 'التوقيع المعزول: تخزين بارد على هاتف Android احتياطي',
    },
    video: {
      title: 'شاهد التعريف بالتطبيق',
      text: 'جولة في Cypher Box مدتها 6 دقائق، من مدفوعات البرق إلى التخزين البارد (بالإنجليزية).',
      play: 'شغّل الفيديو',
      privacy: 'لا يتصل الموقع بـ YouTube إلا عندما تضغط تشغيل.',
    },
    articles: { title: 'أدلة ومقالات', note: 'المقالات بالإنجليزية حاليًا.' },
    faq: { title: 'الأسئلة الشائعة', lead: 'الاسترداد والرسوم والأمان وغير ذلك.', all: 'كل الأسئلة في صفحة واحدة' },
    support: {
      title: 'ادعم Cypher Box',
      text: 'Cypher Box مجاني ومفتوح المصدر. إن كان مفيدًا لك، يمكنك دعم تطويره بتبرع بالبيتكوين على Geyser.',
      button: 'تبرّع عبر Geyser',
    },
    community: {
      warning: 'لا تشارك كلمات عبارة الاسترداد أو مفاتيحك الخاصة مع أي أحد.',
      warningNote: 'لن يطلبها منك أحد من Cypher Box أبدًا.',
      title: 'انضم إلى المجتمع',
      text: 'شاركنا تجربتك وملاحظاتك وأسئلتك التقنية في مجتمعنا مفتوح المصدر ودعم المستخدمين على Telegram.',
    },
  },
};
