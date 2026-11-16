import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://ak-dot-com-portfolio.vercel.app"),
  title: {
    default: "AK_dot_com Portfolio | Web制作・フロントエンド開発",
    template: "%s | AK_dot_com Portfolio",
  },
  description:
    "伝わる設計と確かな実装で、Web制作から運用改善まで支えるAK_dot_comのポートフォリオ。",
  openGraph: {
    title: "AK_dot_com Portfolio",
    description:
      "伝わる設計と確かな実装。Web制作から運用改善まで支えます。",
    type: "website",
    locale: "ja_JP",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body id="top">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
