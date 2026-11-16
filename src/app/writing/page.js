import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Check, Search, ShieldCheck, Target, Text } from "lucide-react";
import Reveal from "@/components/Reveal";
import styles from "./page.module.css";

export const metadata = {
  title: "Webライター実績・記事サンプル",
  description: "金融・債務整理・M&A・買取・転職分野で3年以上の執筆経験を持つWebライターのプロフィール、得意分野、SEO記事サンプルをご紹介します。",
  openGraph: {
    title: "Writing Portfolio | AK_dot_com",
    description: "専門的な情報を、誰にでも分かりやすく。Webライターとしての経験と自主制作記事をご紹介します。",
    url: "/writing",
    type: "website",
  },
};

const genres = [
  ["01", "Finance", "金融", "金融商品や制度の仕組みを、用語を補足しながら整理します。"],
  ["02", "Debt Settlement", "債務整理", "法制度と生活者の疑問を結びつけ、慎重かつ平易に伝えます。"],
  ["03", "M&A", "企業の合併・買収", "専門用語の多い取引の流れや選択肢を段階的に説明します。"],
  ["04", "Purchase & Resale", "買取", "品目ごとの特徴や査定、売却時の注意点を読みやすくまとめます。"],
  ["05", "Career", "転職", "仕事選びから応募準備まで、読者の行動につながる情報を届けます。"],
];

const samples = [
  {
    number: "01",
    genre: "DEBT SETTLEMENT",
    title: "任意整理とは？メリット・デメリットや手続きの流れをわかりやすく解説",
    description: "任意整理の仕組み、向いているケース、注意点、相談から返済開始までの流れを一次情報に基づいて整理しました。",
    href: "/writing/debt-settlement",
  },
  {
    number: "02",
    genre: "CAREER",
    title: "転職活動は何から始める？準備から内定までの流れを解説",
    description: "転職の目的整理から求人選び、応募書類、面接、退職・入社準備まで、迷わず進めるための手順を解説します。",
    href: "/writing/career",
  },
];

export default function WritingPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <p className={styles.kicker}><span /> SEO WRITING — JAPAN</p>
          <h1>Writing<br /><em>Portfolio.</em></h1>
          <div className={styles.heroBottom}>
            <div><p className={styles.catch}>専門的な情報を、<br />誰にでも分かりやすく。</p><p className={styles.lead}>金融・債務整理・M&amp;A・買取・転職など、幅広いジャンルで3年以上にわたりSEO記事の執筆に携わってきました。正確な情報収集と論理的で読みやすい文章を大切にしています。</p></div>
            <a href="#samples" className={styles.circleLink} aria-label="執筆サンプルを見る"><ArrowDownRight /></a>
          </div>
        </div>
        <div className={styles.heroRail} aria-hidden="true"><span>WORDS WITH PURPOSE</span><span>RESEARCH / WRITE / REFINE</span></div>
      </section>

      <section className={styles.profile}>
        <div className={`container ${styles.split}`}>
          <p className={styles.index}>01 / PROFILE</p>
          <Reveal className={styles.profileContent}>
            <h2>情報を読み解き、<br /><span>読者の言葉</span>に変える。</h2>
            <div className={styles.profileGrid}>
              <p>Webライターとして3年以上、SEO記事の本文執筆を中心に担当してきました。</p>
              <ul>
                <li><Check size={18} /> 金融・債務整理・M&amp;A・買取・転職ジャンルでの執筆経験</li>
                <li><Check size={18} /> 読者の理解を助ける情報整理と平易な表現</li>
                <li><Check size={18} /> Web制作・WordPress運用の経験とサイト全体への理解</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className={styles.genres}>
        <div className="container">
          <div className={styles.headingRow}><div><p className={styles.indexLight}>02 / EXPERIENCE</p><h2>Fields I<br />write about.</h2></div><p>専門性を尊重しながら、<br />読み手との距離を縮める文章を。</p></div>
          <div className={styles.genreGrid}>{genres.map(([number, en, ja, description], i) => <Reveal key={en} delay={i * 70} className={styles.genreCard}><span>{number}</span><h3>{en}</h3><strong>{ja}</strong><p>{description}</p></Reveal>)}</div>
        </div>
      </section>

      <section className={styles.values}>
        <div className="container">
          <p className={styles.index}>03 / WRITING VALUES</p>
          <div className={styles.valuesIntro}><h2>Four principles<br />behind every article.</h2><p>誇張せず、置き去りにせず。<br />読者が納得して次へ進める情報を目指します。</p></div>
          <div className={styles.valueList}>
            <Reveal className={styles.value}><span>01</span><ShieldCheck /><div><h3>Accuracy <small>情報の正確性</small></h3><p>公的機関など信頼できる情報源を優先して調査し、事実関係を正確に伝えること。</p></div></Reveal>
            <Reveal className={styles.value}><span>02</span><Text /><div><h3>Clarity <small>分かりやすさ</small></h3><p>専門的な内容でも、読者の前提知識を考慮しながら論理的に説明すること。</p></div></Reveal>
            <Reveal className={styles.value}><span>03</span><Search /><div><h3>Search Intent <small>検索意図への対応</small></h3><p>読者の疑問を理解し、判断や行動に必要な情報を過不足なく伝えること。</p></div></Reveal>
            <Reveal className={styles.value}><span>04</span><Target /><div><h3>Client Intent <small>要望・訴求意図への対応</small></h3><p>提供された見出し構成やレギュレーションを正確に読み取り、クライアントが伝えたい価値や促したい行動を、読者に自然に届く文章へ落とし込みます。サービスへの相談・比較検討など、記事の目的に沿った訴求を意識した執筆を得意としています。</p></div></Reveal>
          </div>
        </div>
      </section>

      <section id="samples" className={styles.samples}>
        <div className="container">
          <div className={styles.headingRow}><div><p className={styles.index}>04 / WRITING SAMPLES</p><h2>Selected<br />articles.</h2></div><p>構成・リサーチ・執筆を含む、<br />ポートフォリオ用の自主制作記事です。</p></div>
          <div className={styles.sampleGrid}>{samples.map((sample, i) => <Reveal key={sample.href} delay={i * 100}><Link href={sample.href} className={styles.sampleCard}><div className={styles.sampleMeta}><span>{sample.number} / {sample.genre}</span><ArrowUpRight size={20} /></div><h3>{sample.title}</h3><p>{sample.description}</p><span className={styles.readLink}>記事を読む <ArrowUpRight size={17} /></span></Link></Reveal>)}</div>
          <p className={styles.note}>過去の受託案件については、守秘義務および著作権の取り決めにより、クライアント名や納品記事の掲載を控えています。本ページの記事は文章力をご確認いただくために自主制作したサンプルです。</p>
        </div>
      </section>
    </>
  );
}
