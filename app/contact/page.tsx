import { LeadForm } from "@/components/LeadForm";
import { JsonLd, PageSign } from "@/components/ui";
import { pageGraph, pageMeta } from "@/content/seo";
import { site } from "@/content/site";

const desc = "Contact Excel57 about driver onboarding, vehicle partnerships, rider direction or mobility business enquiries.";
export const metadata = pageMeta("/contact", "Contact Excel57 | Accra, Ghana", desc);

export default function Contact() {
  return (
    <>
      <PageSign title="Talk to a real person" lead="Call, message or write. If you use the form, we can send you to the right person first time."
        side={<ul className="places" aria-label="Our office"><li>Spintex, Accra<svg viewBox="0 0 72 72" aria-hidden="true"><path d="M70 36L34 6V26H2V46H34V66Z" /></svg></li></ul>}>
        <a className="button" href={site.phoneHref}>Call {site.phoneDisplay}</a><a className="button outline" href={site.whatsapp}>Message on WhatsApp</a>
      </PageSign>
      <section className="wrap section apply">
        <div>
          <h2>Ways to reach us</h2>
          <dl className="contact-ways">
            <div><dt>Phone</dt><dd><a href={site.phoneHref}>{site.phoneDisplay}</a><p>For onboarding and general support.</p></dd></div>
            <div><dt>WhatsApp</dt><dd><a href={site.whatsapp}>Start a chat</a><p>For a quick question, or to continue an application.</p></dd></div>
            <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a><p>For documents and detailed enquiries.</p></dd></div>
            <div><dt>Office</dt><dd><address>{site.address.map((l) => <span key={l}>{l}<br /></span>)}</address><p style={{ marginTop: "8px" }}>Please contact us before visiting, so the right person is there to help.</p></dd></div>
          </dl>
        </div>
        <div>
          <h2>Send us a message</h2>
          <p style={{ marginBottom: "var(--s6)" }}>Choose the topic and the form opens WhatsApp with your details filled in.</p>
          <LeadForm type="contact" />
        </div>
      </section>
      <JsonLd data={pageGraph("/contact", "Contact Excel57", desc)} />
    </>
  );
}
