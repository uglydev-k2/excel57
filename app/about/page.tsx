import Link from "next/link";
import { JsonLd, PageSign, Points } from "@/components/ui";
import { pageGraph, pageMeta } from "@/content/seo";

const desc = "Learn how Excel57 supports drivers, vehicle owners and mobility partners through practical local operations in Ghana.";
export const metadata = pageMeta("/about", "About Excel57 | Ghanaian Yango Mobility Partner", desc);
const Up = () => <svg viewBox="0 0 72 72" aria-hidden="true"><path d="M36 2L66 38H46V70H26V38H6Z" /></svg>;

export default function About() {
  return (
    <>
      <PageSign title="Local people, working in two cities" lead="Excel57 is a Ghanaian mobility and logistics company. We support Yango driver onboarding, vehicle partnerships and the day-to-day work between them."
        side={<ul className="places" aria-label="Where we operate"><li>Accra<Up /></li><li>Kumasi<Up /></li></ul>}>
        <Link className="button outline" href="/#pathways">See the four routes</Link>
      </PageSign>
      <section className="wrap section split">
        <h2>We help people take part in mobility with more confidence</h2>
        <div>
          <p className="lead">Good partnerships start with clear information, practical support and respect for everyone involved, from the driver behind the wheel to the owner trusting us with a vehicle.</p>
          <dl className="points" style={{ gridTemplateColumns: "1fr" }}>
            <div><dt>Our mission</dt><dd>Make mobility partnerships easier to understand and operate.</dd></div>
            <div><dt>Our vision</dt><dd>Build one of Ghana’s most trusted driver and vehicle-support networks.</dd></div>
          </dl>
        </div>
      </section>
      <section className="paper"><div className="wrap section">
        <h2>How we work</h2>
        <Points items={[
          { title: "Be clear", text: "We explain requirements, responsibilities and next steps in language people can act on." },
          { title: "Stay reachable", text: "We make it easy for drivers, owners and partners to speak with a real team." },
          { title: "Use information", text: "We use operational feedback and performance information to guide better conversations." },
          { title: "Keep improving", text: "We adapt as partner needs, cities and platform requirements change." },
        ]} />
      </div></section>
      <section className="wrap section split">
        <h2>300+ drivers in the Excel57 community</h2>
        <div><p className="lead">Our next chapter is about better support, communication and partnership, and not only a bigger number.</p>
          <p style={{ marginTop: "var(--s5)" }}><Link className="button" href="/contact">Contact us</Link></p></div>
      </section>
      <JsonLd data={pageGraph("/about", "About Excel57", desc)} />
    </>
  );
}
