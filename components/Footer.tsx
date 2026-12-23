import Link from "next/link";
import { previewBase, site } from "@/content/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-main">
          <p className="footer-name">Excel57</p>
          <p>A Ghanaian mobility partner for drivers, vehicle owners, investors and riders in Accra and Kumasi.</p>
        </div>
        <nav aria-label="Footer">
          <Link href="/drivers">Become a driver</Link><Link href="/vehicle-owners">Partner your vehicle</Link>
          <Link href="/investors">Investor enquiries</Link><Link href="/riders">Get a ride</Link>
        </nav>
        <nav aria-label="Company">
          <Link href="/about">About Excel57</Link><Link href="/faq">Questions and answers</Link><Link href="/contact">Contact us</Link>
          <a href={site.facebook}>Facebook</a><a href={site.instagram}>Instagram</a>
        </nav>
        <address>
          <a href={site.phoneHref}>{site.phoneDisplay}</a><a href={`mailto:${site.email}`}>{site.email}</a>
          <span>{site.address.map((l) => <span key={l}>{l}<br /></span>)}</span>
        </address>
        <p className="legal">© {new Date().getFullYear()} Excel57 Limited. Yango is a third-party platform. Availability and programme terms may change.{previewBase && <> This is a preview of a new design. The current site is <a href={site.url}>excel57.com</a>.</>}</p>
      </div>
    </footer>
  );
}
