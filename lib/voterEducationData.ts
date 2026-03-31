import {commonApi} from "@/utils/commonApi";

export interface VotingStep {
  id: number;
  title: string;
  description: string;
  tip: string;
}

export interface PageContent {
  heroTitle: string;
  heroSubtitle: string;
  sectionTitle: string;
  steps: VotingStep[];
}



export async function fetchVoterEducationContent(): Promise<PageContent> {
  const data = await commonApi({ url: "/pages/voter-education" });
  const stepsSection = data.sections.find((s: any) => s.section_type === "steps");
  console.log(stepsSection);

  const stepsContent = Array.isArray(stepsSection.content)
    ? stepsSection.content
    : [stepsSection.content];

  return {
    heroTitle: data.title,
    heroSubtitle: "Simple guidance to help you understand the voting process",
    sectionTitle: stepsSection.section_title,
    steps: stepsContent.map((c: any) => ({
      id: c.step,
      title: c.title,
      description: c.description,
      tip: c.meta.note,
    })),
  };
}