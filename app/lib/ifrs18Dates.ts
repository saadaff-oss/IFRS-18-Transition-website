// Works out a company's first IFRS 18 year from its financial year-end month.
//
// The rule: IFRS 18 applies to annual periods beginning on or after
// 1 January 2027. So the first IFRS 18 year is the first financial year
// that STARTS on or after 1 January 2027. The comparative year is the
// year just before it; its figures are restated under IFRS 18.
//
// Assumptions: a 12-month year that ends on the last day of a month,
// and no early application of IFRS 18.

export const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

// The year IFRS 18 takes effect (1 January of this year).
const EFFECTIVE_YEAR = 2027;

// Last day of a month, e.g. lastDay(2028, 2) is 29 because 2028 is a leap year.
// Month numbers run 1 (January) to 12 (December).
function lastDay(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

// Describes a 12-month year that starts on the 1st of startMonth in startYear,
// e.g. "1 July 2027" to "30 June 2028".
function financialYear(startYear: number, startMonth: number) {
  const endMonth = startMonth === 1 ? 12 : startMonth - 1;
  const endYear = startMonth === 1 ? startYear : startYear + 1;
  return {
    from: `1 ${months[startMonth - 1]} ${startYear}`,
    to: `${lastDay(endYear, endMonth)} ${months[endMonth - 1]} ${endYear}`,
  };
}

// yearEndMonth: 1 = January ... 12 = December.
export function ifrs18Years(yearEndMonth: number) {
  // The year starts in the month after the year-end month.
  const startMonth = yearEndMonth === 12 ? 1 : yearEndMonth + 1;
  // The first year starting on or after 1 January 2027 always starts
  // during 2027, whatever the month.
  return {
    firstYear: financialYear(EFFECTIVE_YEAR, startMonth),
    comparativeYear: financialYear(EFFECTIVE_YEAR - 1, startMonth),
  };
}
