import Link from "next/link";
import { JsonLd, PageSign } from "@/components/ui";
import { pageGraph, pageMeta } from "@/content/seo";

const desc = "Answers about Excel57 driver onboarding, vehicle partnerships, Yango rides and mobility partnership enquiries in Ghana.";
export const metadata = pageMeta("/faq", "Frequently Asked Questions | Excel57 Ghana", desc);

const groups: { title: string; items: [string, string][] }[] = [
  { title: "About Excel57", items: [
    ["Is Excel57 part of Yango?", "Excel57 operates as a Yango partner in Ghana, supporting driver onboarding and operational relationships. Yango remains the independent technology platform used for trips."],
    ["Where does Excel57 operate?", "Accra and Kumasi. If you live elsewhere, contact the team to find out whether support is available."],
    ["How will Excel57 contact me?", "The forms on this website continue in WhatsApp, using the official Excel57 number shown at the bottom of every page."],
  ] },
  { title: "Driving", items: [
    ["What do I need to become a driver?", "Applicants generally need to be at least 25, hold an appropriate valid licence, provide valid identification or residence documents, and meet current vehicle and platform requirements. The team will confirm the latest checklist."],
    ["Can I apply if I do not own a car?", "Yes. In your application, select that you need a vehicle partner. Availability is not guaranteed, but it helps the team understand what support you need."],
    ["How quickly can I start driving?", "Timing depends on your documents, vehicle eligibility, identification checks, training and current platform requirements. We will explain your outstanding steps after reviewing your application."],
    ["Does Excel57 guarantee driver income?", "No. Earnings vary with hours worked, completed rides, demand, city, incentives, platform terms and operating expenses."],
  ] },
  { title: "Vehicles and investment", items: [
    ["How can I partner my vehicle?", "Submit the vehicle owner form with the vehicle year, city and document status. The team will discuss eligibility, driver arrangements, operating responsibilities and applicable fees."],
    ["Does a vehicle partnership guarantee profit?", "No. Results can be affected by demand, downtime, repairs, insurance, driver performance, platform changes and other operating costs."],
  ] },
  { title: "Riding", items: [
    ["Can I book a ride through Excel57?", "Request trips through the official Yango rider app. Excel57 supports partner operations and does not replace the app."],
  ] },
];
const graph = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: groups.flatMap((g) => g.items).map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };

export default function Faq() {
  return (
    <>
      <PageSign title="Clear answers before your next step" lead="Driver requirements, vehicle partnerships, rides, and what we do and do not promise."
        side={<div className="big-mark" aria-hidden="true">?</div>} />
      <div className="wrap section faq">
        {groups.map((g) => (
          <section className="faq-group" key={g.title}>
            <h2>{g.title}</h2>
            <div>{g.items.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
          </section>
        ))}
      </div>
      <section className="wrap section-end"><div className="sign call">
        <div><h2>Still have a question?</h2><p>Send it on WhatsApp and we will pass it to the right person.</p></div>
        <Link className="button" href="/contact">Speak with the team</Link>
      </div></section>
      <JsonLd data={graph} /><JsonLd data={pageGraph("/faq", "Frequently asked questions", desc)} />
    </>
  );
}
