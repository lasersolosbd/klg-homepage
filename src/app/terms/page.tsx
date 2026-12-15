import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { JsonLd } from "@/components/JsonLd";
import { TermsContent } from "@/components/legal/LegalContent";
import { BRAND_NAME } from "@/lib/config";
import { webPageSchema } from "@/lib/schema";

const DESCRIPTION = `Terms for ${BRAND_NAME}'s websites and services, including monthly billing, cancellation and our text message (SMS) program.`;

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: DESCRIPTION,
  alternates: { canonical: "/terms" },
  openGraph: { title: "Terms & Conditions", description: DESCRIPTION, url: "/terms" },
};

export default function Page() {
  return (
    <>
      <JsonLd data={webPageSchema({ path: "/terms", name: "Terms & Conditions", description: DESCRIPTION })} />
      <LegalPage index="T-01" title="Terms & Conditions">
        <TermsContent />
      </LegalPage>
    </>
  );
}
