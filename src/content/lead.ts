/**
 * The two questions a TikTok ad visitor answers before WhatsApp opens (src/components/LeadQuestions.tsx).
 * The answers are added to the WhatsApp message, so the shop reads the area and the district in the first message.
 */
export const leadQuestions = {
  title: "قبل ما نفتح الواتساب",
  lead: "اكتب المساحة والحي حتى نجهّز لك السعر.",
  area: { label: "المساحة التقريبية (متر مربع)", placeholder: "مثال: 40", error: "اكتب المساحة بالأرقام." },
  district: { label: "الحي أو المدينة", placeholder: "مثال: حي الملقا", error: "اكتب اسم الحي أو المدينة." },
  send: "أرسل على واتساب",
  note: "المساحة تقريبية، ونؤكدها في المعاينة.",
  close: "إغلاق",
  areaLine: (area: number) => `المساحة التقريبية: ${area} م²`,
  districtLine: (district: string) => `الحي: ${district}`,
};
