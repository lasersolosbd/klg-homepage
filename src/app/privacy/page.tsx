import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { JsonLd } from "@/components/JsonLd";
import { PrivacyContent } from "@/components/legal/LegalContent";
import { BRAND_NAME } from "@/lib/config";
import { webPageSchema } from "@/lib/schema";

const DESCRIPTION = `How ${BRAND_NAME} collects, uses, shares and protects information, including text message (SMS) information.`;

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: DESCRIPTION,
  alternates: { canonical: "/privacy" },
  openGraph: { title: "Privacy Policy", description: DESCRIPTION, url: "/privacy" },
};

export default function Page() {
  return (
    <>
      <JsonLd data={webPageSchema({ path: "/privacy", name: "Privacy Policy", description: DESCRIPTION })} />
      <LegalPage index="T-02" title="Privacy Policy">
        <PrivacyContent />
      </LegalPage>
    </>
  );
}
