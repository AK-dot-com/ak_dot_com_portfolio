/**
 * 制作実績データ
 *
 * 各項目：
 * - slug        : 詳細ページ用の一意なID（/works/[slug] で使用予定）
 * - title       : 作品名
 * - category    : 分類（一覧の絞り込み・表示に使用）
 * - description : 一覧カード用の概要（短文）
 * - overview    : 詳細ページ用の説明（背景・課題・工夫点などを含む長文）
 * - tech        : 使用技術（配列）
 * - image       : サムネイル画像パス（public/images/works/<slug>/配下で管理）
 * - github      : リポジトリURL（無ければ null）
 * - demo        : デモ・公開URL（無ければ null）
 * - featured    : Home の Featured Works に表示するか
 */

export const works = [
  {
    slug: "fridge-assistant",
    title: "冷蔵庫アシスタント",
    category: "Webアプリ",
    description:
      "冷蔵庫の在庫を管理し、賞味期限や献立提案をサポートするWebアプリ。",
    overview:
      "食材の登録・賞味期限管理・簡易的な献立提案機能を持つパーソナルユースのWebアプリです。JavaScriptとJSONによるローカルデータ管理を軸に、UIの使いやすさと状態管理のシンプルさを重視して設計しました。",
    tech: ["JavaScript", "JSON"],
    image: "/images/works/fridge-assistant/fridge-assistant.png",
    github: "https://ak-dot-com.github.io/fridge-assistant/",
    demo: null,
    featured: true,
  },
  {
    slug: "portfolio-site",
    title: "Portfolio Site",
    category: "Webサイト制作",
    description:
      "フリーランスエンジニア向けのポートフォリオサイト制作。信頼感のあるシンプルなデザインを追求。",
    overview:
      "案件獲得・採用担当者へのアピールを目的としたポートフォリオサイトです。Next.js（App Router）とコンポーネント設計を活かし、後から実績や記事を追加しやすい拡張性を意識して構築しました。",
    tech: ["Next.js", "React", "JavaScript", "CSS Modules"],
    image: "/images/works/portfolio-site/ak-dot-com.github.io_portfolio_AK_dot_com_.png",
    github: null,
    demo: null,
    featured: true,
  },
  // {
  //   slug: "ui-improvement",
  //   title: "UI改善提案",
  //   category: "UX改善",
  //   description:
  //     "既存サイトのUI課題を洗い出し、改善提案と実装を行ったプロジェクト。",
  //   overview:
  //     "既存Webサイトの導線・情報設計上の課題を分析し、改善案の提示から一部実装までを担当しました。ユーザー行動を踏まえた優先度付けと、実装コストを踏まえた現実的な改善提案を意識しています。",
  //   tech: ["HTML", "CSS", "JavaScript"],
  //   image: "/images/works/ui-improvement/ui-improvement.png",
  //   github: null,
  //   demo: null,
  //   featured: true,
  // },
];

export function getWorkBySlug(slug) {
  return works.find((work) => work.slug === slug);
}

export function getFeaturedWorks() {
  return works.filter((work) => work.featured);
}