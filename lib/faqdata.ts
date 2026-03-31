import { commonApi } from "@/utils/commonApi";

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}
 
export async function fetchFAQs(): Promise<FAQItem[]> {
  const data = await commonApi({ url: "/pages/voter-education" });
  const fetchFAQsection = data.sections.find((s: any) => s.section_type === "faq");
  return fetchFAQsection.content.map((c: any, i: number) => ({
    id: i + 1,
    question: c.question,
    answer: c.answer,
  }));
}
 