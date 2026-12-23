import type { Metadata } from "next";
import Link from "next/link";
import { PageSign } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found | Excel57", robots: { index: false } };

export default function NotFound() {
  return (
    <div className="not-found">
      <PageSign title="This road is closed" lead="The page you were looking for has moved or never existed. Pick another route.">
        <Link className="button" href="/">Go to the home page</Link><Link className="button outline" href="/contact">Contact us</Link>
      </PageSign>
    </div>
  );
}
