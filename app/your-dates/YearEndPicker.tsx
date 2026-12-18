"use client";
// Runs in the browser so the dates update as soon as a month is picked.
// Nothing is saved or sent anywhere.

import { useState } from "react";
import { ifrs18Years, months } from "@/app/lib/ifrs18Dates";

export default function YearEndPicker() {
  // The month picked: 1 = January ... 12 = December. Starts on June;
  // change the 6 below to start on a different month.
  const [yearEndMonth, setYearEndMonth] = useState(6);
  const { firstYear, comparativeYear } = ifrs18Years(yearEndMonth);

  return (
    <>
      <div className="field">
        <label htmlFor="year-end">Your financial year ends in</label>
        <select
          id="year-end"
          value={yearEndMonth}
          onChange={(event) => setYearEndMonth(Number(event.target.value))}
        >
          {months.map((month, index) => (
            <option key={month} value={index + 1}>
              {month}
            </option>
          ))}
        </select>
      </div>

      {/* aria-live: screen readers read out the new dates when they change */}
      <ul className="cards" aria-live="polite">
        <li className="card">
          <p className="card-label">Your first IFRS 18 year</p>
          <p className="card-value">
            {firstYear.from} to {firstYear.to}
          </p>
          <p>
            Your first annual financial statements under IFRS 18 are for the year ending{" "}
            {firstYear.to}. Interim financial statements in this year also follow IFRS 18.
          </p>
        </li>
        <li className="card">
          <p className="card-label">Comparative year to restate</p>
          <p className="card-value">
            {comparativeYear.from} to {comparativeYear.to}
          </p>
          <p>
            This year is first reported under IAS 1. Its figures are restated under IFRS 18 and
            shown as comparatives.
          </p>
        </li>
      </ul>
    </>
  );
}
