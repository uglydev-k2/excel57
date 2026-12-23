import Link from "next/link";
import { Apply } from "@/components/Apply";
import { Checklist } from "@/components/Checklist";
import { Caution, JsonLd, PageSign, RoadSteps } from "@/components/ui";
import { pageGraph, pageMeta } from "@/content/seo";

const desc = "Start your Yango driver journey with Excel57. Review requirements, understand the onboarding steps and apply for support in Accra or Kumasi.";
export const metadata = pageMeta("/drivers", "Become a Yango Driver in Ghana | Excel57", desc);

export default function Drivers() {
  return (
    <>
      <PageSign active="drive" title="Drive with Yango, with a local team behind you" lead="We explain the requirements, help you get your documents ready and take you through onboarding.">
        <a className="button" href="#apply">Start my application</a><a className="button outline" href="#requirements">Check requirements</a>
      </PageSign>
      <section className="wrap section" id="requirements">
        <h2>What you need to get started</h2>
        <p className="measure">Requirements can change, so our team will confirm the latest details during onboarding.</p>
        <Checklist items={[
          { title: "Valid driving licence", text: "A valid Ghanaian Class B, C or D licence that suits the vehicle you intend to drive." },
          { title: "Aged 25 or over", text: "You should be at least 25 years old and have valid identification." },
          { title: "Nationality or permit", text: "Ghanaian identification, or a valid residence and work permit where applicable." },
          { title: "Access to a vehicle", text: "Your own eligible vehicle, a partner vehicle, or talk to us about the options available." },
          { title: "Current vehicle documents", text: "Roadworthy certificate, insurance and other required documents must be up to date." },
          { title: "Ready for Yango Pro", text: "A suitable smartphone, and time to complete the platform’s identification and training steps." },
        ]} />
      </section>
      <section className="wrap section-end">
        <h2>From application to first trip</h2>
        <RoadSteps steps={[
          { title: "Apply", text: "Send your contact details, city, licence class and vehicle access." },
          { title: "Review documents", text: "We confirm eligibility and explain any missing documents or vehicle checks." },
          { title: "Complete onboarding", text: "Follow the identification, training and Yango Pro activation steps." },
          { title: "Start driving", text: "Go online when you are ready, and stay in touch with us for support." },
        ]} />
      </section>
      <Apply type="driver" title="Start your driver application" text="Four quick questions first, then your name. No documents are needed at this stage." />
      <section className="wrap section">
        <Caution title="Know this before you start" items={[
          "You choose when you are available to drive.",
          "Earnings vary with hours, demand, city, vehicle costs and completed trips.",
          "Review the platform and partner fees that apply before activation.",
          "Never pay anyone who cannot provide an official Excel57 contact trail.",
        ]} />
      </section>
      <section className="wrap section-end">
        <h2>Already own an eligible vehicle?</h2>
        <p className="measure" style={{ marginTop: "var(--s4)" }}>You can also talk to us about placing a driver in it and having it managed. <Link href="/vehicle-owners">See how vehicle management works</Link>.</p>
      </section>
      <JsonLd data={pageGraph("/drivers", "Become a Yango driver in Ghana", desc, "Drivers in Ghana")} />
    </>
  );
}
