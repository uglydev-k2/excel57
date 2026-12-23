import { Apply } from "@/components/Apply";
import { JsonLd, PageSign, Points, RoadSteps } from "@/components/ui";
import { WeeklyReport } from "@/components/WeeklyReport";
import { pageGraph, pageMeta } from "@/content/seo";

const desc = "Let Excel57 manage an eligible ride-hailing vehicle with driver matching, local operational support and weekly reporting for owners in Accra and Kumasi.";
export const metadata = pageMeta("/vehicle-owners", "Ride-Hailing Vehicle Management in Ghana | Excel57", desc);

export default function VehicleOwners() {
  return (
    <>
      <PageSign active="manage" title="Let Excel57 manage your vehicle" lead="Place your eligible vehicle into managed ride-hailing operations. We match the driver, support the work and report back to you.">
        <a className="button" href="#apply">Let Excel57 manage my car</a><a className="button outline" href="#weekly-report">See a sample weekly report</a>
      </PageSign>
      <section className="wrap section">
        <h2>More than finding you a driver</h2>
        <Points items={[
          { title: "Driver matching", text: "We review driver readiness and work to place suitable drivers with eligible vehicles." },
          { title: "Performance updates", text: "You receive clear operational updates, so you know what needs attention." },
          { title: "Local support", text: "You speak with a team based in Ghana when questions or problems come up." },
        ]} />
      </section>
      <WeeklyReport />
      <section className="wrap section">
        <h2>From vehicle review to working car</h2>
        <RoadSteps steps={[
          { title: "Share vehicle details", text: "Tell us the make, model, year, city and current document status." },
          { title: "Review eligibility", text: "We discuss platform suitability, condition, insurance and commercial requirements." },
          { title: "Agree the arrangement", text: "Responsibilities, fees, driver management and reporting are explained in writing." },
          { title: "Start and monitor", text: "Once the car is active, you stay connected to the team for updates and support." },
        ]} />
      </section>
      <section className="wrap section-end split">
        <div><h2>Have these ready</h2><p>Your vehicle review goes faster when you have this information to hand.</p></div>
        <ul className="plain-list">
          <li>Vehicle make, model and year</li><li>Current roadworthy certificate</li><li>Commercial comprehensive insurance status</li>
          <li>Ownership and registration documents</li><li>Preferred operating city</li>
        </ul>
      </section>
      <Apply type="owner" title="Tell us about your vehicle" text="We will review your vehicle and explain the partnership process before any commitment. Vehicle partnerships do not guarantee a profit." />
      <JsonLd data={pageGraph("/vehicle-owners", "Ride-hailing vehicle management in Ghana", desc, "Vehicle owners in Ghana")} />
    </>
  );
}
