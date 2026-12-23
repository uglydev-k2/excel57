import { Apply } from "@/components/Apply";
import { Caution, JsonLd, PageSign, Points } from "@/components/ui";
import { WeeklyReport } from "@/components/WeeklyReport";
import { pageGraph, pageMeta } from "@/content/seo";

const desc = "Explore buying and placing eligible vehicles into a managed ride-hailing operation with Excel57 in Ghana, including responsibilities, reporting and operating risks.";
export const metadata = pageMeta("/investors", "Managed Ride-Hailing Vehicle Investment in Ghana | Excel57", desc);

export default function Investors() {
  return (
    <>
      <PageSign active="invest" title="Invest in a managed ride-hailing vehicle" lead="Buy one or more eligible vehicles and place them in a managed operation. We define the arrangement, responsibilities, reporting and risks with you before any commitment.">
        <a className="button" href="#apply">Discuss an investment</a><a className="button outline" href="#weekly-report">See a sample weekly report</a>
      </PageSign>
      <section className="wrap section">
        <Caution title="Returns are not guaranteed" items={[
          "Results vary. Excel57 does not promise guaranteed returns.",
          "Operating and maintenance costs should be considered.",
          "Review agreements independently before committing.",
          "Do not transfer funds without verified company documentation.",
        ]} />
      </section>
      <section className="paper"><div className="wrap section">
        <h2>Three ways to take part</h2>
        <p className="measure">Every proposal is reviewed individually and documented before it begins.</p>
        <Points items={[
          { title: "One vehicle", text: "Buy one eligible vehicle and place it into managed ride-hailing operations." },
          { title: "A managed fleet", text: "Get operational support for a small or growing group of eligible vehicles." },
          { title: "Corporate mobility", text: "Talk to us about mobility, driver recruitment or operational needs for your organisation." },
        ]} />
      </div></section>
      <WeeklyReport />
      <section className="wrap section-end split">
        <h2>Four questions to settle before you commit</h2>
        <dl className="points" style={{ marginTop: 0, gridTemplateColumns: "1fr" }}>
          <div><dt>What is being provided?</dt><dd>Define clearly whether it is a vehicle, capital, operating support or a corporate requirement.</dd></div>
          <div><dt>Who owns each responsibility?</dt><dd>Driver management, maintenance, insurance, reporting and payment must be documented.</dd></div>
          <div><dt>What are the risks?</dt><dd>Downtime, repairs, demand, driver performance and platform changes can affect results.</dd></div>
          <div><dt>How can the arrangement end?</dt><dd>Review the term, notice periods, vehicle return and any outstanding obligations.</dd></div>
        </dl>
      </section>
      <Apply type="investor" title="Start the conversation" text="Every opportunity is reviewed individually. Share your goals and our team will contact you." />
      <JsonLd data={pageGraph("/investors", "Managed ride-hailing vehicle investment in Ghana", desc, "Vehicle investors in Ghana")} />
    </>
  );
}
