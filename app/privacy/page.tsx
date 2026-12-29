import LegalPage from "@/components/legal/LegalPage";
import Page from "@/components/page/Page";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata("privacy");

export default function PrivacyPage() {
  return (
    <Page
      kind="legal"
      slug="privacy"
      css={[
        "https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700;800&family=Geist+Mono:wght@400;500&display=swap",
        "/assets/page-privacy.css",
        "/assets/theme.css",
        "/assets/pages.css",
      ]}
      tailwind="configured"
    >
      <LegalPage initial="privacy" />
    </Page>
  );
}
