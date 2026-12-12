import type { Metadata } from "next";
import { LegalPage } from "@/components/Legal";

const DATA = {"title": "Disclaimer | Geddit", "heading": "Disclaimer", "intro": ["Geddit provides general information and practical organizational tools to help people understand everyday problems, organize relevant details, and identify possible next steps. This Disclaimer explains the limitations of our services and the responsibilities of people using Geddit."], "sections": [{"heading": "1. About Geddit", "paragraphs": ["Geddit is an online service that helps people organize everyday problems and identify practical next steps. Our services may include personalized Quick Plans, checklists, suggested communications, and links to relevant resources. Geddit provides informational and organizational assistance only. We do not investigate disputes, represent customers, or make decisions on their behalf."]}, {"heading": "2. Not Professional Advice", "paragraphs": ["Geddit does not provide legal, financial, medical, tax, or other regulated professional advice. A Geddit Quick Plan is not a substitute for advice from a qualified professional who can consider your specific circumstances. Using Geddit does not establish a lawyer-client, advisor-client, or other professional relationship. If your situation involves legal deadlines, safety concerns, significant financial risks, or other serious consequences, seek appropriate professional assistance."]}, {"heading": "3. AI-Generated Content", "paragraphs": ["Geddit uses automated technology, including artificial intelligence, to help prepare personalized Quick Plans. Although we aim to provide useful information, generated content may contain errors, omissions, outdated information, or suggestions that do not fully apply to your circumstances. You should review and independently verify important information before relying on it or taking action."]}, {"heading": "4. Your Responsibility", "paragraphs": ["You are responsible for reviewing the information in your Geddit Plan, checking important facts, and deciding what actions to take. Where a situation involves legal deadlines, safety concerns, significant financial risks, or other serious consequences, seek appropriate professional assistance promptly. You should not rely solely on a Geddit Plan when making important decisions."]}, {"heading": "5. Third-Party Information", "paragraphs": ["Geddit may refer you to external websites, government resources, organizations, or other third-party information. These resources are provided for convenience and informational purposes. Geddit does not control third-party websites or guarantee the accuracy, completeness, availability, or suitability of their information. You should verify important details directly with the relevant source."]}, {"heading": "6. No Guarantee of Outcomes", "paragraphs": ["Geddit does not guarantee that following a Quick Plan will resolve a problem, prevent a loss, or produce a particular result. Outcomes depend on individual circumstances, the accuracy and completeness of the information provided, decisions made by the user, and factors outside Geddit's control."]}, {"heading": "7. Contact", "paragraphs": ["If you have questions about this Disclaimer or Geddit's services, please contact us at gedditsolutions@gmail.com."]}]} as const;

export const metadata: Metadata = {
  title: DATA.title,
  description:
    "What Geddit does and does not do: general information and practical organizational tools for everyday problems in BC, not professional advice.",
  alternates: { canonical: "/disclaimer" },
};

export default function Page() {
  return (
    <LegalPage
      heading={DATA.heading}
      updated="October 7, 2026"
      intro={[...DATA.intro]}
      sections={DATA.sections.map((s) => ({ heading: s.heading, paragraphs: [...s.paragraphs] }))}
    />
  );
}
