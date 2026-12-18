import type { Metadata } from "next";
import Checklist from "./Checklist";

export const metadata: Metadata = { title: "Checklist | IFRS 18 Transition Guide" };

// Checklist page. The tick boxes are in Checklist.tsx.
export default function ChecklistPage() {
  return (
    <>
      <h1>Transition checklist</h1>
      <p className="intro">
        Eight tasks to prepare for IFRS 18. Tick each one when it is done.
      </p>
      <p>
        Your ticks are saved only in this browser on this device. They are not sent anywhere,
        and clearing your browser data removes them.
      </p>
      <Checklist />
    </>
  );
}
