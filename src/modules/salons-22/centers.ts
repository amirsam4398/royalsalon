import { ALL_220_SALONS, TEHRAN_DISTRICTS } from "@/modules/salons-22/data";
import { DISTRICT_COORDS } from "@/modules/salons-22/coords";
import { SalonItem } from "@/modules/salons-22/types";

export type CenterKind = "سالن زیبایی" | "کلینیک زیبایی";

export interface DirectoryCenter extends SalonItem {
  kind: CenterKind;
}

interface ClinicBlueprint {
  suffix: string;
  services: string[];
  experience: string;
  instagramPrefix: string;
  hasWebsite: boolean;
  verified: boolean;
}

const CLINIC_BLUEPRINTS: ClinicBlueprint[] = [
  {
    suffix: "کلینیک پوست، مو و لیزر",
    services: ["لیزر موهای زائد", "فیشال تخصصی", "مزوتراپی"],
    experience: "۸ سال سابقه",
    instagramPrefix: "clinic_skin_laser",
    hasWebsite: true,
    verified: true,
  },
  {
    suffix: "مرکز زیبایی و جوانسازی",
    services: ["فیلر و بوتاکس", "هایفوتراپی", "پاکسازی پوست"],
    experience: "۶ سال سابقه",
    instagramPrefix: "rejuvenation_center",
    hasWebsite: false,
    verified: true,
  },
];

export const ALL_DIRECTORY_CENTERS: DirectoryCenter[] = (() => {
  const baseSalons: DirectoryCenter[] = ALL_220_SALONS.map((s) => ({
    ...s,
    kind: "سالن زیبایی",
  }));

  const generatedClinics: DirectoryCenter[] = [];

  for (const d of TEHRAN_DISTRICTS) {
    const coord = DISTRICT_COORDS[d.id] || { lat: 35.7219, lng: 51.3347 };
    CLINIC_BLUEPRINTS.forEach((bp, idx) => {
      const latOffset =
        (idx === 0 ? 0.0045 : -0.0048) + ((d.id % 3) - 1) * 0.0012;
      const lngOffset =
        (idx === 0 ? -0.0052 : 0.0049) + (d.id % 2 === 0 ? 0.0014 : -0.0014);
      const slug = `d${d.id}-c${idx + 1}`;

      generatedClinics.push({
        id: `clinic-${slug}`,
        name: `${bp.suffix} ${d.name}`,
        district: d.id,
        districtName: d.name,
        address: `${d.name}، بلوار و خیابان اصلی، پلاک ${110 + d.id * 7 + idx * 12}`,
        phone: "09366681963",
        instagram: `${bp.instagramPrefix}_${d.id}`,
        website: bp.hasWebsite
          ? `https://royalsalon.vercel.app/clinic/${slug}`
          : "",
        services: bp.services,
        experience: bp.experience,
        verified: bp.verified,
        lat: Number((coord.lat + latOffset).toFixed(5)),
        lng: Number((coord.lng + lngOffset).toFixed(5)),
        kind: "کلینیک زیبایی",
      });
    });
  }

  return [...baseSalons, ...generatedClinics];
})();
