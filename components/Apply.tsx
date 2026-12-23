import { site } from "@/content/site";
import { LeadForm } from "./LeadForm";

export function Apply({ type, title, text }: { type: "driver" | "owner" | "investor"; title: string; text: string }) {
  return (
    <section className="paper" id="apply">
      <div className="wrap section apply">
        <div>
          <h2>{title}</h2><p>{text}</p>
          <p className="apply-note">The form opens WhatsApp with your details filled in. Nothing is sent until you tap send. Prefer to talk? Call <a href={site.phoneHref}>{site.phoneDisplay}</a>.</p>
        </div>
        <LeadForm type={type} />
      </div>
    </section>
  );
}
