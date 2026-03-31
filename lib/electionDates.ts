import { commonApi } from "@/utils/commonApi";

export interface ElectionDate {
  id: number;
  title: string;
  date: string;
}

export async function fetchElectionDates(): Promise<ElectionDate[]> {
  const data = await commonApi({ url: "/pages/voter-education" });
  const datesSection = data.sections.find((s: any) => s.section_type === "dates");
  return datesSection.content.map((c: any, i: number) => ({
    id: i + 1,
    title: c.title,
    date: c.date,
  }));
}