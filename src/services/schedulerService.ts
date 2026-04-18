// ✅ TEMP – until backend template API exists
export async function getTemplates() {
  return Promise.resolve([
    {
      id: "t1",
      name: "SaaS cold intro — Europe",
      subject: "Quick question for {{company_name}}",
      industries: ["SaaS"],
      regions: ["Europe"],
      sequencePosition: "first",
    },
    {
      id: "t2",
      name: "SaaS follow‑up — Europe",
      subject: "Just circling back, {{first_name}}",
      industries: ["SaaS"],
      regions: ["Europe"],
      sequencePosition: "second",
    },
    {
      id: "t3",
      name: "Fintech intro — Europe",
      subject: "I came across {{company_name}}…",
      industries: ["Fintech"],
      regions: ["Europe"],
      sequencePosition: "first",
    },
  ]);
}

// ✅ TEMP – no backend call yet
export async function assignTemplates(
  scheduleId: string,
  templates: { templateId: string; sequencePosition: string }[]
) {
  console.log("Assign templates (mock):", scheduleId, templates);
}
// ✅ TEMP – until backend timing API exists
export async function saveTiming(
  scheduleId: string,
  payload: {
    recurrence: string;
    startDate: string;
    endDate?: string;
    countryTimings: {
      country: string;
      timezone: string;
      sendTime: string;
      weekdaysOnly: boolean;
      contactsCount: number;
    }[];
  }
) {
  console.log("Save timing (mock):", scheduleId, payload);
}
