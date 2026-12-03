import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { pageMetadata } from "@/lib/seo";
import { mailto, site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Privacy",
  description: `How ${site.name} handles the details you share through this website.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Privacy", path: "/privacy" },
        ]}
        title="Privacy"
      />
      <Section>
        <div className="max-w-3xl space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg [&_h2]:pt-4 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-foreground">
          <p>This website does not use advertising trackers and does not store the enquiries you send.</p>
          <h2>Enquiries</h2>
          <p>
            The contact form and calculator do not save anything on our server. When you press send, your browser
            opens WhatsApp or your email app with the message filled in, and you choose whether to send it. We use
            those details only to answer your enquiry.
          </p>
          <h2>Maps</h2>
          <p>
            The contact and location pages show an embedded Google Map, which is subject to Google&rsquo;s own privacy
            policy.
          </p>
          <h2>Questions</h2>
          <p>
            Write to{" "}
            <a href={mailto} className="font-medium text-primary hover:underline">
              {site.email}
            </a>{" "}
            and we will help.
          </p>
        </div>
      </Section>
    </>
  );
}
