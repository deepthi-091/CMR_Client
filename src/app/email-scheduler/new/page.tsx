"use client";

import { useState } from "react";
import StepDetails from "@/components/core/scheduler/StepDetails";
import StepCompanies from "@/components/core/scheduler/StepCompanies";
import StepTemplates from "@/components/core/scheduler/StepTemplates";
import StepTiming from "@/components/core/scheduler/StepTiming";
import SchedulerSummary from "@/components/core/scheduler/SchedulerSummary";
import { ScheduleDetailsData } from "@/types/scheduler";
export default function NewEmailScheduler() {
  const [step, setStep] = useState(1);

  const [summary, setSummary] = useState({
    name: "",
    companies: 0,
    contacts: 0,
    templates: [] as string[],
    startDate: "",
    recurrence: "",
  });

  return (
    <div className="max-w-7xl mx-auto p-6 grid grid-cols-[1fr_320px] gap-6">
      {/* LEFT */}
      <div>
        {step === 1 && (
          <StepDetails
            onNext={(data) => {
              setSummary({ ...summary, ...data });
              setStep(2);
            }}
          />
        )}
        {step === 2 && (
          <StepCompanies
            onBack={() => setStep(1)}
            onNext={(data:ScheduleDetailsData) => {
              setSummary({ ...summary, ...data });
              setStep(3);
            }}
          />
        )}
        {step === 3 && (
          <StepTemplates
            onBack={() => setStep(2)}
            onNext={(templates: string[]    ) => {
              setSummary({ ...summary, templates });
              setStep(4);
            }}
          />
        )}
        {step === 4 && <StepTiming />}
      </div>

      {/* RIGHT */}
      <SchedulerSummary {...summary} step={step} />
    </div>
  );
}