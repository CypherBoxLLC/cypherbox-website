// Words that appear inside the drawings of the app's screens. They are the app's own strings (loc/en.json and
// loc/ar.json in the Cypher Box repo), so the drawings read like the app in each language. The sample capsule
// labels at the end are made up for the drawings.
import type { Lang } from '../i18n';

export interface AppUi {
  sats: string;
  btc: string;
  connected: string;
  refreshing: string;
  barkVault: string;
  hotVault: string;
  coldVault: string;
  bitcoinNetwork: string;
  seedSigning: string;
  signTransaction: string;
  checkAddress: string;
  multisigWallets: string;
  colCapsules: string;
  colSize: string;
  colLabel: string;
  colSelect: string;
  selectedSize: string;
  consolidate: string;
  send: string;
  topUp: string;
  moveToCold: string;
  capsulesSelected: string;
  recipientGets: string;
  changeCapsule: string;
  sweepChangeTo: string;
  networkFee: string;
  batchCapsules: string;
  batchedSize: string;
  total: string;
  withdrawFrom: string;
  topupFrom: string;
  topupTo: string;
  sendTo: string;
  /** Site notes on the Withdraw drawing, not app text: which network each row of tiles is on. */
  lightningProviders: string;
  bitcoinNetwork: string;
  depositTo: string;
  fiatBalance: string;
  buy: string;
  sell: string;
  sampleLabels: { savings: string; exchange: string; change: string; tips: string };
}

export const appUi: Record<Lang, AppUi> = {
  en: {
    sats: 'sats',
    btc: 'BTC',
    connected: 'Connected',
    refreshing: '+ Refreshing {amount}',
    barkVault: 'Bark Vault',
    hotVault: 'Hot Vault',
    coldVault: 'Cold Vault',
    bitcoinNetwork: 'Bitcoin Network',
    seedSigning: 'Offline Seed-Signing',
    signTransaction: 'Sign a Transaction (.PSBT)',
    checkAddress: 'Receive - Check Address',
    multisigWallets: 'Multisig Wallets',
    colCapsules: 'Capsules',
    colSize: 'Size',
    colLabel: 'Label',
    colSelect: 'Select',
    selectedSize: 'Size of selected capsules:',
    consolidate: 'Consolidate',
    send: 'Send',
    topUp: 'Top-up',
    moveToCold: 'Move to Cold Vault',
    capsulesSelected: 'Capsules selected:',
    recipientGets: 'Recipient will get:',
    changeCapsule: 'Change capsule',
    sweepChangeTo: 'Sweep change to:',
    networkFee: 'Network fee:',
    batchCapsules: 'Batch Capsules',
    batchedSize: 'Batched capsule size:',
    total: 'Total: {amount}',
    withdrawFrom: 'WITHDRAW FROM',
    topupFrom: 'TOP-UP FROM',
    topupTo: 'TOP-UP TO',
    sendTo: 'SEND TO',
    lightningProviders: 'Lightning Network providers',
    bitcoinNetwork: 'Bitcoin Network',
    depositTo: 'DEPOSIT TO',
    fiatBalance: 'Fiat Balance',
    buy: '₿UY',
    sell: 'SELL',
    sampleLabels: { savings: 'Savings', exchange: 'Exchange', change: 'Change', tips: 'Tips' },
  },
  ar: {
    sats: 'سات',
    btc: 'بيتكوين',
    connected: 'متصل',
    refreshing: '+ جارٍ تجديد {amount}',
    barkVault: 'خزنة Bark',
    hotVault: 'الخزنة الساخنة',
    coldVault: 'الخزنة الباردة',
    bitcoinNetwork: 'شبكة البيتكوين',
    seedSigning: 'التوقيع المعزول',
    signTransaction: 'توقيع معاملة (ملف PSBT)',
    checkAddress: 'استلام - التحقق من العنوان',
    multisigWallets: 'المحافظ متعددة التوقيعات',
    colCapsules: 'الكبسولات',
    colSize: 'الحجم',
    colLabel: 'الوسم',
    colSelect: 'تحديد',
    selectedSize: 'حجم الكبسولات المحددة:',
    consolidate: 'دمج',
    send: 'إرسال',
    topUp: 'شحن',
    moveToCold: 'النقل إلى الخزنة الباردة',
    capsulesSelected: 'الكبسولات المحددة:',
    recipientGets: 'سيحصل المستلم على:',
    changeCapsule: 'كبسولة الباقي',
    sweepChangeTo: 'نقل الباقي إلى:',
    networkFee: 'رسوم الشبكة:',
    batchCapsules: 'تجميع الكبسولات',
    batchedSize: 'حجم الكبسولة المجمّعة:',
    total: 'الإجمالي: {amount}',
    withdrawFrom: 'السحب من',
    topupFrom: 'الشحن من',
    topupTo: 'الشحن إلى',
    sendTo: 'الإرسال إلى',
    lightningProviders: 'مزوّدو شبكة البرق',
    bitcoinNetwork: 'شبكة البيتكوين',
    depositTo: 'الإيداع إلى',
    fiatBalance: 'رصيد الفيات',
    buy: 'شراء',
    sell: 'بيع',
    sampleLabels: { savings: 'مدخرات', exchange: 'منصة', change: 'باقي', tips: 'إكراميات' },
  },
};

/** 640000 → "640,000 sats"; a million and more in BTC, as the app's formatCapsuleAmount does. */
export function capsuleAmount(sats: number, lang: Lang): string {
  const u = appUi[lang];
  if (sats < 1_000_000) return `${sats.toLocaleString('en-US')} ${u.sats}`;
  const btc = (sats / 100_000_000).toFixed(8).replace(/\.?0+$/, '');
  return `${btc} ${u.btc}`;
}

/** 685000 → "685K sats", as the app's Lightning rings and Bark card show it. */
export function shortSats(sats: number, lang: Lang): string {
  const u = appUi[lang];
  const fig = sats >= 1_000_000 ? `${+(sats / 1_000_000).toFixed(2)}M` : sats >= 1000 ? `${+(sats / 1000).toFixed(2)}K` : String(sats);
  return `${fig} ${u.sats}`;
}

export function fill(template: string, amount: string): string {
  return template.replace('{amount}', amount);
}
