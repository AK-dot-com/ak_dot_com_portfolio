export const works = [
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
