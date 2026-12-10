/*
 * LIVE STATUS — the only file you need to edit each week.
 * =====================================================================
 * The "Live status" tab of the proposal is drawn from this file.
 *
 * Weekly routine (about 5 minutes):
 *   1. Set `lastUpdated` to today's date.
 *   2. Mark task progress in `tasks` (task IDs come from assets/js/plan.js,
 *      e.g. "2.3" = Week 2, task 3).
 *   3. Copy the update template at the bottom of this file to the TOP of
 *      `updates` and fill it in.
 *   4. Commit & push. GitHub Pages refreshes within a minute or two.
 *
 * Dates are always written as "YYYY-MM-DD".
 * Trailing commas and // comments are fine — this is JavaScript.
 */
window.PROJECT_STATUS = {

  // "awaiting-signature" | "in-progress" | "on-hold" | "completed"
  state: "awaiting-signature",

  // The day work starts (Week 1, day 1). Week dates and milestone
  // target dates are calculated from this. Leave "" until signed.
  kickoffDate: "",

  // Shown at the top of the status tab.
  lastUpdated: "2026-12-10",

  // Optional: force the current week (1–12). Leave null to calculate it
  // from kickoffDate and today's date.
  currentWeek: null,

  // One line that sums up where things stand.
  headline: "Proposal shared. Work starts within 48 hours of sign-off.",

  // Task progress. Any task not listed counts as "upcoming".
  // Values: "done" | "in-progress" | "blocked"
  tasks: {
    // "1.1": "done",
    // "1.2": "in-progress",
    // "2.2": "blocked",
  },

  // Optional: milestone status. If a milestone is not listed, it is worked
  // out from its week's tasks (all done = done, some started = in progress).
  // Values: "done" | "in-progress" | "blocked"
  milestones: {
    // "M1": "done",
  },

  // Weekly updates — NEWEST FIRST. The first entry is shown as "Latest update".
  updates: [
    {
      date: "2026-12-10",
      week: 0,
      title: "Proposal shared with Nexus Foods",
      summary:
        "The 3-month growth plan for Tea Amó and Nexus Foods is ready for review. " +
        "Once it is signed, this page switches to live tracking and is updated every week.",
      done: [
        "Reviewed the Tea Amó product catalogue, packaging and pack sizes",
        "Prepared the channel strategy, ordering & delivery flow and 12-week plan"
      ],
      next: [
        "Walk-through call to answer questions",
        "Sign-off, first payment and kickoff call"
      ],
      needFromYou: [
        "Review the proposal and share any changes",
        "Confirm the coffee brands and range Nexus Foods distributes"
      ]
    }
  ],

  // Links appear as buttons once a URL is filled in.
  links: [
    { label: "Staging website", url: "", note: "From Week 5" },
    { label: "Live website", url: "", note: "From launch, Week 9" },
    { label: "Design files", url: "", note: "From Week 3" },
    { label: "Monthly reports", url: "", note: "End of each month" }
  ],

  // Launch numbers. Fill in after go-live (Week 9). Leave value "" to show a dash.
  metrics: {
    asOf: "",
    items: [
      { label: "Website visits", value: "" },
      { label: "Orders", value: "" },
      { label: "Conversion rate", value: "" },
      { label: "Average order value", value: "" },
      { label: "Return on ad spend", value: "" },
      { label: "Trade enquiries", value: "" }
    ]
  }
};

/*
 * ---------------------------------------------------------------------
 * UPDATE TEMPLATE — copy into the top of `updates` above:
 *
 *   {
 *     date: "2027-01-08",
 *     week: 3,
 *     title: "Designs shared for approval",
 *     summary: "One or two sentences on how the week went.",
 *     done: ["…", "…"],
 *     next: ["…", "…"],
 *     needFromYou: ["…"]        // use [] when nothing is needed
 *   },
 * ---------------------------------------------------------------------
 */
