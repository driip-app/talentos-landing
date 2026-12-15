import type { GetStaticProps } from "next";
import LegalPage from "@/comps/legal/LegalPage";
import { loadLegalDoc, type LegalDoc } from "@/lib/legal";

export const getStaticProps: GetStaticProps<LegalDoc> = async () => ({ props: loadLegalDoc("terms") });

export default function TermsPage(doc: LegalDoc) {
  return (
    <LegalPage
      title="Terms of Service"
      description="The terms that apply when a business uses Driip's hiring platform."
      {...doc}
    />
  );
}
