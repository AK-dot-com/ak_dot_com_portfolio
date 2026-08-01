import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata = {
  title: {
    default: "AK_dot_com Portfolio | Web制作・フロントエンド開発",
    template: "%s | AK_dot_com Portfolio",
  },
  description:
    "制作から運用まで対応するWeb制作者・AKのポートフォリオサイト。HTML/CSS/JavaScriptによるフロントエンド開発、WordPress運用、サーバー移管、サイト改善の実績を紹介しています。",
  openGraph: {
    title: "AK_dot_com Portfolio",
    description:
      "制作から運用まで対応するWeb制作者・AKのポートフォリオサイト。",
    type: "website",
    locale: "ja_JP",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
