/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // 開発初期段階のプレースホルダーとしてSVGサムネイルを使用しているため許可。
    // 本番用の実写真（jpg/png）に差し替え次第、削除して問題ありません。
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
