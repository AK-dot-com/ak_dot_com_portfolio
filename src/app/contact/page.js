import SectionTitle from "@/components/SectionTitle";
import ContactForm from "@/components/ContactForm";
import styles from "./page.module.css";

export const metadata = {
  title: "Contact",
  description: "Web制作・サイト運用・改善に関するお問い合わせはこちらから。",
};

export default function ContactPage() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <SectionTitle
          eyebrow="Contact"
          title="お問い合わせ"
          description="Web制作・サイト運用・改善などのご相談をお気軽にお送りください。"
        />
        <ContactForm />
      </div>
    </section>
  );
}
