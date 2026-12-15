import type { GetStaticProps } from "next";
import LegalPage from "@/comps/legal/LegalPage";
import { loadLegalDoc, type LegalDoc } from "@/lib/legal";

export const getStaticProps: GetStaticProps<LegalDoc> = async () => ({ props: loadLegalDoc("privacy") });

export default function PrivacyPage(doc: LegalDoc) {
  return (
    <LegalPage
      title="Privacy Policy"
      description="How Driip handles personal information for job applicants, employer users and visitors."
      {...doc}
    />
  );
}
