import Image from "next/image";
import Link from "next/link";
import {
  PenTool,
  Code2,
  Cloud,
  BarChart3,
  Handshake,
  BookOpen,
  ShieldCheck,
  Clock,
  CheckCircle2,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import IconFeatureCard from "@/components/IconFeatureCard";
import SkillBar from "@/components/SkillBar";
import WorkCard from "@/components/WorkCard";
import { getFeaturedWorks } from "@/data/works";
import styles from "./page.module.css";

const PROCESS_STEPS = [
  { label: "Design", icon: PenTool },
  { label: "Build", icon: Code2 },
  { label: "Deploy", icon: Cloud },
  { label: "Operate", icon: BarChart3 },
];

const ABOUT_FEATURES = [
  {
    icon: Handshake,
    title: "Reliable Communication",
    description:
      "リモートでのやり取りが多い中でも、認識のズレが起きないよう丁寧な連絡・進捗共有を大切にしています。",
  },
  {
    icon: BookOpen,
    title: "Continuous Learning",
    description:
      "新しい技術やツールを継続的にキャッチアップし、実務での提案や改善に活かすようにしています。",
  },
  {
    icon: ShieldCheck,
    title: "Quality First",
    description:
      "見た目の美しさだけでなく、使いやすさ・保守性・表示速度まで意識した品質にこだわります。",
  },
  {
    icon: Clock,
    title: "On-time Delivery",
    description:
      "納期を守ることを前提に、余裕を持ったスケジュール管理で安心して任せていただける体制を整えています。",
  },
];

// NOTE: 習熟度(%)は暫定値です。実際のスキルレベルに合わせて調整してください。
const TECHNICAL_SKILLS = [
  { label: "HTML / CSS", level: 95 },
  { label: "JavaScript", level: 80 },
  { label: "React / Next.js", level: 70 },
  { label: "WordPress", level: 95 },
  { label: "Git / GitHub", level: 80 },
];

const SUPPORT_ITEMS = [
  "Webサイト制作（コーポレート / LP / ポートフォリオなど）",
  "WordPressサイト構築・カスタマイズ",
  "サイト運用・保守・更新サポート",
  "サーバー設定・移管・トラブル対応",
  "SEO・表示速度・UI/UXの改善提案",
];

const SUPPORT_TAGS = [
  "企画・要件定義",
  "デザイン・コーディング",
  "CMS構築（WordPress等）",
  "サーバー・ドメイン設定",
  "公開・運用・保守",
  "改善提案・UI改善",
];

export default function Home() {
  const featuredWorks = getFeaturedWorks();

  return (
    <>
      {/* Hero */}
      <section id="hero" className={styles.hero}>
        <div className={styles.heroBg} aria-hidden="true">
          {/*
            現在はプレースホルダーイラスト（public/images/hero/hero-background.svg）。
            実写真に差し替える場合は同パスに横長（16:9目安）の画像を配置してください。
          */}
          <Image
            src="/images/hero/hero-background.png"
            alt=""
            fill
            priority
            className={styles.heroBgImage}
          />
          <div className={styles.heroBgOverlay} />
        </div>

        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroText}>
            <p className={styles.heroEyebrow}>
              Web制作で、ビジネスの可能性をカタチにする
            </p>
            <h1 className={styles.heroTitle}>
              <span className={styles.heroTitleAccent}>Creative &amp; Reliable</span>
              <span className={styles.heroTitleMain}>AK_dot_com</span>
            </h1>
            <p className={styles.heroLead}>
              HTML・CSS・JavaScriptを中心に、
              <br />
              Webサイト制作から運用・改善まで対応します。
            </p>

            <div className={styles.heroActions}>
              <Link href="/contact" className={styles.buttonPrimary}>
                Contactへ
              </Link>
              <Link href="/works" className={styles.buttonSecondary}>
                Worksを見る
              </Link>
            </div>

            <ol className={styles.process} aria-label="対応領域：制作から運用までの流れ">
              {PROCESS_STEPS.map((step, index) => (
                <li key={step.label} className={styles.processStep}>
                  <span className={styles.processIcon} aria-hidden="true">
                    <step.icon size={16} strokeWidth={2} />
                  </span>
                  <span className={styles.processLabel}>{step.label}</span>
                  {index < PROCESS_STEPS.length - 1 ? (
                    <span className={styles.processLine} aria-hidden="true" />
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* About Me */}
      <section id="about" className="section">
        <div className="container">
          <Reveal>
            <SectionTitle
              eyebrow="About Me"
              title="信頼されるパートナーとして、制作から運用まで伴走します"
              description="フリーランスとして3年以上、Web制作・サイト運用・サーバー関連対応に携わってきました。「伝わるデザイン」と「使いやすさ」を両立したサイトづくりを大切にしています。"
            />
          </Reveal>
          <div className={styles.featureGrid}>
            {ABOUT_FEATURES.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 80}>
                <IconFeatureCard
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="section sectionSubtle">
        <div className="container">
          <Reveal>
            <SectionTitle eyebrow="Skills" title="対応可能な技術・経験" />
          </Reveal>

          <div className={styles.skillsGrid}>
            <Reveal className={styles.skillsPanel}>
              <h3 className={styles.panelHeading}>Technical Skills</h3>
              <div className={styles.barList}>
                {TECHNICAL_SKILLS.map((skill) => (
                  <SkillBar key={skill.label} label={skill.label} level={skill.level} />
                ))}
              </div>
            </Reveal>

            <Reveal delay={80} className={styles.skillsPanel}>
              <h3 className={styles.panelHeading}>Experience &amp; Support</h3>
              <ul className={styles.checkList}>
                {SUPPORT_ITEMS.map((item) => (
                  <li key={item} className={styles.checkItem}>
                    <CheckCircle2 size={18} strokeWidth={2} className={styles.checkIcon} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={160} className={styles.skillsPanel}>
              <h3 className={styles.panelHeading}>対応可能な範囲</h3>
              <div className={styles.tagList}>
                {SUPPORT_TAGS.map((tag) => (
                  <span key={tag} className={styles.tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Featured Works */}
      <section id="works" className="section">
        <div className="container">
          <Reveal>
            <SectionTitle
              eyebrow="Works"
              title="制作実績"
              description="これまでに制作した一部のWebサイトをご紹介します。"
            />
          </Reveal>
          <div className={styles.workGrid}>
            {featuredWorks.map((work, index) => (
              <Reveal key={work.slug} delay={index * 80}>
                <WorkCard work={work} />
              </Reveal>
            ))}
          </div>
          <div className={styles.worksMore}>
            <Link href="/works" className={styles.buttonSecondary}>
              実績一覧を見る
            </Link>
          </div>
        </div>
      </section>

      {/* Contact誘導 */}
      <section id="contact" className={styles.ctaSection}>
        <div className={`container ${styles.ctaInner}`}>
          <Reveal>
            <h2 className={styles.ctaTitle}>お仕事のご相談はお気軽に</h2>
            <p className={styles.ctaLead}>
              Web制作・サイト運用・改善に関するご相談を承っています。
            </p>
            <Link href="/contact" className={styles.buttonPrimaryInverted}>
              Contactへ
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
