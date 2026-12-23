import { JsonLd, PageSign, RoadSteps } from "@/components/ui";
import { pageGraph, pageMeta } from "@/content/seo";
import { site } from "@/content/site";

const desc = "Connect to the official Yango rider experience for convenient rides in Accra and Kumasi, Ghana.";
export const metadata = pageMeta("/riders", "Get a Yango Ride in Accra or Kumasi | Excel57", desc);

export default function Riders() {
  return (
    <>
      <PageSign active="ride" title="Get a Yango ride in Accra or Kumasi" lead="Rides are requested, tracked and paid for in the official Yango app. Excel57 supports the drivers behind them.">
        <a className="button" href={site.yangoRider}>Get the Yango app</a><a className="button outline" href={site.yangoSupport}>Get help with a ride</a>
      </PageSign>
      <section className="wrap section">
        <h2>Three steps from here to there</h2>
        <RoadSteps steps={[
          { title: "Open Yango", text: "Download or open the official Yango app and create your rider account." },
          { title: "Choose your trip", text: "Enter your pickup point and destination, check the estimated price and pick a ride class." },
          { title: "Meet your driver", text: "Track the car in the app, and check the vehicle and driver details before you get in." },
        ]} />
      </section>
      <section className="paper"><div className="wrap section split">
        <h2>Trouble with a trip? Yango handles it</h2>
        <div><p className="measure">Excel57 supports partner drivers. Problems with a specific trip go through Yango’s own support channel.</p>
          <p style={{ marginTop: "var(--s4)" }}><a href={site.yangoSupport}>Open Yango support</a></p></div>
      </div></section>
      <JsonLd data={pageGraph("/riders", "Get a Yango ride in Accra or Kumasi", desc)} />
    </>
  );
}
