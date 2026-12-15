import type { MeetingItem, RoadmapItem } from "./meetingTypes";
import {
  PQC_COMPETITION_REPO,
  WG_META,
  type ProjectHub,
  type WgId,
} from "./projectHubs";
import { mergeBlock15Meetings } from "@/lib/block15-hub-meetings";

const BLOCK15 = "/events/20261015-block15";
const BLOCK16 = "/events/20270226-block16";

export interface HubSchedule {
  roadmap: RoadmapItem[];
  meetings: MeetingItem[];
}

function defaultRoadmap(nextMilestone?: string): RoadmapItem[] {
  return [
    { when: "2025–26", what: "Block sessions & drafts", done: true },
    { when: "Oct 2026", what: "Block 15 (Washington, D.C.)", done: true },
    {
      when: "Feb 2027",
      what: nextMilestone ?? "Block 16 (Shibuya, Tokyo)",
      current: true,
    },
  ];
}

function defaultMeetings(hub: ProjectHub): MeetingItem[] {
  const wg = WG_META[hub.wg];
  return [
    {
      type: "block",
      typeLabel: "Block meeting",
      title: "BGIN Block 16",
      when: "26–27 Feb 2027 · Shibuya, Tokyo",
      plan: [
        "Advance this project’s open questions using the latest drafts and prior Block outcomes.",
        "Collect stakeholder feedback and assign owners for next deliverables.",
        "Confirm materials and contributors for the Block 16 program as sessions are set.",
      ],
      href: BLOCK16,
      priority: true,
    },
    {
      type: "wg",
      typeLabel: "WG call",
      title: `${wg.label} Working Group`,
      when: "Announced on Discourse",
      plan: [
        "Review open comments on the latest draft or meeting report.",
        "Prep agenda items and contributors for Block 16.",
        "Coordinate cross-WG handoffs where needed.",
      ],
      href: hub.discourseUrl,
      external: true,
    },
  ];
}

const PRIORITY: Record<string, HubSchedule> = {
  "pqc-migration": {
    roadmap: [
      { when: "Mar 2026", what: "Block 14 deep dive", done: true },
      {
        when: "3 Sep 2026",
        what: "GDC26 PQC migration session",
        done: true,
      },
      {
        when: "Sep 2026",
        what: "Coordination repository open; committee nominations open",
        done: true,
      },
      {
        when: "Oct 2026",
        what: "Block 15 (Washington, D.C.) — committee seated, metrics v1, scheme scope rulings",
        current: true,
      },
      {
        when: "30 Nov 2026",
        what: "BSAQ2026 domestic workshop, University of Tokyo (program, in Japanese)",
        done: true,
      },
      { when: "Nov 2026", what: "Testbed harness, node-host call, COI policy" },
      {
        when: "13 Dec 2026",
        what: "PQC for Blockchains workshop with SSR 2026, Baltimore: overview of discussions, panels toward the specification and a “PQC-ready chain” definition",
        current: true,
      },
      { when: "Feb 2027", what: "Call text (planned by the host)" },
      { when: "2027–28", what: "Evaluation rounds → BGIN Standard → ISO/TC 307" },
    ],
    meetings: [
      {
        type: "block",
        typeLabel: "Block meeting",
        title: "BGIN Block 15",
        when: "15–16 Oct 2026 · Washington, D.C.",
        plan: [
          "Advance this project’s open questions using the latest drafts and prior Block outcomes.",
          "Collect stakeholder feedback and assign owners for next deliverables.",
          "Confirm materials and contributors for the Block 15 program.",
        ],
        href: BLOCK15,
        priority: true,
      },
      {
        type: "other",
        typeLabel: "Workshop",
        title: "BSAQ2026 — Program (in Japanese)",
        when: "30 Nov 2026 · Tokyo, Komaba",
        plan: [
          "Domestic workshop on securing blockchain systems in the quantum-computing era, co-organized by the University of Tokyo IIS and BGIN.",
          "Program is posted. In person only. No pre-registration. The program is in Japanese.",
        ],
        href: "/events/20261130-bsaq2026",
        priority: true,
      },
      {
        type: "other",
        typeLabel: "Workshop",
        title: "PQC for Blockchains workshop, co-located with SSR 2026",
        when: "13 Dec 2026 · Baltimore",
        plan: [
          "Overview of discussions to date; the slides are on this hub.",
          "Reviewed papers, work-in-progress and short talks.",
          "Two panels: expectations from the public and standards; technologies in scope, evaluation criteria and the working definition of a “PQC-ready chain”.",
        ],
        href: "https://ssresearch26.umbc.edu/call-for-papers/pqc-workshop/",
        external: true,
        priority: true,
      },
      {
        type: "wg",
        typeLabel: "WG call",
        title: "IKP Working Group",
        when: "Announced on Discourse",
        plan: [
          "Review open comments on the competition repository drafts (governance, outcomes, metrics, testbed).",
          "Track evaluation-committee nominations and prep the Block 15 PQC sessions.",
          "Coordinate cross-WG handoffs where needed.",
        ],
        href: WG_META.ikp.discourseUrl,
        external: true,
      },
    ],
  },
  "accountable-wallet": {
    roadmap: [
      { when: "2025", what: "Draft & Block sessions", done: true },
      { when: "2025–26", what: "Published package", done: true },
      { when: "Oct 2026", what: "Block 15 follow-on", current: true },
    ],
    meetings: [
      {
        type: "block",
        typeLabel: "Block meeting",
        title: "BGIN Block 15",
        when: "15–16 Oct 2026 · Washington, D.C.",
        plan: [
          "Connect published Accountable Wallet guidance to wallet assurance and ST/PP discussions.",
          "Collect implementation feedback from practitioners.",
          "Identify follow-on drafting needs for Block 15 outcomes.",
        ],
        href: BLOCK15,
        priority: true,
      },
      {
        type: "wg",
        typeLabel: "WG call",
        title: "IKP Working Group",
        when: "Announced on Discourse",
        plan: [
          "Review open comments on the published package.",
          "Align with ST/PP and related wallet workstreams.",
        ],
        href: WG_META.ikp.discourseUrl,
        external: true,
      },
    ],
  },
  "cybersecurity-information-sharing": {
    roadmap: [
      { when: "Aug 2025", what: "Framework PDF published", done: true },
      { when: "Mar 2026", what: "Block 14 sessions", done: true },
      {
        when: "2–3 Sep 2026",
        what: "GDC26 CS track (Security AI Agent session)",
        done: true,
      },
      { when: "Oct 2026", what: "Block 15 · ISO path", current: true },
    ],
    meetings: [
      {
        type: "block",
        typeLabel: "Block meeting",
        title: "BGIN Block 15",
        when: "15–16 Oct 2026 · Washington, D.C.",
        plan: [
          "Review framework adoption and standardization next steps.",
          "Coordinate with Security AI Agent operational workstream (separate hub).",
          "Confirm owners for post-Block drafting.",
        ],
        href: BLOCK15,
        priority: true,
      },
      {
        type: "wg",
        typeLabel: "WG call",
        title: "Cyber Security Working Group",
        when: "Announced on Discourse",
        plan: [
          "Track open comments on the Aug 2025 framework and Block 14 MRs.",
          "Prep Block 15 materials; keep AI Agent track on its own agenda.",
        ],
        href: WG_META.cs.discourseUrl,
        external: true,
      },
    ],
  },
  "security-ai-agent": {
    roadmap: [
      { when: "2025–26", what: "Concept & dependency on framework", done: true },
      {
        when: "2 Sep 2026",
        what: "GDC26 vulnerability handling session",
        done: true,
      },
      { when: "Oct 2026", what: "Block 15", current: true },
    ],
    meetings: [
      {
        type: "block",
        typeLabel: "Block meeting",
        title: "BGIN Block 15",
        when: "15–16 Oct 2026 · Washington, D.C.",
        plan: [
          "Advance agent workflow concepts against the shared framework.",
          "Collect stakeholder feedback for next development milestones.",
        ],
        href: BLOCK15,
        priority: true,
      },
      {
        type: "wg",
        typeLabel: "WG call",
        title: "Cyber Security Working Group",
        when: "Announced on Discourse",
        plan: [
          "Sync with Framework maintainers and Agentic AI category.",
        ],
        href: WG_META.cs.discourseUrl,
        external: true,
      },
    ],
  },
  "st-pp": {
    roadmap: [
      { when: "2025–26", what: "ST/PP drafting", done: true },
      {
        when: "3 Sep 2026",
        what: "GDC26 wallet assurance session",
        done: true,
      },
      { when: "Oct 2026", what: "Block 15", current: true },
    ],
    meetings: [
      {
        type: "block",
        typeLabel: "Block meeting",
        title: "BGIN Block 15",
        when: "15–16 Oct 2026 · Washington, D.C.",
        plan: [
          "Advance ST/PP drafts and assurance notes.",
          "Assign owners for Block 15 follow-ups.",
        ],
        href: BLOCK15,
        priority: true,
      },
      {
        type: "wg",
        typeLabel: "WG call",
        title: "Cyber Security Working Group",
        when: "Announced on Discourse",
        plan: ["Review draft comments and certification adjacency."],
        href: WG_META.cs.discourseUrl,
        external: true,
      },
    ],
  },
};

function closeFinishedBlock15(item: RoadmapItem): RoadmapItem {
  if (!item.current || !/Block 15/.test(item.what)) return item;
  return { ...item, current: false, done: true };
}

function block16Meeting(): MeetingItem {
  return {
    type: "block",
    typeLabel: "Block meeting",
    title: "BGIN Block 16",
    when: "26–27 Feb 2027 · Shibuya, Tokyo",
    plan: [
      "Advance this project’s open questions using the latest drafts and prior Block outcomes.",
      "Collect stakeholder feedback and assign owners for next deliverables.",
      "Confirm materials and contributors for the Block 16 program as sessions are set.",
    ],
    href: BLOCK16,
    priority: true,
  };
}

function withBlock16Roadmap(roadmap: RoadmapItem[]): RoadmapItem[] {
  const closed = roadmap.map(closeFinishedBlock15).map((item) => {
    if (!item.current) return item;
    if (/SSR 2026|13 Dec 2026|PQC for Blockchains workshop/.test(item.what)) {
      return { ...item, current: false, done: true };
    }
    return item;
  });
  const hasBlock16 = closed.some((item) => /Block 16/.test(item.what));
  if (hasBlock16) {
    return closed.map((item) =>
      /Block 16/.test(item.what) ? { ...item, current: true, done: false } : item
    );
  }
  return [
    ...closed,
    {
      when: "Feb 2027",
      what: "Block 16 (Shibuya, Tokyo)",
      current: true,
    },
  ];
}

export function getHubSchedule(hub: ProjectHub): HubSchedule {
  const base = PRIORITY[hub.slug] ?? {
    roadmap: defaultRoadmap(hub.nextMilestone),
    meetings: defaultMeetings(hub),
  };
  const meetings = mergeBlock15Meetings(base.meetings, hub.slug).filter(
    (meeting) => !meeting.href.includes("/events/20261015-block15")
  );
  const withoutOldBlock16 = meetings.filter(
    (meeting) => !meeting.href.includes("/events/20270226-block16")
  );
  return {
    roadmap: withBlock16Roadmap(base.roadmap),
    meetings: [block16Meeting(), ...withoutOldBlock16],
  };
}

/** Sitewide upcoming activities for Home / Events (shared MeetingCard model). */
export function getSiteUpcomingMeetings(): MeetingItem[] {
  return [
    {
      type: "block",
      typeLabel: "Block meeting",
      title: "BGIN Block 16",
      when: "26–27 Feb 2027 · Shibuya, Tokyo",
      plan: [
        "Hybrid Block meeting at Shibuya Parco DG Bldg. (same venue as Block 12 and Block 14).",
        "Program and registration details will be posted on the event page as they are confirmed.",
      ],
      href: "/events/20270226-block16",
      priority: true,
    },
    {
      type: "wg",
      typeLabel: "WG calls",
      title: "Working group calls",
      when: "See calendar & Discourse",
      plan: [
        "IKP, FASE, and Cyber Security hold recurring or as-needed calls.",
        "Check the working groups page calendar and Discourse announcements.",
      ],
      href: "/activities/working-groups",
    },
  ];
}

export function wgIdFromGroupName(groupName: string): WgId | null {
  const n = groupName.toLowerCase();
  if (n.includes("ikp") || n.includes("key management")) return "ikp";
  if (n.includes("cyber")) return "cs";
  if (n.includes("fase") || n.includes("financial")) return "fase";
  if (n.includes("agentic")) return "agentic";
  return null;
}
