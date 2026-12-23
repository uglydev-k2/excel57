import Link from "next/link";
import { Fragment } from "react";
import { PhotoSlot } from "@/components/PhotoSlot";
import { RouteBoard } from "@/components/RouteBoard";
import { Points, RoadSteps } from "@/components/ui";
import { pageMeta } from "@/content/seo";
import { site } from "@/content/site";

export const metadata = pageMeta("/", "Excel57 | Yango Partner for Drivers, Riders & Vehicle Owners in Ghana", "Drive, ride and grow with Excel57, a Yango partner supporting drivers, riders, vehicle owners and mobility partners in Accra and Kumasi.");

const quote = "“Driving with Yango gave me a practical way to keep working and support my family. Consistency and hard work made the difference.”";

export default function Home() {
  return (
    <>
      <section className="home-hero" data-drive="hero">
        <div className="wrap">
          <div className="home-title">
            <h1>Pick your route with Excel57</h1>
            <p className="lead">We are a Yango partner in Accra and Kumasi. We help drivers get on the road and manage cars for the people who own them.</p>
          </div>
          <RouteBoard />
          <div className="posts" aria-hidden="true"><i /><i /></div>
        </div>
      </section>
      <section className="facts" data-drive="facts" aria-label="Excel57 at a glance">
        <ul className="wrap"><li>300+ drivers</li><li>Accra &amp; Kumasi</li><li>24/7 driver support</li></ul>
      </section>

      <section className="wrap section split">
        <div>
          <h2>Three steps, and a real person at the end of them</h2>
          <p className="measure">The forms on this site are short. They finish in WhatsApp, where someone from the Excel57 team picks up the conversation.</p>
        </div>
        <RoadSteps vertical steps={[
          { title: "Choose your route", text: "Tell us whether you want to drive, hand over a vehicle, invest or ride." },
          { title: "Share the essentials", text: "Fill in the short form for that route, so we understand what you need." },
          { title: "Talk on WhatsApp", text: "Speak with the team and agree on the right next step." },
        ]} />
      </section>

      <section className="paper">
        <div className="wrap section">
          <h2>What you can expect from us</h2>
          <Points items={[
            { title: "Local onboarding", text: "You deal with a team that knows the driver and vehicle requirements in Ghana." },
            { title: "Help that responds", text: "Drivers get practical support during onboarding and for as long as they drive with us." },
            { title: "Clear updates", text: "Vehicle owners and partners hear plainly how things are going and what happens next." },
          ]} />
        </div>
      </section>

      <figure className="wrap section quote">
        <blockquote data-drive="quote">{quote.split(" ").map((w, i) => <Fragment key={i}>{i > 0 && " "}<span className="word">{w}</span></Fragment>)}</blockquote>
        <figcaption>Emmanuel Asare K., driver partner. <Link href="/drivers">See how driver onboarding works</Link></figcaption>
      </figure>
      <PhotoSlot />

      <section className="wrap section-end">
        <div className="sign call">
          <div><h2>Not sure which route is yours?</h2><p>Tell us what you want to achieve and we will send you to the right person.</p></div>
          <div className="actions"><Link className="button" href="/contact">Talk to Excel57</Link><a className="button outline" href={site.phoneHref}>Call {site.phoneDisplay}</a></div>
        </div>
      </section>
    </>
  );
}
