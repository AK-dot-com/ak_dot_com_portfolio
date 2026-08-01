# AK_dot_com Portfolio

Web制作・フロントエンド開発者向けポートフォリオサイト。
「制作から運用まで対応できるWeb制作者」であることを、案件獲得・採用担当者に伝えることを目的としています。

## プロジェクト概要

- **サイト名**：AK_dot_com Portfolio
- **コンセプト**：制作から運用まで対応できるWeb制作者
- **公開予定**：Vercel

単なる作品紹介サイトではなく、実務で使えるコード設計・拡張性を意識して構築しています。ポートフォリオサイト自体を「実績」として提示できる状態を目指しています。

## 制作目的

- Web制作・業務委託案件の獲得
- フロントエンドエンジニアとしての採用活動
- 以下の強みを伝えること
  - HTML/CSS/JavaScriptによるWeb制作
  - WordPress運用・CMS管理
  - サーバー移管などのインフラ関連対応
  - 公開後のサイト改善・運用経験

## 使用技術

| 分野 | 技術 |
| --- | --- |
| フレームワーク | Next.js 16 (App Router) |
| UI | React 19 |
| 言語 | JavaScript（TypeScriptは今回未使用） |
| スタイリング | CSS Modules |
| アイコン | lucide-react（MITライセンス、軽量なSVGアイコンセット） |
| Lint | ESLint (eslint-config-next) |
| バージョン管理 | Git / GitHub |
| ホスティング | Vercel（予定） |

## 技術選定理由

### Next.js（App Router）を選んだ理由

- ファイルベースルーティングにより、`/works`・`/contact`のようなページ追加、および将来の`/works/[slug]`・`/about`・`/blog`のような拡張が容易
- サーバーコンポーネントを標準採用し、SEOに有利な静的な出力にしやすい
- `metadata` APIによるページ単位のtitle/description/OGP設定が標準機能として用意されている
- Vercelとの親和性が高く、公開までの導線がシンプル

### TypeScriptを使用しない理由

- 今回のスコープ（3ページ＋シンプルなデータ構造）では型システムの恩恵よりも実装速度を優先
- 将来的に型の恩恵が必要になった場合（Works詳細ページの型定義、フォームのバリデーション強化など）は段階的にTypeScript化できる設計にしている

### CSS Modulesを選んだ理由

- 追加ライブラリ（Tailwind等）に依存せず、Next.js標準機能のみで完結
- コンポーネント単位でスタイルのスコープが閉じるため、命名衝突や意図しない上書きが起きにくい
- 保守性を優先し、「不要なライブラリは使用しない」という方針に合致

### フォントにOS標準フォントスタックを採用した理由

- `next/font/google`によるWebフォント最適化も検討したが、以下の理由から見送り
  - 外部フォントサービスへの依存を減らし、ビルドの安定性を優先するため
  - ポートフォリオサイトにおいては、フォントよりも構成・UI・実装品質そのものを評価対象と考えたため
  - Mac/Windows双方の主要OSで自然に読みやすい文字が表示されることを優先したため
- `src/styles/variables.css`にて、和文用（`--font-jp`）・欧文用（`--font-en`）のフォントスタックをトークンとして分離管理しており、将来Webフォットに変更する場合もこのファイルの修正のみで対応可能

## ディレクトリ構成

```
src/
├ app/
│  ├ layout.js            # 共通レイアウト（Header/Footer/metadata）
│  ├ page.js               # Home
│  ├ page.module.css
│  ├ globals.css           # リセット・共通ユーティリティ（.container, .section等）
│  ├ works/
│  │  ├ page.js            # Works一覧（データから自動生成）
│  │  └ page.module.css
│  └ contact/
│     ├ page.js            # Contact（フォームUI）
│     └ page.module.css
│
├ components/
│  ├ Header.jsx / .module.css
│  ├ Footer.jsx / .module.css
│  ├ SectionTitle.jsx / .module.css   # 見出し（eyebrow/title/description）共通化
│  ├ WorkCard.jsx / .module.css       # 実績カード
│  ├ SkillCard.jsx / .module.css      # スキルカード
│  └ ContactForm.jsx / .module.css    # フォーム本体（クライアントコンポーネント）
│
├ data/
│  └ works.js              # 実績データ（slug/category/overview/tech/github/demo等）
│
└ styles/
   └ variables.css         # デザイントークン（色・タイポグラフィ・余白・レイアウト）

public/
└ images/
   └ works/
      ├ fridge-assistant/thumbnail.svg
      ├ portfolio-site/thumbnail.svg
      └ ui-improvement/thumbnail.svg
```

## 実装した機能

- **Home**：Hero（背景イラスト・プロセスステップ付き）／About Me（アイコン特徴カード）／Skills（習熟度バー・対応範囲）／Featured Works／Contact誘導の5セクション構成
- **ナビゲーション**：ヘッダーをスクロール位置に連動させ、現在表示中のセクション（Home/About/Skills/Works/Contact）をハイライト表示
- **Works**：`data/works.js`を元にWorkCardを自動生成する一覧ページ。サムネイルは上部トリミング・4:3比率で表示サイズを統一
- **Works詳細（`/works/[slug]`）**：各実績のスクリーンショット全体・概要・使用技術・GitHub/Demoリンクを表示する動的ルート。`generateStaticParams`で静的生成
- **Contact**：名前・メールアドレス・お問い合わせ内容の入力フォームUI（送信処理は未実装、UIの動作確認のみ可能）
- **共通コンポーネント化**：Header / Footer / SectionTitle / WorkCard / IconFeatureCard / SkillBar / Reveal
- **マイクロインタラクション**：`Reveal`コンポーネントによるスクロール連動のフェードイン（IntersectionObserverのみ、追加ライブラリ不使用）
- **レスポンシブ対応**：Desktop / Tablet / Mobileでのレイアウト崩れがないよう主要ブレークポイントで調整
- **SEO対応の下地**：ページごとの`metadata`（title/description）、OGP設定
- **アクセシビリティ配慮**：`:focus-visible`によるキーボードフォーカス表示、`prefers-reduced-motion`対応

## 今後の拡張予定

### Phase2：`/about`ページ

経歴・制作経験・対応領域の詳細を掲載。

### Phase3：`/blog`ページ

Next.js学習記録・JavaScript解説・Web制作ノウハウなどの技術記事を掲載。MDXの導入も選択肢として検討。

### その他

- Contactフォームの送信処理実装（`app/api/contact/route.js`などのAPI Routeを追加し、`ContactForm.jsx`からfetchする構成に拡張予定）
- サムネイル画像を実際の制作物のスクリーンショット・写真に差し替え（現状は`public/images/works/<slug>/`配下にSVGプレースホルダーを配置）
- Hero背景の画像を実写真・実イラストに差し替え（現状は`public/images/hero/hero-background.svg`のプレースホルダー。横長・16:9目安の画像を推奨）
- Skillsセクションの習熟度（%）は暫定値です。`src/app/page.js`内の`TECHNICAL_SKILLS`を実際のレベルに合わせて調整してください
