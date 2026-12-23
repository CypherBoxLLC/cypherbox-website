// The people behind Cypher Box, shown near the end of the Home page (src/components/TeamSection.astro).
// Names stay in Latin letters on both pages, because they match each person's public profiles.
// Photos live in src/assets/people: the two portraits come from bitcoin21.io, Ahmed Ibrahim sent his own, and the rest
// are each person's GitHub, X or LinkedIn profile picture, copied here so visitors never load anything from those sites.
import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n';
import basemPortrait from '../assets/people/basem-alasi.jpg';
import soolyPortrait from '../assets/people/sooly-kobayashi.jpg';
import ghBamskki from '../assets/people/gh-bamskki.jpg';
import ghS00ly from '../assets/people/gh-s00ly.jpg';
import ghSadeeqaji from '../assets/people/gh-sadeeqaji.jpg';
import ghShoaib from '../assets/people/gh-shoaiburrehman.jpg';
import ghRavi from '../assets/people/gh-ravi-kanhasofttech.jpg';
import ahmedPhoto from '../assets/people/ahmed-ibrahim.jpg';
import ghAhmeddh from '../assets/people/gh-ahmeddh.png';
import ghAli from '../assets/people/gh-achapptoyou.jpg';
import ghMrHodl from '../assets/people/gh-mrhodlx.jpg';
import ghMarah from '../assets/people/gh-marah-alasi.jpg';
import xAziz from '../assets/people/x-azalmershed.jpg';
import liMustafa from '../assets/people/li-mustafa-alahmid.jpg';
import xMajed from '../assets/people/x-majied-akram.jpg';

export type LinkKind = 'x' | 'linkedin' | 'github';
export interface ProfileLink {
  kind: LinkKind;
  href: string;
}
type Words = Record<Lang, string>;

export interface Member {
  name: string;
  photo?: ImageMetadata;
  role: Words;
  bio?: Words;
  // turns the first place this text appears in the bio into a link
  bioLink?: { text: string; href: string };
  links: ProfileLink[];
}
export interface Reviewer {
  name: string;
  photo?: ImageMetadata;
  note?: Words;
  links: ProfileLink[];
}
export interface Contributor {
  name: string;
  login: string;
  photo: ImageMetadata;
}

const basemLinks: ProfileLink[] = [
  { kind: 'x', href: 'https://x.com/Bamskki' },
  { kind: 'linkedin', href: 'https://www.linkedin.com/in/basem-alasi/' },
  { kind: 'github', href: 'https://github.com/Bamskki' },
];
// Ahmed Ibrahim goes by Djobs online (GitHub Ahmeddh) and reviews security as 0bytes, from ZeroBytes.
const ahmedLinks: ProfileLink[] = [
  { kind: 'x', href: 'https://x.com/AhmedDjobs' },
  { kind: 'linkedin', href: 'https://www.linkedin.com/in/ahmeddjobs/' },
  { kind: 'github', href: 'https://github.com/Ahmeddh' },
];
const soolyLinks: ProfileLink[] = [
  { kind: 'x', href: 'https://x.com/NeowealthLLC' },
  { kind: 'linkedin', href: 'https://www.linkedin.com/in/sooly' },
  { kind: 'github', href: 'https://github.com/s00ly' },
];

export const members: Member[] = [
  {
    name: 'Basem Alasi',
    photo: basemPortrait,
    role: { en: 'Founder', ar: 'المؤسس' },
    bio: {
      en: 'Systems engineer and designer of Cypher Box. Also founder of B21 Media, a leading Arabic platform for Bitcoin research and education.',
      ar: 'مهندس نظم ومصمم تطبيق Cypher Box. وهو أيضًا مؤسس B21 Media، من أبرز المنصات العربية لأبحاث البيتكوين وتعليمه.',
    },
    bioLink: { text: 'B21 Media', href: 'https://bitcoin21.io' },
    links: basemLinks,
  },
  {
    name: 'Sooly Kobayashi',
    photo: soolyPortrait,
    role: { en: 'Business advisor', ar: 'مستشار أعمال' },
    bio: {
      en: 'Founder of NeoWealth, which helps high-net-worth individuals, family offices and companies in the MENA region use Bitcoin.',
      ar: 'مؤسس شركة NeoWealth التي تساعد الأفراد ذوي الملاءة المالية العالية والمكاتب العائلية والشركات في منطقة الشرق الأوسط وشمال أفريقيا على استخدام البيتكوين.',
    },
    links: soolyLinks,
  },
  {
    name: 'Ahmed Ibrahim',
    photo: ahmedPhoto,
    role: { en: 'Full stack engineer', ar: 'مهندس برمجيات Full Stack' },
    bio: {
      en: 'Technical product strategist and cybersecurity advisor at ZeroBytes.',
      ar: 'يخطط للمنتجات التقنية ويقدّم الاستشارات في الأمن الرقمي في ZeroBytes.',
    },
    links: ahmedLinks,
  },
  {
    name: 'Marah Alasi',
    photo: ghMarah,
    role: { en: 'UI/UX designer', ar: 'مصممة واجهات وتجربة المستخدم' },
    bio: {
      en: 'Junior engineer and game artist.',
      ar: 'مهندسة برمجيات مبتدئة وفنانة ألعاب.',
    },
    links: [
      { kind: 'linkedin', href: 'https://www.linkedin.com/in/marah-alasi-0637351b0/' },
      { kind: 'github', href: 'https://github.com/Marah-Alasi' },
    ],
  },
];

export const reviewers: Reviewer[] = [
  {
    name: 'MrHodl',
    photo: ghMrHodl,
    note: { en: 'Founder of EntropyLab', ar: 'مؤسس EntropyLab' },
    links: [
      { kind: 'x', href: 'https://x.com/mrhodl' },
      { kind: 'github', href: 'https://github.com/MrHodlX' },
    ],
  },
  {
    name: 'Sooly Kobayashi',
    photo: soolyPortrait,
    note: { en: 'NeoWealth', ar: 'NeoWealth' },
    links: soolyLinks,
  },
  {
    name: '0bytes',
    photo: ghAhmeddh,
    note: { en: 'ZeroBytes, Ahmed Ibrahim', ar: 'ZeroBytes، Ahmed Ibrahim' },
    links: ahmedLinks,
  },
  { name: 'max', links: [] },
];

// People who helped fund Cypher Box, in the order the founder gave them.
export const backers: Reviewer[] = [
  {
    name: 'Aziz A. AlMershed',
    photo: xAziz,
    links: [{ kind: 'x', href: 'https://x.com/AzAlMershed' }],
  },
  {
    name: 'Sooly Kobayashi',
    photo: soolyPortrait,
    links: soolyLinks,
  },
  {
    name: 'Mustafa Alahmid',
    photo: liMustafa,
    links: [{ kind: 'linkedin', href: 'https://www.linkedin.com/in/mustafa-alahmid-a01693158/' }],
  },
  {
    name: 'Majed',
    photo: xMajed,
    links: [{ kind: 'x', href: 'https://x.com/Majied_Akram' }],
  },
];

// Everyone with commits in github.com/CypherBoxLLC/Cypher-Box, most commits first (read 2026-12-22). The project's
// own account is left out. Shoaib's three accounts (shoaiburrehman, shoaib-webook, shoaib-bht) count as one.
export const contributors: Contributor[] = [
  { name: 'Basem Alasi', login: 'Bamskki', photo: ghBamskki },
  { name: 'Shoaib Ur Rehman Khan', login: 'shoaiburrehman', photo: ghShoaib },
  { name: 'Sadiq Mustapha Aji', login: 'sadeeqaji', photo: ghSadeeqaji },
  { name: 'Ravi', login: 'ravi-kanhasofttech', photo: ghRavi },
  { name: 'Sooly Kobayashi', login: 's00ly', photo: ghS00ly },
  { name: 'Ahmed Ibrahim', login: 'Ahmeddh', photo: ahmedPhoto },
  { name: 'Ali', login: 'achapptoyou', photo: ghAli },
];

export const teamWords = {
  en: {
    eyebrow: 'Team',
    title: 'The people behind Cypher Box',
    reviewersTitle: 'Security reviewers',
    reviewersText: "They read the app's code and reported what they found privately, so it could be fixed.",
    contributorsTitle: 'Code contributors',
    contributorsText: 'Everyone who has added code to the app on GitHub.',
    contributorsAll: 'All contributors on GitHub',
    backersTitle: 'Backers',
    backersText: 'They helped fund the development of Cypher Box.',
    on: { x: 'on X', linkedin: 'on LinkedIn', github: 'on GitHub' },
  },
  ar: {
    eyebrow: 'الفريق',
    title: 'من يقف وراء Cypher Box',
    reviewersTitle: 'مراجعو الأمان',
    reviewersText: 'قرؤوا كود التطبيق وأبلغونا بما وجدوه بشكل خاص، لنصلحه.',
    contributorsTitle: 'المساهمون في الكود',
    contributorsText: 'كل من أضاف كودًا إلى التطبيق على GitHub.',
    contributorsAll: 'كل المساهمين على GitHub',
    backersTitle: 'الداعمون',
    backersText: 'ساهموا في تمويل تطوير Cypher Box.',
    on: { x: 'على X', linkedin: 'على LinkedIn', github: 'على GitHub' },
  },
} satisfies Record<Lang, unknown>;

export const contributorsPage = 'https://github.com/CypherBoxLLC/Cypher-Box/graphs/contributors';
