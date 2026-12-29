import LegalPage from "@/components/legal/LegalPage";
import Page from "@/components/page/Page";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata("tos");

export default function TosPage() {
  return (
    <Page
      kind="legal"
      slug="tos"
      css={[
        "https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700;800&family=Geist+Mono:wght@400;500&display=swap",
        "/assets/page-tos.css",
        "/assets/theme.css",
        "/assets/pages.css",
      ]}
      tailwind="configured"
    >
      <LegalPage initial="tos" />
    </Page>
  );
}
