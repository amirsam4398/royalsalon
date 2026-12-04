"use client";

import { SalonItem } from "@/modules/salons-22/types";

export default function SalonCard({
  salon,
  distanceKm,
}: {
  salon: SalonItem;
  distanceKm?: number | null;
}) {
  const contactPhone = salon.phone || "09366681963";
  const igUrl = salon.instagram
    ? `https://instagram.com/${salon.instagram}`
    : "#register-salon";

  const formattedDist =
    typeof distanceKm === "number"
      ? distanceKm < 1
        ? `${Math.round(distanceKm * 1000)} متر`
        : `${distanceKm.toFixed(1)} کیلومتر`
      : null;

  return (
    <article className="salon-card">
      <div>
        <div className="card-top-row">
          <span className="badge-district">{salon.districtName}</span>
          <span style={{ fontSize: "11px", color: "#16a34a", fontWeight: "bold" }}>
            {formattedDist ? `📍 ${formattedDist}` : "✔ تایید شده"}
          </span>
        </div>

        <h2 className="salon-name">{salon.name}</h2>

        <p className="salon-info">📍 آدرس محل: {salon.address}</p>

        <p className="salon-info">
          ⏳ سابقه: {salon.experience || "فعال در حوزه زیبایی تهران"}
        </p>

        {salon.instagram ? (
          <p className="salon-info" style={{ color: "#be185d", fontWeight: "bold" }}>
            📸 پیج اینستاگرام: @{salon.instagram}
          </p>
        ) : (
          <p className="salon-info" style={{ color: "#9d174d" }}>
            📸 پیج اینستاگرام: در حال ثبت رسمی
          </p>
        )}

        {salon.website ? (
          <p className="salon-info" style={{ color: "#9d174d" }}>
            🌐 وب‌سایت:{" "}
            <a
              href={salon.website}
              target="_blank"
              rel="noreferrer"
              style={{ textDecoration: "underline" }}
            >
              {salon.website}
            </a>
          </p>
        ) : (
          <p className="salon-info" style={{ color: "#9d174d" }}>
            🌐 وب‌سایت: پروفایل اختصاصی در رویال سالن
          </p>
        )}

        {salon.phone && (
          <p className="salon-info">
            📞 تلفن: <span dir="ltr">{salon.phone}</span>
          </p>
        )}

        <div className="tags-wrap">
          {salon.services.map((srv) => (
            <span key={srv} className="service-tag">
              {srv}
            </span>
          ))}
        </div>
      </div>

      <div className="card-actions">
        <a href={`tel:${contactPhone}`} className="btn-pink">
          تماس با سالن
        </a>
        <a
          href={igUrl}
          target={salon.instagram ? "_blank" : undefined}
          rel={salon.instagram ? "noreferrer" : undefined}
          className="btn-soft"
        >
          {salon.instagram ? "مشاهده پیج" : "تکمیل اطلاعات"}
        </a>
      </div>
    </article>
  );
}
