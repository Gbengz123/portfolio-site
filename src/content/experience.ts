export type Experience = {
  org: string;
  unit: string;
  kind: string;
  place: string;
  period: string;
  points: string[];
  bridge: string;
};

export const experience: Experience[] = [
  {
    org: "Verse Telecommunications",
    unit: "Network Operations Center",
    kind: "Internship",
    place: "Lagos, Nigeria",
    period: "Period: to confirm",
    points: [
      "Monitored GPON network infrastructure from the NOC.",
      "Worked with Huawei iManager U2000 for element and network management.",
      "Checked ONU status and network conditions against expected state.",
      "Read optical signal levels to judge link health.",
      "Followed faults through to resolution with the operations team.",
    ],
    bridge:
      "Reading a dashboard for a living is why the ones I build now are quiet. An operator needs the fault, not the chart.",
  },
  {
    org: "Nigerian Communications Satellite Limited",
    unit: "Innovation Department, NOC, software development",
    kind: "NigComSat internship",
    place: "Abuja, Nigeria",
    period: "Period: to confirm",
    points: [
      "Contributed to a Staff Management System during the internship.",
      "Exposure to the Innovation Department and its software work.",
      "Observed Network Operations Center practice and telecommunications operations.",
      "Worked alongside both software and operations teams.",
    ],
    bridge:
      "The repository and deployment are no longer available to me, so this is presented as experience rather than as a shipped product.",
  },
];