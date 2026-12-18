"use client";
// Runs in the browser. Ticks are kept in the browser's own storage
// ("localStorage") on this device only. Nothing is sent anywhere.

import { useSyncExternalStore } from "react";
import Source from "@/app/components/Source";

// The eight tasks. Each "id" must not change once people start ticking,
// because saved ticks are remembered by id. "page" is the page of the
// IFRS 18 Project Summary (PDF) the task is based on.
const tasks = [
  {
    id: "categories",
    name: "Classify income and expenses into the five categories",
    detail: "Map each line to operating, investing, financing, income taxes or discontinued operations.",
    page: "pages 5 to 8",
  },
  {
    id: "subtotals",
    name: "Add the two new subtotals",
    detail: "Present operating profit, and profit before financing and income taxes.",
    page: "page 5",
  },
  {
    id: "find-mpms",
    name: "Identify management-defined performance measures",
    detail: "Look through management commentary, press releases and investor presentations for subtotals such as adjusted profit.",
    page: "pages 9 and 10",
  },
  {
    id: "mpm-note",
    name: "Draft the MPM note",
    detail: "Reconcile each MPM to the most directly comparable IFRS subtotal, with the tax and non-controlling interest effect of each item.",
    page: "page 11",
  },
  {
    id: "expenses",
    name: "Decide how operating expenses are presented",
    detail: "By nature, by function or a mix. If by function, gather depreciation, amortisation, employee benefits, impairment losses and inventory write-downs for each line.",
    page: "page 13",
  },
  {
    id: "grouping",
    name: "Review how items are grouped",
    detail: "Apply the aggregation and disaggregation principles, and decide what goes in the primary statements and what in the notes.",
    page: "pages 12 and 13",
  },
  {
    id: "cash-flows",
    name: "Update the statement of cash flows",
    detail: "Start the indirect method from operating profit and reclassify interest and dividends paid and received.",
    page: "page 14",
  },
  {
    id: "restate",
    name: "Restate the comparative year and plan interim reports",
    detail: "Restate prior-year figures under IFRS 18 and apply IFRS 18 in interim financial statements in the first year.",
    page: "page 15",
  },
];

// ---------- Saving ticks in this browser ----------

// The name the ticks are saved under in the browser's storage.
const STORAGE_KEY = "ifrs18-checklist";
const listeners = new Set<() => void>();

// Lets React know when the saved ticks change (in this tab or another tab).
function subscribe(onChange: () => void) {
  listeners.add(onChange);
  window.addEventListener("storage", onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onChange);
  };
}

// The saved ticks as text, for example '["categories","subtotals"]'.
function getSaved() {
  return window.localStorage.getItem(STORAGE_KEY) ?? "[]";
}

// While the page is prepared on the server, nothing is ticked yet.
function getSavedOnServer() {
  return "[]";
}

function save(ticked: string[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ticked));
  listeners.forEach((onChange) => onChange());
}

// Turns the saved text back into a list, ignoring anything unreadable.
function toList(saved: string): string[] {
  try {
    const value: unknown = JSON.parse(saved);
    return Array.isArray(value) ? value.filter((item) => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export default function Checklist() {
  const ticked = toList(useSyncExternalStore(subscribe, getSaved, getSavedOnServer));
  const done = tasks.filter((task) => ticked.includes(task.id)).length;

  function toggle(id: string) {
    save(ticked.includes(id) ? ticked.filter((item) => item !== id) : [...ticked, id]);
  }

  return (
    <>
      <p className="count" aria-live="polite">
        {done} of {tasks.length} tasks done
      </p>
      <div className="bar" aria-hidden="true">
        <div className="bar-fill" style={{ width: `${(done / tasks.length) * 100}%` }} />
      </div>

      <ul className="tasks">
        {tasks.map((task) => {
          const isDone = ticked.includes(task.id);
          return (
            <li key={task.id} className={isDone ? "done" : undefined}>
              <label>
                <input type="checkbox" checked={isDone} onChange={() => toggle(task.id)} />
                <span>
                  <span className="task-name">{task.name}</span>
                  {task.detail}
                  <Source from="summary" page={task.page} />
                </span>
              </label>
            </li>
          );
        })}
      </ul>

      <button type="button" className="button" onClick={() => save([])}>
        Clear all ticks
      </button>
    </>
  );
}
