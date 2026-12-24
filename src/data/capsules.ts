// Words for the capsules: the section on the Home page and the /capsules/ page. The colour descriptions, the fees and
// privacy notes, the recommendations and the warning follow the app's Capsule Cheat Sheet (vault.capsule_catalog in
// the app's loc files), and button and screen names are the app's own words in each language.
import type { Lang } from '../i18n';
import type { IconName } from '../components/Icon.astro';

export type CapsuleActionKey = 'send' | 'split' | 'consolidate' | 'topup' | 'move' | 'label';

export interface CapsuleAction {
  key: CapsuleActionKey;
  icon: IconName;
  title: string;
  /** One line for the Home page. */
  short: string;
  /** The steps on the capsules page. */
  steps: string[];
  note?: string;
}

export interface CapsulesCopy {
  eyebrow: string;
  title: string;
  text: string;
  legendTitle: string;
  /** One per band in CAPSULE_LEGEND: the range, and what that size is usually for. */
  legend: { range: string; about: string }[];
  legendNote: string;
  actionsTitle: string;
  actions: CapsuleAction[];
  more: string;
  page: {
    metaTitle: string;
    description: string;
    lead: string;
    actionsLead: string;
    feesTitle: string;
    fees: string[];
    recTitle: string;
    recs: string[];
    warning: string;
    back: string;
  };
}

export const capsules: Record<Lang, CapsulesCopy> = {
  en: {
    eyebrow: 'Coin control',
    title: 'Every coin is a capsule (UTXO)',
    text: 'Each coin in your Hot and Cold Vaults, called a UTXO, shows up as a capsule. You see its size at a glance, give it a label, and pick exactly which capsules a payment spends. That way you keep small coins apart from your savings, and you choose between lower fees and more privacy.',
    legendTitle: 'What the colours mean',
    legend: [
      { range: 'Under 100K sats', about: 'Small amounts, like loose change. They cost the most in fees for their size.' },
      { range: '100K to 1.1M sats', about: 'Everyday spending.' },
      { range: '1.1M to 11M sats', about: 'Mid-size savings.' },
      { range: '0.11 to 1.1 BTC', about: 'Significant holdings.' },
      { range: '1.1 to 11 BTC', about: 'Large savings.' },
    ],
    legendNote: 'The segments inside a capsule show where it sits within its colour.',
    actionsTitle: 'What you can do with capsules',
    actions: [
      {
        key: 'send',
        icon: 'arrow',
        title: 'Send exactly the capsules you pick',
        short: 'Tick the capsules a payment should spend, and only those leave your vault.',
        steps: [
          'Open your Hot or Cold Vault from the Home screen and go to the Capsules tab.',
          'Tick the capsules you want to spend. Their total shows under the list.',
          'Press Send, enter the address and the amount, check the network fee, and confirm. A payment from the Cold Vault also needs your signer.',
        ],
        note: 'If you tick more capsules than the amount needs, the app still spends all of them, and the extra ones add to the network fee.',
      },
      {
        key: 'split',
        icon: 'split',
        title: 'Split send',
        short: 'Send part of a capsule. The rest comes back to you as a change capsule.',
        steps: [
          'Tick a capsule bigger than the amount you want to send, press Send, and enter the amount.',
          'The review screen shows what the recipient will get and the change capsule that comes back to you.',
          'Under Sweep change to, choose where the change goes: back to the same vault, to your Hot Vault, or to a Lightning Account for spending.',
        ],
        note: 'A small change capsule is better off in a Lightning Account, for quick spending, or in your Hot Vault, where you can consolidate it later.',
      },
      {
        key: 'consolidate',
        icon: 'merge',
        title: 'Consolidate',
        short: 'When fees are low, merge small capsules into one that costs less to spend later.',
        steps: [
          'Wait for a time when network fees are low.',
          'Tick the small capsules you want to merge and press Consolidate.',
          'The Batch Capsules screen shows the capsules you picked, the size of the new capsule and the network fee. Confirm to merge them into one capsule.',
        ],
        note: 'Merging links those coins to each other for anyone who follows the transactions, so leave out any you want to keep apart.',
      },
      {
        key: 'topup',
        icon: 'bolt',
        title: 'Top-up',
        short: 'Send capsules from a vault to Strike, CoinOS or your Bark Vault, to spend over Lightning.',
        steps: [
          'Tick the capsules you want to send to Lightning and press Top-up.',
          'Choose where they go: Strike, CoinOS or your Bark Vault.',
          'Check the address and the network fee, and confirm. The sats arrive once the transaction confirms on the Bitcoin network.',
        ],
        note: 'You can also start from Top-up on the Home screen: pick the vault under TOP-UP FROM, the account under TOP-UP TO, then the capsules.',
      },
      {
        key: 'move',
        icon: 'swap',
        title: 'Move between vaults',
        short: 'Move capsules from your Hot Vault to your Cold Vault, or back.',
        steps: [
          'In your Hot Vault, tick the capsules to move and press Move to Cold Vault.',
          'Check the Cold Vault address on your signer before you confirm.',
          'In your Cold Vault the same button reads Move to Hot Vault. Like every payment from the Cold Vault, it needs your signer.',
        ],
      },
      {
        key: 'label',
        icon: 'tag',
        title: 'Label your capsules',
        short: 'Note where each capsule came from, so you know which coins to keep apart.',
        steps: [
          'When a new capsule arrives in your Hot or Cold Vault, the app opens a Capsule received window.',
          'Write a label, or pick P2P, Exchange, Income or Gift, and press Save label. You can pick more than one.',
          'The label then shows in the Label column of the Capsules tab.',
        ],
      },
    ],
    more: 'Learn more about coin control',
    page: {
      metaTitle: 'Capsules and coin control | Cypher Box',
      description:
        'How Cypher Box shows each coin as a capsule, what the colours mean, and how to send, split, consolidate, top up, move and label capsules.',
      lead: 'Each coin in your Hot and Cold Vaults, called a UTXO, shows up as a capsule. Choosing which coins a payment spends is called coin control. It decides how much you pay in fees, and how much each payment tells other people about you.',
      actionsLead: "All of this happens in a vault's Capsules tab. Open your Hot or Cold Vault from the Home screen, then go to Capsules.",
      feesTitle: 'Fees and change',
      fees: [
        'Small capsules cost more to spend. You pay the network fee for the size of a transaction, and every capsule you spend makes it bigger, a bit like paying with a handful of small coins. Spending many white capsules at once makes a large transaction with a high fee.',
        'There is also privacy. Each capsule has its own history. If you pay for something small with a big capsule, the rest comes back to you as a change capsule, and the person you paid can see how big the capsule was. That hints that you hold more bitcoin.',
      ],
      recTitle: 'Recommendations',
      recs: [
        'Use small capsules for everyday payments.',
        'Keep bigger capsules for long-term savings.',
        'Now and then, consolidate small capsules when fees are low, unless you plan to spend them soon.',
        'Label your capsules with where they came from, so you can keep track of them and decide how to spend them.',
      ],
      warning:
        'Never spend capsules from an exchange account in the same transaction as capsules you got directly, whether you bought them from a person, earned them or received them as a gift. Spending them together links them on the blockchain and hurts the privacy of both.',
      back: 'Back to the Home page',
    },
  },

  ar: {
    eyebrow: 'التحكم في العملات',
    title: 'كل عملة كبسولة (UTXO)',
    text: 'تظهر كل عملة (UTXO) في خزنتك الساخنة والباردة على شكل كبسولة. ترى حجمها بنظرة واحدة، وتضع لها وسمًا، وتختار بالضبط أي الكبسولات تدفع منها. بهذا تُبقي العملات الصغيرة بعيدًا عن مدخراتك، وتختار بين رسوم أقل وخصوصية أكبر.',
    legendTitle: 'ماذا تعني الألوان',
    legend: [
      { range: 'أقل من 100K سات', about: 'مبالغ صغيرة مثل الفكة. رسوم إنفاقها هي الأعلى نسبةً إلى حجمها.' },
      { range: 'من 100K إلى 1.1M سات', about: 'للإنفاق اليومي.' },
      { range: 'من 1.1M إلى 11M سات', about: 'مدخرات متوسطة.' },
      { range: 'من 0.11 إلى 1.1 بيتكوين', about: 'مبالغ كبيرة.' },
      { range: 'من 1.1 إلى 11 بيتكوين', about: 'مدخرات كبيرة جدًا.' },
    ],
    legendNote: 'الأجزاء داخل الكبسولة تبيّن أين يقع حجمها ضمن لونها.',
    actionsTitle: 'ماذا يمكنك أن تفعل بالكبسولات',
    actions: [
      {
        key: 'send',
        icon: 'arrow',
        title: 'أرسل الكبسولات التي تختارها فقط',
        short: 'حدّد الكبسولات التي تدفع منها، ولن يخرج من خزنتك غيرها.',
        steps: [
          'افتح خزنتك الساخنة أو الباردة من الشاشة الرئيسية، ثم اذهب إلى تبويب الكبسولات.',
          'حدّد الكبسولات التي تريد إنفاقها. يظهر مجموعها تحت القائمة.',
          'اضغط إرسال، واكتب العنوان والمبلغ، وتحقّق من رسوم الشبكة، ثم أكّد. الدفع من الخزنة الباردة يحتاج أيضًا إلى جهاز التوقيع.',
        ],
        note: 'إذا حدّدت كبسولات أكثر مما يحتاجه المبلغ، ينفقها التطبيق كلها، والكبسولات الزائدة ترفع رسوم الشبكة.',
      },
      {
        key: 'split',
        icon: 'split',
        title: 'الإرسال الجزئي',
        short: 'أرسل جزءًا من كبسولة، ويعود إليك الباقي في كبسولة الباقي.',
        steps: [
          'حدّد كبسولة أكبر من المبلغ الذي تريد إرساله، واضغط إرسال، ثم اكتب المبلغ.',
          'تعرض شاشة المراجعة ما سيحصل عليه المستلم، وكبسولة الباقي التي تعود إليك.',
          'من «نقل الباقي إلى:» اختر أين يذهب الباقي: إلى الخزنة نفسها، أو إلى خزنتك الساخنة، أو إلى حساب البرق لتنفقه.',
        ],
        note: 'كبسولة الباقي الصغيرة أنسب في حساب البرق لتنفقها بسرعة، أو في خزنتك الساخنة حتى تدمجها لاحقًا.',
      },
      {
        key: 'consolidate',
        icon: 'merge',
        title: 'الدمج',
        short: 'عندما تكون الرسوم منخفضة، ادمج الكبسولات الصغيرة في كبسولة واحدة أرخص في الإنفاق لاحقًا.',
        steps: [
          'انتظر وقتًا تكون فيه رسوم الشبكة منخفضة.',
          'حدّد الكبسولات الصغيرة التي تريد دمجها، واضغط دمج.',
          'تعرض شاشة «تجميع الكبسولات» الكبسولات التي اخترتها، وحجم الكبسولة الجديدة، ورسوم الشبكة. أكّد لتدمجها في كبسولة واحدة.',
        ],
        note: 'الدمج يربط هذه العملات ببعضها أمام أي شخص يتتبّع المعاملات، لذا اترك خارجه أي عملة تريد إبقاءها منفصلة.',
      },
      {
        key: 'topup',
        icon: 'bolt',
        title: 'الشحن',
        short: 'أرسل كبسولات من خزنة إلى Strike أو CoinOS أو خزنة Bark، لتنفقها عبر البرق.',
        steps: [
          'حدّد الكبسولات التي تريد إرسالها إلى البرق، واضغط شحن.',
          'اختر وجهتها: Strike أو CoinOS أو خزنة Bark.',
          'تحقّق من العنوان ورسوم الشبكة، ثم أكّد. تصل الساتوشيات بعد تأكيد المعاملة على شبكة البيتكوين.',
        ],
        note: 'يمكنك أيضًا البدء من زر الشحن في الشاشة الرئيسية: اختر الخزنة تحت «الشحن من»، والحساب تحت «الشحن إلى»، ثم الكبسولات.',
      },
      {
        key: 'move',
        icon: 'swap',
        title: 'النقل بين الخزائن',
        short: 'انقل الكبسولات من خزنتك الساخنة إلى الباردة، أو العكس.',
        steps: [
          'في خزنتك الساخنة، حدّد الكبسولات التي تريد نقلها، واضغط «النقل إلى الخزنة الباردة».',
          'تحقّق من عنوان الخزنة الباردة على جهاز التوقيع قبل أن تؤكّد.',
          'في خزنتك الباردة يصبح الزر نفسه «النقل إلى الخزنة الساخنة». ويحتاج إلى جهاز التوقيع، مثل أي دفع من الخزنة الباردة.',
        ],
      },
      {
        key: 'label',
        icon: 'tag',
        title: 'ضع وسمًا لكبسولاتك',
        short: 'اكتب من أين جاءت كل كبسولة، حتى تعرف أي العملات تُبقيها منفصلة.',
        steps: [
          'عندما تصل كبسولة جديدة إلى خزنتك الساخنة أو الباردة، يفتح التطبيق نافذة «تم استلام كبسولة».',
          'اكتب وسمًا، أو اختر P2P أو «منصة تداول» أو «دخل» أو «هدية»، ثم اضغط «حفظ الوسم». يمكنك اختيار أكثر من وسم.',
          'يظهر الوسم بعدها في عمود الوسم في تبويب الكبسولات.',
        ],
      },
    ],
    more: 'اعرف المزيد عن التحكم في العملات',
    page: {
      metaTitle: 'الكبسولات والتحكم في العملات | Cypher Box',
      description:
        'كيف يعرض Cypher Box كل عملة على شكل كبسولة، وماذا تعني الألوان، وكيف ترسل الكبسولات وتقسمها وتدمجها وتشحن بها وتنقلها وتضع لها وسمًا.',
      lead: 'تظهر كل عملة (UTXO) في خزنتك الساخنة والباردة على شكل كبسولة. واختيارك للعملات التي تدفع منها اسمه التحكم في العملات. وهو يحدد كم تدفع من رسوم، وكم تكشف كل دفعة عنك للآخرين.',
      actionsLead: 'تجد كل هذا في تبويب الكبسولات داخل الخزنة. افتح خزنتك الساخنة أو الباردة من الشاشة الرئيسية، ثم اذهب إلى الكبسولات.',
      feesTitle: 'الرسوم وكبسولة الباقي',
      fees: [
        'إنفاق الكبسولات الصغيرة أغلى. تدفع رسوم الشبكة حسب حجم المعاملة، وكل كبسولة تنفقها تكبّر المعاملة، مثل الدفع بحفنة من العملات المعدنية الصغيرة. لذلك إنفاق كبسولات بيضاء كثيرة معًا يصنع معاملة كبيرة برسوم عالية.',
        'وهناك الخصوصية أيضًا. لكل كبسولة تاريخها الخاص. إذا دفعت ثمن شيء صغير من كبسولة كبيرة، يعود إليك الباقي في كبسولة الباقي، ويرى من دفعت له حجم الكبسولة. وهذا يلمّح إلى أنك تملك بيتكوين أكثر.',
      ],
      recTitle: 'نصائح',
      recs: [
        'استخدم الكبسولات الصغيرة للمدفوعات اليومية.',
        'احتفظ بالكبسولات الكبيرة للادخار الطويل.',
        'من حين لآخر، ادمج الكبسولات الصغيرة عندما تكون الرسوم منخفضة، إلا إذا كنت تنوي إنفاقها قريبًا.',
        'ضع لكبسولاتك وسمًا يذكر مصدرها، حتى تتابعها وتقرر كيف تنفقها.',
      ],
      warning:
        'لا تنفق أبدًا كبسولات من حساب في منصة تداول مع كبسولات حصلت عليها مباشرة في المعاملة نفسها، سواء اشتريتها من شخص، أو كسبتها، أو وصلتك هدية. إنفاقها معًا يربط بينها على البلوكشين ويضر بخصوصية الاثنتين.',
      back: 'العودة إلى الصفحة الرئيسية',
    },
  },
};
