import Link from "next/link";
import Source from "@/app/components/Source";

// Home page: what IFRS 18 is, then four key facts.
export default function HomePage() {
  return (
    <>
      <h1>Moving from IAS 1 to IFRS 18</h1>
      <p className="intro">
        IFRS 18 <em>Presentation and Disclosure in Financial Statements</em> is the IFRS
        Accounting Standard on how companies present and disclose information in their financial
        statements, with a focus on the statement of profit or loss.
      </p>
      <p>
        It affects all companies in all industries. It does not change how companies measure
        financial performance, only how they present and disclose it.
      </p>
      <Source from="summary" page="page 2" />

      <h2>Four key facts</h2>
      <ul className="cards">
        <li className="card">
          <p className="card-label">Issued</p>
          <p className="card-value">April 2024</p>
          <p>Issued by the International Accounting Standards Board (IASB).</p>
          <Source from="standard" />
        </li>
        <li className="card">
          <p className="card-label">Effective date</p>
          <p className="card-value">1 January 2027</p>
          <p>
            For annual reporting periods beginning on or after 1 January 2027. Earlier application
            is permitted.
          </p>
          <Source from="standard" />
        </li>
        <li className="card">
          <p className="card-label">What it replaces</p>
          <p className="card-value">IAS 1</p>
          <p>
            It replaces IAS 1 <em>Presentation of Financial Statements</em>. Some IAS 1
            requirements carry on, moved into IFRS 18, IAS 8 or IFRS 7.
          </p>
          <Source from="project" />
          <Source from="summary" page="page 14" />
        </li>
        <li className="card">
          <p className="card-label">How it is applied</p>
          <p className="card-value">Retrospectively</p>
          <p>
            Comparative information for the prior year is restated, in accordance with IAS 8. IFRS
            18 also applies to interim financial statements in the first year.
          </p>
          <Source from="summary" page="page 15" />
        </li>
      </ul>

      <div className="box">
        <p>
          Next: read <Link href="/what-changes">what changes</Link>, find{" "}
          <Link href="/your-dates">your dates</Link>, then track progress on the{" "}
          <Link href="/checklist">checklist</Link>.
        </p>
      </div>
    </>
  );
}
