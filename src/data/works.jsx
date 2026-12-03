export const works = [
  {
    slug: "hyakusho-ichiba", title: "株式会社 百笑市場", category: "Corporate / WordPress",
    description: "日本の農を世界へつなぐ米卸法人の公式サイト。WordPress実装、レスポンシブ対応、サーバー構築を担当。",
    overview: "茨城県下妻市を拠点に、日本産米や農畜産物を国内外へ届ける株式会社 百笑市場のコーポレートサイトリニューアルに携わりました。\n\n支給されたデザインをもとに、文字の読みやすさや情報の見せ方など、細部の改善を提案し、実装に反映しました。土日を含む10日間で、WordPressのオリジナルテーマによる全ページの実装から、テスト環境・本番環境の構築まで担当しました。",
    role: "WordPressオリジナルテーマ実装 / コーディング / サーバー構築",
    highlights: [
      "共通ヘッダー・フッターとページテンプレートを整備し、サイト全体の表示や導線を統一。",
      "スマートフォンでナビゲーションを使いやすくし、図版・表組み・長文の見やすさを調整。",
      "メインビジュアル（KV）の文字の背後に白いぼかしを加える改善を提案・実装し、写真の上でも文字を読みやすくしました。",
      "お問い合わせフォームに、管理者への通知と送信者への自動返信を実装。",
      "テスト環境と本番環境の両方を構築。",
    ],
    tech: ["WordPress", "PHP", "HTML / CSS", "JavaScript"],
    image: "/images/works/hyakusho-ichiba/desktop.png", imageAspectRatio: "16 / 9",
    github: null, demo: "https://hyakusho-ichiba.co.jp/", demoLabel: "公開サイトを見る", featured: true,
  },
  {
    slug: "malis-dental", title: "マリスデンタルクリニック", category: "Clinic / Joomla",
    description: "歯科クリニックの3言語対応サイトを改修。料金表ページの新規作成やお問い合わせフォームの構成変更を担当。",
    overview: "カンボジア・プノンペンにあるマリスデンタルクリニックの公式サイト改修を担当しました。既存のJoomlaサイトの構成を調べるところから着手し、掲載情報の更新やお問い合わせフォームの構成変更を行いました。料金表ページは新規に作成し、3言語それぞれのページを用意しました。",
    role: "既存サイトの構成調査 / 掲載情報の更新 / ページ作成 / 3言語対応 / お問い合わせフォーム改修",
    highlights: [
      "既存のJoomlaサイトで、ページや掲載情報がどのように管理されているかを調査。",
      "既存の構成に沿って掲載情報を更新し、料金表ページを3言語分新規作成。",
      "お問い合わせフォームの構成を見直し、変更を実装。",
    ],
    tech: ["Joomla"],
    image: "/images/works/malis-dental/desktop.png", imageAspectRatio: "3372 / 1860",
    github: null, demo: "https://malis-dental.com/ja/%E3%83%9B%E3%83%BC%E3%83%A0/", demoLabel: "公開サイトを見る", featured: true,
  },
  {
    slug: "fridge-assistant", title: "冷蔵庫アシスタント", category: "Web Application",
    description: "食材の在庫と賞味期限を、迷わず管理できるパーソナルWebアプリ。",
    overview: "食材の登録・賞味期限管理・簡易的な献立提案機能を持つパーソナルユースのWebアプリです。JavaScriptとJSONによるローカルデータ管理を軸に、UIの使いやすさと状態管理のシンプルさを重視して設計しました。",
    tech: ["JavaScript", "JSON", "UI Design"], image: "/images/works/fridge-assistant/fridge-assistant.png",
    github: "https://ak-dot-com.github.io/fridge-assistant/", demo: null, featured: true,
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
