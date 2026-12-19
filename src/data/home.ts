// The Home page copy, in English and Arabic. Keep both languages saying the same thing.
// Arabic follows the app's own terms (حساب البرق، خزنة Bark، الخزنة الساخنة، الخزنة الباردة،
// التوقيع المعزول، وصائي، لاوصائي، عبارة الاسترداد، سات) and uses the digits 1 2 3.
import type { Lang } from '../i18n';

export type VaultKey = 'lightning' | 'bark' | 'hot' | 'cold' | 'signing';
export type ShowcaseKey = 'split' | 'consolidate' | 'swap' | 'strike';

export interface HomeCopy {
  title: string;
  description: string;
  hero: { eyebrow: string; title: string; lead: string; note: string };
  vaults: {
    eyebrow: string;
    title: string;
    lead: string;
    more: string;
    less: string;
    cards: { key: VaultKey; level: string; name: string; custody: string; text: string }[];
  };
  features: { title: string; items: { icon: 'capsule' | 'node' | 'code'; title: string; text: string }[] };
  showcase: {
    eyebrow: string;
    title: string;
    lead: string;
    capsules: { title: string; text: string; legendTitle: string; legend: string[]; legendNote: string };
    items: { key: ShowcaseKey; title: string; text: string; note?: string }[];
  };
  signing: { eyebrow: string; title: string; text: string; bullets: string[]; cta: string; imageAlt: string };
  video: { title: string; text: string; play: string; privacy: string };
  articles: { title: string; note: string };
  faq: { title: string; lead: string; all: string };
  community: { warning: string; warningNote: string; title: string; text: string };
}

export const home: Record<Lang, HomeCopy> = {
  en: {
    title: 'Cypher Box: progressive Bitcoin self-custody',
    description:
      'A free and open-source Bitcoin wallet that starts you on near zero-fee Lightning payments and moves your savings into vaults you hold the keys to.',
    hero: {
      eyebrow: 'Free and open-source Bitcoin wallet',
      title: 'Bitcoin self-custody, one step at a time',
      lead: 'Start with near zero-fee Lightning payments. When your balance grows, Cypher Box helps you move it into vaults where you hold the keys.',
      note: 'For iPhone and Android. MIT licensed.',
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
          text: "Turn a spare Android phone into your Cold Vault's signer. It makes your seed from your own dice rolls, signs only while the phone is offline, and forgets the seed after each signature.",
        },
      ],
    },
    features: {
      title: 'Made for people who want to understand their Bitcoin',
      items: [
        {
          icon: 'capsule',
          title: 'Every coin is a capsule you can see',
          text: 'Each coin in your vaults is a capsule you can label, batch and move, so you can balance fees against privacy.',
        },
        {
          icon: 'node',
          title: 'Use your own node',
          text: 'Connect your vaults to your own Electrum server, so no one else learns your addresses and balance.',
        },
        {
          icon: 'code',
          title: 'Free and open source',
          text: 'MIT licensed. Read the code, build the app yourself, and send us your improvements.',
        },
      ],
    },
    showcase: {
      eyebrow: 'Inside the app',
      title: 'See what each part does',
      lead: "Drawn from the app's own screens, with sample amounts.",
      capsules: {
        title: 'Every coin is a capsule',
        text: 'Each coin in your Hot and Cold Vaults shows up as a capsule. You see its size at a glance, give it a label, and pick exactly which capsules a payment spends. That way you keep small coins apart from your savings, and you choose between lower fees and more privacy.',
        legendTitle: 'What the colours mean',
        legend: ['Under 100K sats', '100K to 1.1M sats', '1.1M to 11M sats', '0.11 to 1.1 BTC', '1.1 to 11 BTC', '11 BTC or more'],
        legendNote: 'The segments inside a capsule show where it sits within its colour.',
      },
      items: [
        {
          key: 'split',
          title: 'Split send',
          text: 'Send part of a capsule. The rest comes back to you as a change capsule, and you choose where it goes: back to the same vault, to your Hot Vault, or to a Lightning Account for spending.',
        },
        {
          key: 'consolidate',
          title: 'Consolidation',
          text: 'When network fees are low, merge many small capsules into one bigger capsule, so spending it later costs less. Merging links those coins to each other, so leave out any you want to keep apart.',
        },
        {
          key: 'swap',
          title: 'Swaps',
          text: 'Move sats between Strike, CoinOS and your Bark Vault over Lightning, in a few taps. Normal Lightning routing fees apply.',
        },
        {
          key: 'strike',
          title: 'Buy and sell with Strike, and a fiat balance',
          text: 'If you have a Strike account, its fiat balance sits next to your bitcoin on the Home screen. Pick an amount with + and −, then press BUY to buy bitcoin with your fiat balance, or SELL to turn bitcoin back into it.',
          note: 'Strike is not available in every country.',
        },
      ],
    },
    signing: {
      eyebrow: 'Offline Seed-Signing',
      title: 'Turn a spare Android phone into a cold signer',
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
      eyebrow: 'محفظة بيتكوين مجانية ومفتوحة المصدر',
      title: 'الحفظ الذاتي للبيتكوين، خطوة بخطوة',
      lead: 'ابدأ بمدفوعات البرق شبه المجانية. وعندما يكبر رصيدك، يساعدك Cypher Box على نقله إلى خزائن تملك أنت مفاتيحها.',
      note: 'على iPhone وAndroid. برخصة MIT.',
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
          custody: 'لاوصائي، والمفاتيح دون اتصال',
          text: 'مدخرات طويلة الأجل لا تتحرك إلا بموافقة جهاز التوقيع: محفظة عتادية معزولة عن الشبكة، أو هاتف Android احتياطي في وضع التوقيع المعزول.',
        },
        {
          key: 'signing',
          level: 'متقدم',
          name: 'التوقيع المعزول',
          custody: 'دون اتصال، ولا يحفظ عبارة الاسترداد',
          text: 'حوّل هاتف Android احتياطيًا إلى جهاز التوقيع لخزنتك الباردة. ينشئ عبارة الاسترداد من رميات النرد بنفسك، ولا يوقّع إلا والهاتف غير متصل، ثم ينسى عبارة الاسترداد بعد كل توقيع.',
        },
      ],
    },
    features: {
      title: 'لمن يريد أن يفهم ما يملكه من بيتكوين',
      items: [
        {
          icon: 'capsule',
          title: 'كل عملة كبسولة تراها أمامك',
          text: 'كل عملة في خزائنك كبسولة يمكنك تسميتها وتجميعها ونقلها، لتوازن بين الرسوم والخصوصية.',
        },
        {
          icon: 'node',
          title: 'استخدم عقدتك الخاصة',
          text: 'اربط خزائنك بخادم Electrum الخاص بك، حتى لا يعرف أحد غيرك عناوينك ورصيدك.',
        },
        {
          icon: 'code',
          title: 'مجاني ومفتوح المصدر',
          text: 'برخصة MIT. اقرأ الشيفرة، وابنِ التطبيق بنفسك، وأرسل لنا تحسيناتك.',
        },
      ],
    },
    showcase: {
      eyebrow: 'داخل التطبيق',
      title: 'شاهد ما يفعله كل جزء',
      lead: 'هذه الشاشات مرسومة كما يعرضها التطبيق، بمبالغ للتوضيح فقط.',
      capsules: {
        title: 'كل عملة كبسولة',
        text: 'تظهر كل عملة في خزنتك الساخنة والباردة على شكل كبسولة. ترى حجمها بنظرة واحدة، وتضع لها وسمًا، وتختار بالضبط أي الكبسولات تدفع منها. بهذا تُبقي العملات الصغيرة بعيدًا عن مدخراتك، وتختار بين رسوم أقل وخصوصية أكبر.',
        legendTitle: 'ماذا تعني الألوان',
        legend: ['أقل من 100K سات', 'من 100K إلى 1.1M سات', 'من 1.1M إلى 11M سات', 'من 0.11 إلى 1.1 بيتكوين', 'من 1.1 إلى 11 بيتكوين', '11 بيتكوين أو أكثر'],
        legendNote: 'الأجزاء داخل الكبسولة تبيّن أين يقع حجمها ضمن لونها.',
      },
      items: [
        {
          key: 'split',
          title: 'الإرسال الجزئي',
          text: 'أرسل جزءًا من كبسولة، ويعود إليك الباقي في كبسولة الباقي. أنت تختار أين يذهب: إلى الخزنة نفسها، أو إلى خزنتك الساخنة، أو إلى حساب البرق لتنفقه.',
        },
        {
          key: 'consolidate',
          title: 'الدمج',
          text: 'عندما تكون رسوم الشبكة منخفضة، ادمج كبسولات صغيرة كثيرة في كبسولة واحدة أكبر، فيصبح إنفاقها لاحقًا أرخص. الدمج يربط هذه العملات ببعضها، لذا اترك خارجه أي عملة تريد إبقاءها منفصلة.',
        },
        {
          key: 'swap',
          title: 'المبادلة',
          text: 'انقل السات بين Strike وCoinOS وخزنة Bark عبر البرق ببضع نقرات، مع رسوم التوجيه المعتادة في شبكة البرق.',
        },
        {
          key: 'strike',
          title: 'الشراء والبيع مع Strike، ورصيد الفيات',
          text: 'إذا كان لديك حساب في Strike، يظهر رصيد الفيات بجانب البيتكوين في الشاشة الرئيسية. اختر المبلغ بزرّي + و−، ثم اضغط شراء لتشتري بيتكوين من رصيد الفيات، أو بيع لتحوّل البيتكوين إليه.',
          note: 'Strike غير متاح في كل البلدان.',
        },
      ],
    },
    signing: {
      eyebrow: 'التوقيع المعزول',
      title: 'حوّل هاتف Android احتياطيًا إلى جهاز توقيع بارد',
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
    community: {
      warning: 'لا تشارك كلمات عبارة الاسترداد أو مفاتيحك الخاصة مع أي أحد.',
      warningNote: 'لن يطلبها منك أحد من Cypher Box أبدًا.',
      title: 'انضم إلى المجتمع',
      text: 'شاركنا تجربتك وملاحظاتك وأسئلتك التقنية في مجتمعنا مفتوح المصدر ودعم المستخدمين على Telegram.',
    },
  },
};
