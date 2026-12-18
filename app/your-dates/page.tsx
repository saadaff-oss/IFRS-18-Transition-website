import type { Metadata } from "next";
import Source from "@/app/components/Source";
import YearEndPicker from "./YearEndPicker";

export const metadata: Metadata = { title: "Your dates | IFRS 18 Transition Guide" };

// "Your dates" page. The month picker itself is in YearEndPicker.tsx.
export default function YourDatesPage() {
  return (
    <>
      <h1>Your dates</h1>
      <p className="intro">
        Pick the month your financial year ends to see your first IFRS 18 year and the
        comparative year you will restate.
      </p>

      <YearEndPicker />

      <div className="box">
        <p>
          <strong>The rules used:</strong> IFRS 18 is effective for annual reporting periods
          beginning on or after 1 January 2027, with earlier application permitted.
        </p>
        <Source from="standard" />
        <p>
          It is applied retrospectively: comparative information for the prior year is restated in
          accordance with IAS 8, and IFRS 18 applies to interim financial statements in the first
          year.
        </p>
        <Source from="summary" page="page 15" />
        <p>
          This page assumes a 12-month financial year ending on the last day of a month, and no
          early application.
        </p>
      </div>
    </>
  );
}
