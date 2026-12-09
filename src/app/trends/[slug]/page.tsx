import type { Metadata } from "next";
import Link from "next/link";
import {
  AUTO_TREND_SEED_PAGES,
  generateAutoTrendPage,
} from "@/modules/seo-engine/auto-content-generator";

interface TrendPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: TrendPageProps): Promise<Metadata> {
  const { slug } = await params;
  const decoded = decodeURIComponent(slug).replace(/-/g, " ");
  const pageData = generateAutoTrendPage(decoded);

  return {
    title: pageData.seoTitle,
    description: pageData.metaDescription,
    keywords: [pageData.keyword, ...pageData.competitorPatterns, ...pageData.hashtags],
  };
}

export default async function TrendAutoPage({ params }: TrendPageProps) {
  const { slug } = await params;
  const decoded = decodeURIComponent(slug).replace(/-/g, " ");
  const pageData = generateAutoTrendPage(decoded);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: pageData.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  return (
    <main
      dir="rtl"
      style={{
        maxWidth: "920px",
        margin: "0 auto",
        padding: "24px 16px 48px",
        fontFamily: "tahoma, sans-serif",
        color: "#0f172a",
        lineHeight: 1.85,
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div style={{ marginBottom: "14px", display: "flex", flexWrap: "wrap", gap: "10px", fontSize: "13px" }}>
        <Link href="/" style={{ color: "#db2777", fontWeight: "bold", textDecoration: "none" }}>
          بازگشت به صفحه اصلی رویال سالن
        </Link>
        <span>•</span>
        <span style={{ color: "#475569" }}>موتور تولید محتوای خودکار SEO و GEO</span>
      </div>

      <h1 style={{ fontSize: "22px", fontWeight: 900, marginBottom: "10px" }}>
        {pageData.seoTitle}
      </h1>

      <p style={{ color: "#334155", fontSize: "14px", marginBottom: "18px" }}>
        {pageData.metaDescription}
      </p>

      <section
        style={{
          background: "#f8fafc",
          border: "1px solid #cbd5e1",
          borderRadius: "16px",
          padding: "16px",
          marginBottom: "20px",
        }}
      >
        <h2 style={{ fontSize: "16px", fontWeight: 800, marginBottom: "8px", color: "#0f172a" }}>
          پاسخ مستقیم بهینه برای موتورهای هوش مصنوعی (GEO)
        </h2>
        <p style={{ margin: 0, fontSize: "13.5px", color: "#1e293b" }}>{pageData.geoDirectAnswer}</p>
      </section>

      {pageData.contentSections.map((sec) => (
        <section key={sec.heading} style={{ marginBottom: "18px" }}>
          <h2 style={{ fontSize: "16px", fontWeight: 800, marginBottom: "6px" }}>{sec.heading}</h2>
          <p style={{ margin: 0, fontSize: "13.5px", color: "#334155" }}>{sec.body}</p>
        </section>
      ))}

      <section style={{ marginBottom: "20px" }}>
        <h2 style={{ fontSize: "15px", fontWeight: 800, marginBottom: "8px" }}>
          هشتگ‌های ترند اینستاگرام هم‌راستا با این موضوع
        </h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {pageData.hashtags.map((tag) => (
            <span
              key={tag}
              style={{
                background: "#fdf2f8",
                color: "#9d174d",
                border: "1px solid #fbcfe8",
                borderRadius: "999px",
                padding: "4px 10px",
                fontSize: "12px",
                fontWeight: "bold",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: "24px" }}>
        <h2 style={{ fontSize: "15px", fontWeight: 800, marginBottom: "8px" }}>
          سوالات متداول (FAQ)
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {pageData.faqs.map((item) => (
            <div
              key={item.q}
              style={{
                border: "1px solid #e2e8f0",
                borderRadius: "12px",
                padding: "12px",
                background: "#ffffff",
              }}
            >
              <div style={{ fontWeight: 800, fontSize: "13.5px", marginBottom: "4px" }}>{item.q}</div>
              <div style={{ fontSize: "13px", color: "#334155" }}>{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 style={{ fontSize: "14px", fontWeight: 800, marginBottom: "8px" }}>
          سایر صفحات ترند تولیدشده خودکار
        </h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {AUTO_TREND_SEED_PAGES.map((p) => (
            <Link
              key={p.slug}
              href={`/trends/${encodeURIComponent(p.slug)}`}
              style={{
                background: "#f1f5f9",
                color: "#0f172a",
                padding: "6px 12px",
                borderRadius: "10px",
                textDecoration: "none",
                fontSize: "12px",
                fontWeight: "bold",
              }}
            >
              {p.keyword}
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
