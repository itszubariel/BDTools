import ContactPage from "@/components/contact/ContactPage";
import Page from "@/components/page/Page";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata("contact");

export default function Contact() {
  return (
    <Page
      kind="contact"
      slug="contact"
      css={[
        "https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700;800&family=Geist+Mono:wght@400;500&display=swap",
        "/assets/page-contact.css",
        "/assets/theme.css",
        "/assets/pages.css",
      ]}
      tailwind="configured"
    >
      <ContactPage />
    </Page>
  );
}
