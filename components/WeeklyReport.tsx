const Rows = ({ rows }: { rows: [string, string, boolean?][] }) => (
  <dl>{rows.map(([k, v, wide]) => <div key={k} className={wide ? "wide" : undefined}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
);

export function WeeklyReport() {
  return (
    <section className="wrap section report-section" id="weekly-report">
      <div>
        <h2>The weekly report, on one page</h2>
        <p style={{ marginTop: "var(--s4)" }}>Each week you see what the vehicle did, what it needed, what was paid and what happens next.</p>
        <ul className="plain-list">
          <li>One report number and one reporting period</li>
          <li>A green, amber or red status, explained in plain words</li>
          <li>Operating figures with their units and how they were checked</li>
          <li>A named next action, with an owner and a deadline</li>
        </ul>
      </div>
      <article className="report" aria-label="Sample weekly investor report">
        <header><h3>Weekly investor report</h3><p className="stamp">Illustrative sample</p></header>
        <p className="status"><b>Green</b><span>Vehicle remained active. One scheduled service was completed in the period.</span></p>
        <h4>Report details</h4>
        <Rows rows={[["Report ID", "WIR-2026-31-E57-014"], ["Investor", "Private vehicle partner"], ["Vehicle", "GR ••••-26 / E57-014"], ["Period", "27 Jul–2 Aug 2026"], ["Issued", "3 Aug 2026, 09:15 GMT", true]]} />
        <h4>Activity</h4>
        <Rows rows={[["Active days", "6 of 7"], ["Downtime", "6 hours"], ["Completed rides", "128"], ["Cancellation rate", "4.2%"], ["Mileage (GPS-verified)", "1,486 km"], ["Working hours", "53h 20m"], ["Driver rating", "4.86 of 5", true]]} />
        <h4>Vehicle care</h4>
        <Rows rows={[["Maintenance", "Oil service done 30 July. No repair balance.", true], ["Incidents or restrictions", "None reported", true], ["Roadworthy due", "18 Sep 2026"], ["Insurance due", "4 Nov 2026"]]} />
        <h4>Investor payment</h4>
        <Rows rows={[["Contractual amount", "GHS [redacted]"], ["Amount paid", "GHS [redacted]"], ["Status", "Paid"], ["Payment date", "3 Aug 2026"], ["Method and reference", "Bank transfer, [redacted]", true]]} />
        <h4>Next action</h4>
        <Rows rows={[["Fleet manager", "Confirm tyre inspection by 7 Aug 2026", true]]} />
        <footer>Example layout only. Figures are illustrative and do not represent an actual investor, driver, vehicle or guaranteed return.</footer>
      </article>
    </section>
  );
}
