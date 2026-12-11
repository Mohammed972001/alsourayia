// Catalogues the owner sent. On 2026-12-11 the owner asked for each one to carry this shop's name, phones and
// website instead of the supplier's, so supplier covers, logos, contacts, QR codes, company pages and people were
// removed and our cover and contact pages added. The three Polyflor files are still the originals (2026-11-03).
export interface Catalog {
  slug: string;
  title: string;
  description: string;
}

export const catalogGroups: { title: string; items: Catalog[] }[] = [
  {
    title: "موكيت المربعات",
    items: [
      { slug: "carpet-tiles-smooth", title: "Smooth", description: "ألوان سادة هادئة للمكاتب." },
      { slug: "carpet-tiles-avento", title: "Avento", description: "ثلاثة ألوان بوبر حلقي للمكاتب والقاعات." },
      { slug: "carpet-tiles-vienna", title: "Vienna", description: "وبر بمستويات متعددة بثلاثة ألوان." },
      { slug: "carpet-tiles-nylon", title: "Nylon", description: "مربعات نايلون بستة ألوان." },
      { slug: "carpet-tiles-altas-cloudy", title: "Altas وCloudy", description: "مربعات نايلون بأربعة ألوان مع طرق التركيب." },
      { slug: "carpet-tiles-lume-forest", title: "Lume", description: "ستة ألوان مخططة للقاعات والمكاتب." },
      { slug: "carpet-tiles-spring", title: "Spring", description: "14 لونًا بوبر حلقي مستوٍ." },
      { slug: "carpet-tiles-aurora", title: "Aurora", description: "ثمانية ألوان مع طرق التركيب." },
      { slug: "carpet-tiles-euro", title: "Euro", description: "ثمانية ألوان للمكاتب مع طرق التركيب." },
      { slug: "carpet-tiles-velora", title: "Velora", description: "ألوان للمكاتب مع القيم الفنية." },
      { slug: "carpet-tiles-black-horse", title: "Black Horse", description: "سبعة ألوان مع نتائج الاختبارات." },
    ],
  },
  {
    title: "سجاد المساجد",
    items: [{ slug: "mosque-carpets-2026", title: "سجاد المساجد 2026", description: "تصاميم سجاد المساجد بأنواع الخيوط والأوزان." }],
  },
  {
    title: "الفينيل والأرضيات الصلبة",
    items: [
      { slug: "polyflor-xl-pu", title: "فينيل طبي XL PU", description: "ورقة فنية وألوان من Polyflor." },
      { slug: "polyflor-classic-mystique", title: "فينيل طبي Classic Mystique", description: "ورقة فنية وألوان من Polyflor." },
      { slug: "polyflor-classic-mystique-pure", title: "Classic Mystique Pure Colours", description: "الألوان السادة من Polyflor." },
      { slug: "lvt-vinyl-tiles-vinexa", title: "فينيل Vinexa LVT", description: "بلاط فينيل 60 × 60 سم." },
    ],
  },
  {
    title: "باركيه SPC واللامينيت",
    items: [
      { slug: "spc-flooring-5mm", title: "باركيه SPC 5 مم", description: "شرائح بشكل الخشب مع الإكسسوارات." },
      { slug: "spc-planks-and-herringbone-5mm", title: "باركيه SPC 5 مم ألواح وسمكة", description: "15 لون ألواح وستة ألوان سمكة." },
      { slug: "spc-herringbone-5mm", title: "باركيه SPC سمكة 5 مم", description: "ستة ألوان بنقشة السمكة." },
      { slug: "laminate-flooring-8mm", title: "باركيه لامينيت 8 مم", description: "12 لونًا مع الوزرات والإكسسوارات." },
      { slug: "laminate-planks-8mm-hdf", title: "باركيه لامينيت ألواح 8 مم", description: "24 لونًا بقلب HDF." },
      { slug: "laminate-herringbone-8mm", title: "باركيه لامينيت سمكة 8 مم", description: "أربعة ألوان بنقشة السمكة." },
      { slug: "laminate-wide-herringbone-8mm", title: "باركيه لامينيت سمكة عريضة", description: "ستة ألوان بسمكة عريضة 8 مم." },
    ],
  },
  {
    title: "تكسيات الجدران والديكور",
    items: [
      { slug: "fluted-wall-panels", title: "بانوهات جدران مضلعة", description: "13 موديل بألوانها وصور تطبيق." },
      { slug: "wpc-wall-cladding-decking", title: "ألواح WPC للجدران والتراسات", description: "تكسية جدران وديكنج خارجي بخمسة ألوان." },
      { slug: "sheet-board-wall-5mm", title: "شيت بورد للجدران 5 مم", description: "41 موديل بعينة وصورة غرفة ومقاسات." },
      { slug: "sheet-board-wall-colours", title: "شيت بورد: دليل الموديلات", description: "42 موديل بعينة وصورة غرفة." },
      { slug: "sheet-board-alternative-panels", title: "بديل الشيبورد", description: "37 لونًا منها نقشات ومرايا." },
      { slug: "marble-alternative-sheets", title: "بديل الرخام", description: "33 لونًا بلوح 122 × 290 سم." },
      { slug: "ps-skirting-and-decor-frames", title: "وزرات وبراويز PS", description: "بالأبيض والأسود مع خطوات التركيب." },
    ],
  },
  {
    title: "أرضيات الفوم والمطاط",
    items: [
      { slug: "eva-foam-floor-tiles", title: "فوم EVA متداخل", description: "قطع فوم متداخلة لغرف الأطفال وصالات التدريب." },
      { slug: "rubber-roll-flooring-8mm", title: "رول مطاط 8 مم", description: "مطاط معاد تدويره بحبيبات EPDM مع البيانات الفنية." },
    ],
  },
];
