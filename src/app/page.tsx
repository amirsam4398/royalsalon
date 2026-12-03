import { SAMPLE_SALONS, TEHRAN_DISTRICTS } from "@/modules/salons-22/data";
import { generateRoyalSalonJsonLd } from "@/modules/seo-geo/schema";

export default function HomePage() {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://royalsalon.vercel.app";
  const jsonLd = generateRoyalSalonJsonLd(baseUrl);

  return (
    <main className="min-h-screen bg-black text-amber-50 p-6 md:p-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-5xl mx-auto space-y-8">
        <header className="border border-amber-500/30 rounded-2xl p-6 bg-zinc-950/90">
          <p className="text-xs text-amber-400 mb-2">
            استارتاپ فناورانه هوش مصنوعی رویال فام | رویال سالن
          </p>
          <h1 className="text-2xl md:text-4xl font-bold text-amber-300">
            پلتفرم هوشمند سئو، GEO و معرفی سالن‌های زیبایی تهران
          </h1>
          <p className="mt-3 text-sm md:text-base text-zinc-300 leading-7">
            پوشش {TEHRAN_DISTRICTS.length} منطقه تهران با هدف معرفی ۲۲۰ سالن
            زیبایی منتخب همراه با آدرس، شماره تماس، پیج اینستاگرام و ساختار
            بهینه‌شده برای موتورهای جستجو و هوش مصنوعی.
          </p>
        </header>

        <section
          aria-label="فهرست سالن‌های زیبایی"
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {SAMPLE_SALONS.map((salon) => (
            <article
              key={salon.id}
              className="border border-amber-500/20 rounded-xl p-5 bg-zinc-950 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <span className="text-xs text-amber-400">
                  {salon.districtName}
                </span>
                <h2 className="text-lg font-semibold text-white">
                  {salon.name}
                </h2>
                <p className="text-xs text-zinc-400">{salon.address}</p>
                <p className="text-xs text-amber-200">
                  اینستاگرام: @{salon.instagram}
                </p>
                <p className="text-xs text-zinc-300">
                  تماس: <span dir="ltr">{salon.phone}</span>
                </p>
              </div>

              <a
                href={`tel:${salon.phone}`}
                className="text-center py-2 px-4 rounded-lg bg-amber-500 text-black font-semibold text-sm hover:bg-amber-400 transition"
              >
                تماس مستقیم با سالن
              </a>
            </article>
          ))}
        </section>

        <footer className="border-t border-zinc-800 pt-6 text-xs text-zinc-400 flex flex-col md:flex-row justify-between gap-2">
          <span>پشتیبانی و مشاوره: 09366681963</span>
          <span>ایمیل پشتیبانی: amirsamyaghobi62@gmail.com</span>
        </footer>
      </div>
    </main>
  );
}
