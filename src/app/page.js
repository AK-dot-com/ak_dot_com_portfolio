import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Check, Code2, Gauge, PanelsTopLeft, ServerCog } from "lucide-react";
import Reveal from "@/components/Reveal";
import WorkCard from "@/components/WorkCard";
import { getFeaturedWorks } from "@/data/works";
import styles from "./page.module.css";

const SERVICES = [
  { number: "01", icon: PanelsTopLeft, title: "Webサイト制作", text: "情報設計からデザイン、実装、公開まで。目的と運用を見据えたサイトを一貫して制作します。" },
  { number: "02", icon: Code2, title: "フロントエンド実装", text: "HTML / CSS / JavaScript / Next.jsを中心に、軽快で更新しやすい画面を構築します。" },
  { number: "03", icon: ServerCog, title: "WordPress・運用", text: "CMS構築、既存サイトの更新、サーバー移管など、公開後の実務まで継続して支えます。" },
  { number: "04", icon: Gauge, title: "改善・最適化", text: "導線、UI、表示速度、SEOの課題を整理し、効果と実装コストのバランスから改善します。" },
];

const FLOW = [
  ["Listen", "目的や課題、現在の運用状況を整理します。"],
  ["Shape", "情報の優先順位を決め、最適な構成を設計します。"],
  ["Build", "見た目と使いやすさを両立して実装します。"],
  ["Grow", "公開後も更新・改善を積み重ねます。"],
];

export default function Home() {
  const featuredWorks = getFeaturedWorks();
  return (
    <>
      <section id="hero" className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <p className={styles.kicker}><span /> WEB DESIGN &amp; DEVELOPMENT — JAPAN</p>
          <h1 className={styles.heroTitle}>Make it clear.<br /><em>Make it work.</em></h1>
          <div className={styles.heroBottom}>
            <p className={styles.heroCopy}>伝わる設計と、確かな実装。<br />Web制作から運用改善まで、ひとつながりで支えます。</p>
            <Link href="/#works" className={styles.circleLink} aria-label="制作実績を見る"><ArrowDownRight size={26} /></Link>
          </div>
        </div>
        <div className={styles.heroRail} aria-hidden="true"><span>AK DOT COM</span><span>DESIGN / BUILD / OPERATE</span></div>
      </section>

      <section className={styles.intro}>
        <div className={`container ${styles.introGrid}`}>
          <p className={styles.sectionIndex}>01 / APPROACH</p>
          <Reveal className={styles.introContent}>
            <h2>つくるだけで終わらない。<br /><span>使われ、育つWeb</span>を。</h2>
            <div className={styles.introBody}>
              <p>見た目を整えるだけでは、ビジネスの課題は解決しません。誰に何を伝え、どう行動してもらうかを整理し、公開後の更新まで考えて設計します。</p>
              <p>フリーランスとして3年以上。小回りの利く対応と、認識のずれを残さない丁寧なコミュニケーションを大切にしています。</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="works" className={styles.worksSection}>
        <div className="container">
          <div className={styles.headingRow}>
            <div><p className={styles.sectionIndex}>02 / SELECTED WORKS</p><h2 className={styles.sectionTitle}>Work that<br />speaks clearly.</h2></div>
            <Link href="/works" className={styles.textLink}>すべての実績 <ArrowUpRight size={17} /></Link>
          </div>
          <div className={styles.workGrid}>{featuredWorks.map((work, index) => <Reveal key={work.slug} delay={index * 90}><WorkCard work={work} index={index + 1} /></Reveal>)}</div>
        </div>
      </section>

      <section id="skills" className={styles.servicesSection}>
        <div className="container">
          <div className={styles.headingRow}><div><p className={styles.sectionIndexLight}>03 / CAPABILITIES</p><h2 className={`${styles.sectionTitle} ${styles.titleLight}`}>From idea<br />to operation.</h2></div><p className={styles.servicesLead}>企画・制作・公開・運用。<br />必要なところから、必要な分だけ。</p></div>
          <div className={styles.serviceList}>
            {SERVICES.map(({ number, icon: Icon, title, text }) => <Reveal key={number} className={styles.serviceItem}><span className={styles.serviceNumber}>{number}</span><Icon className={styles.serviceIcon} strokeWidth={1.4} /><h3>{title}</h3><p>{text}</p></Reveal>)}
          </div>
          <div className={styles.techLine}><span>HTML / CSS</span><span>JavaScript</span><span>React / Next.js</span><span>WordPress</span><span>Git / GitHub</span></div>
        </div>
      </section>

      <section id="about" className={styles.processSection}>
        <div className="container">
          <p className={styles.sectionIndex}>04 / PROCESS</p>
          <div className={styles.processLayout}>
            <Reveal><h2 className={styles.processTitle}>Good work starts<br />with a good <em>dialogue.</em></h2><p className={styles.processCopy}>相談しやすく、進み方が見えること。専門用語で曖昧にせず、判断に必要な情報を共有しながら進めます。</p></Reveal>
            <ol className={styles.flowList}>{FLOW.map(([title, text], index) => <li key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div><Check size={20} /></li>)}</ol>
          </div>
        </div>
      </section>

      <section id="contact" className={styles.ctaSection}>
        <div className={`container ${styles.ctaInner}`}>
          <p className={styles.sectionIndexLight}>05 / CONTACT</p><h2>Have a project<br />in mind?</h2>
          <div className={styles.ctaBottom}><p>新規制作、リニューアル、運用改善。<br />まだ整理できていない段階でも大丈夫です。</p><Link href="/contact" className={styles.ctaButton}>相談してみる <ArrowUpRight size={22} /></Link></div>
        </div>
      </section>
    </>
  );
}
