import type { Metadata } from "next";
import Source from "@/app/components/Source";

export const metadata: Metadata = { title: "What changes | IFRS 18 Transition Guide" };

// The five main changes. Each has a title, two or three plain sentences,
// and the page of the IFRS 18 Project Summary (PDF) it comes from.
const changes = [
  {
    title: "Income and expenses go into five categories",
    sentences: [
      "Every income and expense in the statement of profit or loss is classified as operating, investing, financing, income taxes or discontinued operations.",
      "Operating is the default: it holds everything not classified in the other four. Companies such as banks and insurers classify some items in operating that other companies would put in investing or financing.",
    ],
    page: "pages 5 to 8",
  },
  {
    title: "Two new required subtotals",
    sentences: [
      "Companies must present operating profit, and profit before financing and income taxes.",
      "These give the statement of profit or loss a consistent structure that is easier to compare. They do not change how profit is measured.",
    ],
    page: "pages 4 and 5",
  },
  {
    title: "Management-defined performance measures (MPMs) must be disclosed",
    sentences: [
      "MPMs are subtotals of income and expenses, such as adjusted profit, that a company uses in public communications outside the financial statements to show management's view of its performance.",
      "They are disclosed in a single note, with a reconciliation to the most directly comparable IFRS subtotal, showing the income tax and non-controlling interest effect of each reconciling item.",
    ],
    page: "pages 9 to 11",
  },
  {
    title: "New principles for grouping information",
    sentences: [
      "IFRS 18 sets principles for aggregating and disaggregating items, and for deciding what goes in the primary statements and what goes in the notes.",
      "Operating expenses are presented by nature, by function, or a mix. A company presenting by function discloses depreciation, amortisation, employee benefits, impairment losses and inventory write-downs in the notes.",
    ],
    page: "pages 4, 12 and 13",
  },
  {
    title: "Limited changes to the statement of cash flows",
    sentences: [
      "Under the indirect method, cash flows from operating activities start from operating profit.",
      "For most companies, interest and dividends paid are generally classified as financing, and interest and dividends received as investing, removing the previous choices.",
    ],
    page: "page 14",
  },
];

export default function WhatChangesPage() {
  return (
    <>
      <h1>What changes</h1>
      <p className="intro">The five main changes when you move from IAS 1 to IFRS 18.</p>

      <ol className="changes">
        {changes.map((change) => (
          <li key={change.title}>
            <h2>{change.title}</h2>
            {change.sentences.map((sentence) => (
              <p key={sentence}>{sentence}</p>
            ))}
            <Source from="summary" page={change.page} />
          </li>
        ))}
      </ol>
    </>
  );
}
