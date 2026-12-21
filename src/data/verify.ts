// Copy for the /verify/ page (how to check the app). Lines may hold `code` and [links](href), which
// src/components/Inline.astro renders. The commands, file names and fingerprints come from src/data/release.ts, so
// they follow each release. Arabic uses the digits 1 2 3.
import type { Lang } from '../i18n';
import { SITE } from './site';
import { APK_RELEASE, KEYS, REPO_DOCS } from './release';

export interface VerifyStep {
  key: 'file' | 'signature' | 'tag' | 'build';
  title: string;
  /** Lines before the command. */
  before: string[];
  /** Lines after the command. */
  after: string[];
}

export interface VerifyCopy {
  metaTitle: string;
  description: string;
  eyebrow: string;
  title: string;
  lead: string;
  get: {
    title: string;
    lines: string[];
    apkLabel: string;
    apkName: string;
    fileLabel: string;
    download: string;
    releasePage: string;
    note: string;
  };
  publishes: { title: string; intro: string; items: string[] };
  steps: VerifyStep[];
  /** Shown under the step 2 command: the APK key, then the Google Play key. */
  apkKey: string;
  playKey: string;
  playKeyAfter: string;
  /** Shown in step 3 before the commands. */
  gpgKey: string;
  gpgGet: string;
  iphone: { title: string; lines: string[] };
  more: { title: string; items: string[] };
}

const F = APK_RELEASE.file;

export const verify: Record<Lang, VerifyCopy> = {
  en: {
    metaTitle: 'Verify the Cypher Box app | Cypher Box',
    description:
      'How to verify the Cypher Box app against its source code: the SHA-256 of the file, the signing key, the signed source tag, and a reproducible build.',
    eyebrow: 'Verify the app',
    title: 'Verify Cypher Box against its source code',
    lead: "Cypher Box is open source, so you don't have to take our word for what you install. On Android you can check the file, its signature and the source it came from, and even rebuild it yourself.",
    get: {
      title: 'Get the app',
      lines: [
        `On iPhone, from the [App Store](${SITE.appStore}). On Android, from [Google Play](${SITE.googlePlay}), or as the APK from our [releases on GitHub](${SITE.githubReleases}) if you don't use Google Play.`,
        'Only download Cypher Box from these links, never from a link someone sends you.',
      ],
      apkLabel: 'Latest APK',
      apkName: `Cypher Box ${APK_RELEASE.version}`,
      fileLabel: 'File',
      download: 'Download the APK',
      releasePage: 'Release page',
      note: "The Google Play app and the APK are signed with different keys, so one can't be installed over the other. Switching means uninstalling first, and on a wallet that means restoring it from your backup.",
    },
    publishes: {
      title: 'What every release publishes',
      intro: `Each [release on GitHub](${SITE.githubReleases}) lists:`,
      items: [
        'the source commit it was built from, with a git tag signed with our OpenPGP key',
        'the APK, signed with our key, and its SHA-256',
        'the Android bundle (AAB) we upload to Google Play, before signing, and its SHA-256',
        'the build container it was made in, pinned by its digest',
        'the SHA-256 of our reference build, which anyone can rebuild (step 4)',
      ],
    },
    steps: [
      {
        key: 'file',
        title: '1. Check the file',
        before: ['Download the APK on a computer and work out its SHA-256. On a Mac or Linux:'],
        after: [
          `On Windows, use \`certutil -hashfile ${F} SHA256\`. The result must match the SHA-256 above and the one on the release page, where GitHub also shows each file's SHA-256 next to it.`,
        ],
      },
      {
        key: 'signature',
        title: '2. Check the signature',
        before: [
          "Every Android app is signed, and Android refuses any update that isn't signed with the same key. So once your first install is the real one, nothing else can replace it. To check the APK, use `apksigner` from Android's build tools:",
        ],
        after: [],
      },
      {
        key: 'tag',
        title: '3. Check the source',
        before: [],
        after: [
          "Look for \"Good signature\" and the fingerprint above. GPG also warns that the key isn't certified: that only means you haven't marked it as trusted yourself. GitHub shows these tags as Verified too.",
        ],
      },
      {
        key: 'build',
        title: '4. Rebuild it yourself',
        before: [
          `Cypher Box's Android builds are reproducible: the same source gives the same file, byte for byte. Every release is built in a pinned build container ([Dockerfile.build](${REPO_DOCS.dockerfile})), and [our build check](${REPO_DOCS.buildVerify}) builds it on two different machines and fails if they differ by a single byte. To rebuild a release yourself you need Docker (our own checks run on Linux, x86-64):`,
        ],
        after: [
          "It prints the SHA-256 of the bundle it built, which must match the reference build's SHA-256 in the release notes.",
          `The app you install differs from that reference build only where two settings are filled in that the public code leaves out: the key for our notification server and the ID for Google sign-in. The release notes list the few files where they land, and every other file is identical. [BUILD.md](${REPO_DOCS.build}) has the details.`,
        ],
      },
    ],
    apkKey: 'It must show this certificate SHA-256 (apksigner prints it in lower case, without the colons):',
    playKey: 'The app from Google Play carries the key Google Play holds for Cypher Box instead:',
    playKeyAfter: `To check it, copy the app off your phone with adb. Our [SECURITY.md](${REPO_DOCS.security}) has the commands.`,
    gpgKey: 'We sign every release tag with our OpenPGP key. Its fingerprint is:',
    gpgGet: `Get the key from [GitHub](${KEYS.gpgUrl}), then check the tag:`,
    iphone: {
      title: 'And on iPhone?',
      lines: [
        'Apple encrypts and re-signs every App Store app, so nobody can compare the app on an iPhone with one they built from our code. There you have to trust that the app Apple delivers came from the public source.',
      ],
    },
    more: {
      title: 'More detail',
      items: [
        `[SECURITY.md](${REPO_DOCS.security}): how to check a Google Play install, step by step`,
        `[BUILD.md](${REPO_DOCS.build}): the full build, and what the reproducible check covers`,
        '[Seed-Signing guide](/offline-seed-signing-guide/): the same checks for a signing phone',
      ],
    },
  },

  ar: {
    metaTitle: 'تحقّق من تطبيق Cypher Box | Cypher Box',
    description:
      'كيف تطابق تطبيق Cypher Box مع شيفرته المصدرية: بصمة SHA-256 للملف، ومفتاح التوقيع، والوسم الموقّع للشيفرة، وإعادة البناء بنفسك.',
    eyebrow: 'تحقّق من التطبيق',
    title: 'طابق Cypher Box مع شيفرته المصدرية',
    lead: 'Cypher Box مفتوح المصدر، فلا تحتاج إلى أن تثق بكلامنا. على Android تستطيع أن تفحص الملف وتوقيعه والشيفرة التي جاء منها، وأن تبنيه بنفسك أيضًا.',
    get: {
      title: 'حمّل التطبيق',
      lines: [
        `على iPhone من [App Store](${SITE.appStore}). وعلى Android من [Google Play](${SITE.googlePlay})، أو حمّل ملف APK من [صفحة الإصدارات على GitHub](${SITE.githubReleases}) إن كنت لا تستخدم Google Play.`,
        'لا تحمّل Cypher Box إلا من هذه الروابط، ولا تحمّله أبدًا من رابط يرسله لك أحد.',
      ],
      apkLabel: 'آخر ملف APK',
      apkName: `Cypher Box ${APK_RELEASE.version}`,
      fileLabel: 'الملف',
      download: 'حمّل ملف APK',
      releasePage: 'صفحة الإصدار',
      note: 'تطبيق Google Play وملف APK موقّعان بمفتاحين مختلفين، فلا يمكن تثبيت أحدهما فوق الآخر. للانتقال بينهما احذف التطبيق أولًا، ثم استعد محفظتك من النسخة الاحتياطية.',
    },
    publishes: {
      title: 'ماذا ننشر مع كل إصدار',
      intro: `في كل [إصدار على GitHub](${SITE.githubReleases}) تجد:`,
      items: [
        'نسخة الشيفرة (commit) التي صنعنا منها الإصدار، مع وسم (tag) موقّع بمفتاح OpenPGP الخاص بنا',
        'ملف APK موقّعًا بمفتاحنا، وبصمته SHA-256',
        'حزمة Android (AAB) التي نرفعها إلى Google Play قبل توقيعها، وبصمتها SHA-256',
        'حاوية البناء (container) التي صنعناه فيها، ثابتة ببصمتها',
        'بصمة SHA-256 للبناء المرجعي، الذي يستطيع أي أحد أن يعيد بناءه (الخطوة 4)',
      ],
    },
    steps: [
      {
        key: 'file',
        title: '1. افحص الملف',
        before: ['حمّل ملف APK على حاسوبك واحسب بصمته SHA-256. على Mac أو Linux:'],
        after: [
          `وعلى Windows استخدم الأمر \`certutil -hashfile ${F} SHA256\`. يجب أن تطابق النتيجة البصمة المكتوبة أعلاه والبصمة في صفحة الإصدار، حيث يعرض GitHub أيضًا بصمة كل ملف بجانبه.`,
        ],
      },
      {
        key: 'signature',
        title: '2. افحص التوقيع',
        before: [
          'كل تطبيق Android موقّع، ويرفض Android أي تحديث لا يحمل توقيع المفتاح نفسه. فإذا كان أول تثبيت أصليًا، لا يستطيع أي تطبيق آخر أن يحلّ محلّه. لفحص ملف APK استخدم أداة `apksigner` من أدوات Android للمطوّرين:',
        ],
        after: [],
      },
      {
        key: 'tag',
        title: '3. افحص الشيفرة',
        before: [],
        after: [
          'ابحث عن عبارة "Good signature" وعن البصمة أعلاه. وسيحذّرك GPG أن المفتاح غير موثّق، ومعنى ذلك فقط أنك لم تعلّمه بنفسك كمفتاح موثوق. ويعرض GitHub هذه الوسوم أيضًا بعلامة Verified.',
        ],
      },
      {
        key: 'build',
        title: '4. ابنِ التطبيق بنفسك',
        before: [
          `يمكن إعادة إنتاج بناء Cypher Box على Android: الشيفرة نفسها تعطي الملف نفسه، بايتًا ببايت. نبني كل إصدار داخل حاوية بناء ثابتة ([Dockerfile.build](${REPO_DOCS.dockerfile}))، و[فحص البناء](${REPO_DOCS.buildVerify}) يبنيه على جهازين مختلفين ويفشل إن اختلفا ولو في بايت واحد. لتعيد بناء إصدار بنفسك تحتاج إلى Docker، وفحوصنا تعمل على Linux بمعالج x86-64. شغّل:`,
        ],
        after: [
          'يطبع الأمر بصمة SHA-256 للحزمة التي بناها، ويجب أن تطابق بصمة البناء المرجعي في ملاحظات الإصدار.',
          `ولا يختلف التطبيق الذي تثبّته عن البناء المرجعي إلا في الأماكن التي نضع فيها إعدادين لا تحتويهما الشيفرة العامة: مفتاح خادم الإشعارات، ومعرّف تسجيل الدخول بحساب Google. تذكر ملاحظات الإصدار الملفات القليلة التي يقعان فيها، وكل ملف آخر مطابق تمامًا. التفاصيل في [BUILD.md](${REPO_DOCS.build}) (بالإنجليزية).`,
        ],
      },
    ],
    apkKey: 'يجب أن تظهر بصمة الشهادة هذه (تكتبها apksigner بأحرف صغيرة ودون النقطتين):',
    playKey: 'أما التطبيق من Google Play فيحمل المفتاح الذي يحفظه Google Play لتطبيق Cypher Box:',
    playKeyAfter: `لفحصه انسخ التطبيق من هاتفك بأداة adb، وتجد الأوامر في ملف [SECURITY.md](${REPO_DOCS.security}) (بالإنجليزية).`,
    gpgKey: 'نوقّع وسم كل إصدار بمفتاح OpenPGP الخاص بنا، وهذه بصمته:',
    gpgGet: `خذ المفتاح من [GitHub](${KEYS.gpgUrl})، ثم افحص الوسم:`,
    iphone: {
      title: 'وعلى iPhone؟',
      lines: [
        'تشفّر Apple كل تطبيق في App Store وتعيد توقيعه، فلا يستطيع أحد أن يقارن التطبيق على iPhone بنسخة يبنيها بنفسه من شيفرتنا. لذلك عليك هنا أن تثق بأن التطبيق الذي تسلّمه Apple جاء من الشيفرة العامة.',
      ],
    },
    more: {
      title: 'للمزيد',
      items: [
        `[SECURITY.md](${REPO_DOCS.security}): كيف تفحص تطبيق Google Play خطوة بخطوة (بالإنجليزية)`,
        `[BUILD.md](${REPO_DOCS.build}): البناء كاملًا، وما يغطّيه فحص إعادة الإنتاج (بالإنجليزية)`,
        '[دليل التوقيع المعزول](/offline-seed-signing-guide/): الفحوص نفسها لهاتف التوقيع (بالإنجليزية)',
      ],
    },
  },
};

/** The commands for each step, the same in both languages. */
export const VERIFY_COMMANDS: Record<VerifyStep['key'], string> = {
  file: `shasum -a 256 ${F}`,
  signature: `apksigner verify --print-certs ${F}`,
  tag: [
    `curl -sL ${KEYS.gpgUrl} | gpg --import`,
    'git clone https://github.com/CypherBoxLLC/Cypher-Box.git',
    'cd Cypher-Box',
    `git tag -v ${APK_RELEASE.tag}`,
  ].join('\n'),
  build: [`git checkout ${APK_RELEASE.tag}`, 'make repro-build'].join('\n'),
};
