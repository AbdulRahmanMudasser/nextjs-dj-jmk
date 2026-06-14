
export const institutesData = [
  {
    id: "JMK-LHR-01",
    name: "Jamia Karimia Model Campus",
    city: "Lahore",
    type: "Madrasa",
    programs: ["Dars-e-Nizami", "Hifz", "Tafsir"],
    contact: { phone: "+92 300 1112233", email: "lhr@jmk.edu.pk" },
    principal: "Mufti Abdullah Farooqi",
    coords: { lat: 31.5204, lng: 74.3587 },
    website: "https://example.org/lahore",
    photos: [
      "/images/inst/lhr-1.jpg",
      "/images/inst/lhr-2.jpg",
      "/images/inst/lhr-3.jpg",
    ],
  },
  {
    id: "JMK-KHI-02",
    name: "Jamia Karimia Karachi Campus",
    city: "Karachi",
    type: "College",
    programs: ["Intermediate", "BS Islamic Studies", "IT Diplomas"],
    contact: { phone: "+92 331 5557788", email: "khi@jmk.edu.pk" },
    principal: "Prof. Saad-ur-Rahman",
    coords: { lat: 24.8607, lng: 67.0011 },
    website: "https://example.org/karachi",
    photos: ["/images/inst/khi-1.jpg", "/images/inst/khi-2.jpg"],
  },
  {
    id: "JMK-ISB-03",
    name: "Jamia Karimia Islamabad",
    city: "Islamabad",
    type: "School",
    programs: ["Primary", "Secondary", "Hifz Support"],
    contact: { phone: "+92 345 9090909", email: "isb@jmk.edu.pk" },
    principal: "Maulana Bilal Ahmed",
    coords: { lat: 33.6844, lng: 73.0479 },
    website: "https://example.org/islamabad",
    photos: ["/images/inst/isb-1.jpg"],
  },
];

// ----------------------
// Filter Option Generators
// ----------------------
export const cityOptions = ["All", ...new Set(institutesData.map((d) => d.city))];
export const typeOptions = ["All", "School", "College", "Madrasa"];
export const programOptions = [
  "All",
  ...new Set(institutesData.flatMap((d) => d.programs)),
];
