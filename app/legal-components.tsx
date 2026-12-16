import { verifiedDataInventory } from "@/src/config/data-inventory";
import { PageShell, LegalHeader } from "./site-shell";

export function LegalPage({ title, intro, eyebrow, children, showDates = true }: { title: string; showDates?: boolean; intro?: string; eyebrow?: string; children: React.ReactNode }) {
  return <PageShell><article className="legal-wrap"><LegalHeader title={title} intro={intro} showDates={showDates} eyebrow={eyebrow} /><div className="legal-body">{children}</div></article></PageShell>;
}

export function DataTable() {
  return <div className="table-wrap" tabIndex={0} role="region" aria-label="Data handling table">
    <table><thead><tr><th>Data category</th><th>When collected</th><th>Purpose</th><th>Shared with</th><th>Retention</th><th>User control</th></tr></thead>
      <tbody>{verifiedDataInventory.map((row) => <tr key={row.category}><th scope="row">{row.category}</th><td>{row.whenCollected}</td><td>{row.purpose}</td><td>{row.sharedWith}</td><td>{row.retention}</td><td>{row.control}</td></tr>)}</tbody>
    </table>
  </div>;
}
