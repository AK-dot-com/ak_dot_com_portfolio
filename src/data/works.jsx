export const works = [
  {
    slug: "hyakusho-ichiba", title: "株式会社 百笑市場", category: "Corporate / WordPress",
    description: "日本の農を世界へつなぐ米卸法人の公式サイト。WordPress実装、レスポンシブ対応、サーバー構築を担当。",
    overview: "茨城県下妻市を拠点に、日本産米や農畜産物を国内外へ届ける株式会社 百笑市場のコーポレートサイトリニューアルに携わりました。\n\n支給デザインをもとにWordPressのオリジナルテーマへ実装。トップページと会社概要、事業内容、品質管理などの下層ページを整備し、企業の強みや事業情報へアクセスしやすいサイトに仕上げました。サイトの実装に加え、公開に向けたサーバー構築も担当しました。",
    role: "WordPressテーマ実装 / コーディング / レスポンシブ対応 / お問い合わせフォーム実装 / 修正・表示検証 / サーバー構築",
    highlights: [
      "共通ヘッダー・フッターとページテンプレートを整備し、サイト全体の表示や導線を統一。",
      "スマートフォンではナビゲーション、図版、表組み、長文の読みやすさを調整。",
      "お問い合わせフォームの管理者通知・自動返信処理を実装。",
      "原稿・画像の差し替えと修正指示に対応し、PC・スマートフォンの表示やリンクを検証。",
    ],
    tech: ["WordPress", "PHP", "HTML / CSS", "JavaScript"],
    image: "/images/works/hyakusho-ichiba/desktop.png", imageAspectRatio: "16 / 9",
    github: null, demo: "https://hyakusho-ichiba.co.jp/", demoLabel: "公開サイトを見る", featured: true,
  },
  {
    slug: "fridge-assistant", title: "冷蔵庫アシスタント", category: "Web Application",
    description: "食材の在庫と賞味期限を、迷わず管理できるパーソナルWebアプリ。",
    overview: "食材の登録・賞味期限管理・簡易的な献立提案機能を持つパーソナルユースのWebアプリです。JavaScriptとJSONによるローカルデータ管理を軸に、UIの使いやすさと状態管理のシンプルさを重視して設計しました。",
    tech: ["JavaScript", "JSON", "UI Design"], image: "/images/works/fridge-assistant/fridge-assistant.png",
    github: "https://ak-dot-com.github.io/fridge-assistant/", demo: null, featured: true,
  },
  {
    slug: "portfolio-site", title: "AK_dot_com Portfolio", category: "Portfolio / Next.js",
    description: "制作から運用までの対応力を、端的に伝えるポートフォリオサイト。",
    overview: "案件獲得・採用担当者へのアピールを目的としたポートフォリオサイトです。Next.js（App Router）とコンポーネント設計を活かし、後から実績を追加しやすい拡張性を意識して構築しました。情報設計とビジュアルを全面的に見直し、得意領域と仕事の進め方が短時間で伝わる構成に刷新しています。",
    tech: ["Next.js", "React", "JavaScript", "CSS Modules"], image: "/images/works/portfolio-site/ak-dot-com.github.io_portfolio_AK_dot_com_.png",
    github: "https://github.com/AK-dot-com/ak_dot_com_portfolio", demo: null, featured: true,
  },
  {
    slug: "ui-improvement", title: "UI改善提案", category: "UX Improvement",
    description: "既存画面の導線と情報設計を見直し、より自然な操作体験を提案。",
    overview: "既存Webサイトの導線・情報設計上の課題を分析し、改善案の提示から一部実装までを行ったプロジェクトです。ユーザー行動を踏まえた優先度付けと、実装コストを踏まえた現実的な改善提案を意識しています。",
    tech: ["UX Research", "UI Design", "HTML", "CSS"], image: "/images/works/ui-improvement/ui-improvement.png",
    github: null, demo: null, featured: true,
  },
];

export function getWorkBySlug(slug) { return works.find((work) => work.slug === slug); }
export function getFeaturedWorks() { return works.filter((work) => work.featured); }
