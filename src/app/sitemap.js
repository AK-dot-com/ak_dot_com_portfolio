const baseUrl = "https://ak-dot-com-portfolio.vercel.app";

export default function sitemap() {
  return [
    ["", 1], ["/works", 0.8], ["/contact", 0.7], ["/writing", 0.9],
    ["/writing/debt-settlement", 0.8], ["/writing/career", 0.8],
  ].map(([path, priority]) => ({ url: `${baseUrl}${path}`, changeFrequency: "monthly", priority }));
}
