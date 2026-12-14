/**
 * AsaiTech サイトの掲載内容（文言・事業情報・写真・外部リンク）の正本。
 * 文言の変更は基本的にこのファイルだけで完結する。
 */
import type { ImageMetadata } from 'astro';

import aboutKoki from '../assets/images/about-koki.jpg';
import aboutMizore from '../assets/images/about-mizore.jpg';
import aboutTsurara from '../assets/images/about-tsurara.jpg';
import bandPc from '../assets/images/band-pc.jpg';
import bandSp from '../assets/images/band-sp.jpg';
import heroPc from '../assets/images/hero-pc.jpg';
import heroSp from '../assets/images/hero-sp.jpg';
import worksMirucoma from '../assets/images/works-mirucoma.jpg';
import worksTopcrete from '../assets/images/works-topcrete.jpg';

/** 改行位置を保つ文言。各要素は途中で折り返さない（inline-block）。 */
export type Phrases = readonly string[];

export interface Photo {
  src: ImageMetadata;
  alt: string;
  caption?: string;
}

export const site = {
  name: 'AsaiTech',
  nameKana: 'アサイテック',
  title: 'AsaiTech｜Webサイト制作とシステム開発（京都府木津川市）',
  description:
    'AsaiTech（アサイテック）は、京都府木津川市を拠点とする朝井鴻輝の個人事業です。Webサイト制作、業務システム開発、アプリ開発、AI導入・活用支援、運用・保守まで。オンラインで全国からのご依頼に対応しています。',
  locale: 'ja_JP',
  location: { region: '京都府', locality: '木津川市' },
  ogImageAlt: '木々の緑を背にしたシェットランド・シープドッグの写真と「Webサイト制作とシステム開発。」の文字',
} as const;

export const contact = {
  email: 'koki@asai.email',
  mailSubject: 'お問い合わせ（AsaiTech）',
  mailBody: 'ご用件：\n\nご予算：\n\nご希望の時期：\n\nお名前・会社名：\n',
  lead: [
    'Webサイトやシステムの制作、AIの導入・活用、業務委託契約での開発支援など、',
    'ご相談やお見積もりは',
    'メールで受け付けています。',
  ],
  assurances: [
    '秘密保持契約（NDA）を締結できます',
    '打ち合わせはオンラインで行えます',
    '全国からのご依頼に対応しています',
  ],
  note: 'ご用件、ご予算、ご希望の時期を書いていただくと、ご返信がスムーズです。',
  composeLabel: 'メールを作成する',
} as const;

export const externalLinks = {
  github: { label: 'GitHub', url: 'https://github.com/kra8' },
  zenn: { label: 'Zenn', url: 'https://zenn.dev/kra8' },
} as const;

export const navItems = [
  { href: '#works', label: '制作実績' },
  { href: '#service', label: 'サービス' },
  { href: '#about', label: 'プロフィール' },
  { href: '#contact', label: 'お問い合わせ' },
] as const;

export const hero = {
  heading: ['Webサイト制作と', 'システム開発。'],
  lead: ['企画・設計から開発、', '運用・保守まで。'],
  primaryCta: { href: '#contact', label: 'お問い合わせ' },
  secondaryCta: { href: '#works', label: '制作実績を見る' },
  scroll: { href: '#service', label: 'Scroll', ariaLabel: 'サービスへ進む' },
  photo: {
    pc: heroPc,
    sp: heroSp,
    alt: '木々の緑を背に、少し上を見上げるシェットランド・シープドッグ',
    caption: '愛犬のつらら',
  },
} as const;

export type IllustrationName =
  | 'website'
  | 'business-system'
  | 'ai-integration'
  | 'mobile-app'
  | 'operation';

export interface ServiceItem {
  label: string;
  title: string;
  body: string;
  tags: readonly string[];
  illustration: IllustrationName;
}

export const service = {
  intro:
    'Webサイトと業務システム、スマートフォンアプリの開発に加え、AIの導入・活用を支援しています。公開したあとの運用・保守も引き受けます。',
  majors: [
    {
      label: 'Website',
      title: 'Webサイト制作',
      body: '会社やお店、サービスのWebサイトを、構成の検討からデザイン、実装、公開までつくります。',
      tags: ['企画・構成', 'デザイン', '実装', '公開'],
      illustration: 'website',
    },
    {
      label: 'Business system',
      title: '業務システム開発',
      body: '日々の業務で使う管理システムや、サービスとして提供するWebシステムを開発します。',
      tags: ['要件整理', '設計', '開発', 'Laravel・React'],
      illustration: 'business-system',
    },
    {
      label: 'AI integration',
      title: 'AI導入・活用支援',
      body: '生成AIの導入や業務の自動化、既存システムへのAI機能の組み込みを、技術選定・設計から実装、運用まで支援します。',
      tags: [
        '生成AIの導入',
        '業務の効率化・自動化',
        'AI機能の組み込み',
        'AIエージェント・社内ツール',
        '開発プロセスの改善',
      ],
      illustration: 'ai-integration',
    },
  ],
  minors: [
    {
      label: 'Mobile app',
      title: 'アプリ開発',
      body: 'iPhone・Androidで使えるスマートフォンアプリを開発します。',
      tags: ['Flutter'],
      illustration: 'mobile-app',
    },
    {
      label: 'Operation',
      title: '運用・保守',
      body: '公開後のサーバー運用、機能の追加や改修、不具合への対応を行います。',
      tags: ['AWS', '改修', '保守'],
      illustration: 'operation',
    },
  ],
  process: {
    label: 'Process',
    ariaLabel: '進め方',
    steps: [
      { title: '企画', body: '目的と、使う人を整理する' },
      { title: '設計', body: '画面の構成と、仕組みを決める' },
      { title: '開発', body: '画面と機能を形にする' },
      { title: '公開', body: 'サーバーを用意して公開する' },
      { title: '運用', body: '保守と改修を続ける' },
    ],
    /** 「開発」から「運用」へ戻る破線の矢印 */
    loop: { from: '開発', to: '運用', label: '改修を重ねる' },
  },
  partnership: {
    label: 'Partnership',
    title: ['開発パートナーとしての', 'ご支援'],
    body: 'プロジェクト単位での開発に加え、業務委託契約による継続的な開発・技術支援にも対応しています。開発チームの一員として、次のような領域をご支援します。',
    areas: ['既存サービスの開発・改善', '技術選定', 'アーキテクチャ設計', '開発環境の整備'],
    note: '※直接契約かつ週20時間以内の稼働に限ります。',
  },
} as const satisfies {
  majors: readonly ServiceItem[];
  minors: readonly ServiceItem[];
  [key: string]: unknown;
};

export interface Work {
  kind: string;
  title: Phrases;
  problem: string;
  solution: string;
  role: string;
  tech: string;
  link?: { label: string; url: string };
  screenshot?: Photo;
  note?: string;
}

export const works: readonly Work[] = [
  {
    kind: '学習塾向けの業務システム',
    title: ['ミルコマ'],
    problem:
      '塾と保護者の連絡は電話やメール、お手紙に頼りがちで、入退室の連絡や月謝の請求にも手間がかかっていた。',
    solution:
      '入退室の記録と保護者アプリへの通知、保護者とのメッセージ、月謝の明細送信をひとつにまとめた、学習塾向けのサービス。塾のWebシステムと、保護者向け・塾長とスタッフ向けのアプリで構成。',
    role: '企画・開発・運用（すべての機能）',
    tech: 'Laravel・React・Flutter・AWS',
    link: { label: 'mirucoma.jp', url: 'https://mirucoma.jp/' },
    screenshot: {
      src: worksMirucoma,
      alt: 'ミルコマのサービスサイトのトップ画面',
      caption: 'ミルコマのサービスサイト',
    },
  },
  {
    kind: 'Webサイトのリニューアル',
    title: ['トップクリート', 'システム'],
    problem: '以前のホームページはつくりが古いまま、維持費用が必要以上にかかっていた。',
    solution:
      '外構工事とスタンプコンクリートを手がける会社（兵庫県三木市）のWebサイトを、維持費用を最小限に抑え、スマートフォンで見ることを前提にしたデザインでつくり直した。事業紹介、スタンプコンクリートの専用ページ、商品カタログ（PDF）、Instagramの施工写真を掲載。',
    role: '制作・ホスティング・保守運用',
    tech: 'Gatsby.js',
    link: { label: 'topcrete.jp', url: 'https://topcrete.jp/' },
    screenshot: {
      src: worksTopcrete,
      alt: 'トップクリートシステムのWebサイトのトップ画面',
      caption: 'トップクリートシステムのWebサイト',
    },
  },
  {
    kind: '学習塾向けSaaS・ホームページ',
    title: ['塾事業者様', 'からのご依頼'],
    problem: '日々の指導の前後に行うカルテの作成や出席の管理を、システムで行えるようにしたい。',
    solution:
      '講師が指導の前後にカルテを作成し、出席を管理できる講師向けのSaaS。あわせて、ホームページの制作・保守・運用と技術的なサポート。',
    role: 'SaaS開発・HP制作・保守運用・技術サポート',
    tech: 'Laravel・React・Flutter・GCP',
    note: '守秘のため、画面は載せていません。',
  },
];

/** Works と About の間の横長写真 */
export const band = {
  pc: bandPc,
  sp: bandSp,
  alt: '広い空の下、人の手にハイタッチするシェットランド・シープドッグ',
  caption: '愛犬のつらら',
} as const;

export const about = {
  role: 'エンジニア／AsaiTech（個人事業）',
  name: '朝井 鴻輝',
  nameRoman: 'Asai Koki',
  lead: '京都府木津川市で、Webサイトとシステムをつくっているエンジニアです。',
  paragraphs: [
    'はじめまして、朝井です。エンジニアになって10年、ホームページやスマートフォンアプリ、SaaSなどをつくってきました。設計やチームのマネジメントにも関わってきたので、「どうつくるか」から一緒に考えるのが好きです。',
    'AsaiTechは、わたしが個人で営んでいる事業です。企画・設計から運用・保守まで、まとめてお引き受けしています。大事にしているのは、公開したあとも無理なく使い続けられること。運用の手間や維持費まで含めて、ちょうどいい形を考えます。',
  ],
  paragraphsAfter: [
    '新しい技術も好きで、最近はAIを開発に取り入れたり、開発の進め方を見直したりしています。',
    '家では、シェルティのつららと、黒猫のみぞれと暮らしています。このサイトに出てくる犬は、ぜんぶつららです。',
  ],
  photos: {
    portrait: {
      src: aboutKoki,
      alt: '夕暮れの淡路島で、明石海峡大橋を背に、つららを抱えて笑う朝井 鴻輝',
      caption: 'つららと、淡路島で',
    },
    tsurara: {
      src: aboutTsurara,
      alt: '芝生に伏せるシェットランド・シープドッグとボール',
      caption: '愛犬のつらら',
    },
    mizore: {
      src: aboutMizore,
      alt: '仕事机のキーボードの横で眠る黒い子猫',
      caption: '愛猫のみぞれ',
    },
  },
  expertise: [
    'Web・モバイルアプリ開発',
    'システム設計・アーキテクチャ',
    'エンジニアリングマネジメント',
    '開発環境・プロセスの改善',
    'AIの活用・システムへの組み込み',
    '企画から運用まで一貫対応',
  ],
  technology: [
    { area: 'Web', items: 'Laravel／React' },
    { area: 'Mobile', items: 'Flutter' },
    { area: 'Site', items: 'Gatsby.js' },
    { area: 'Cloud', items: 'AWS／GCP' },
  ],
} as const satisfies { photos: Record<string, Photo>; [key: string]: unknown };

export const business = {
  heading: '事業概要',
  tradeName: 'AsaiTech（アサイテック）',
  type: '個人事業',
  representative: '朝井 鴻輝',
  address: '京都府木津川市',
  /** 適格請求書発行事業者の登録番号 */
  invoiceRegistrationNumber: 'T1810665905184',
  invoiceRegistrationLabel: '適格請求書発行事業者',
  activities: ['Webサイト制作', '業務システム開発', 'AI導入・活用支援', 'アプリ開発', '運用・保守'],
} as const;
