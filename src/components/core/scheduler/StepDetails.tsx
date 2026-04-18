"use client";

import InputField from "@/components/share/InputField";
import SelectField from "@/components/share/SelectField";
import { FieldRow } from "@/components/share/FieldRow";
import { Button } from "@/components/share/Button";
import { ScheduleDetailsData } from "@/types/scheduler";

interface StepDetailsProps {
  onNext: (data: ScheduleDetailsData) => void;
}

export default function StepDetails({ onNext }: StepDetailsProps) {
  return (
    <div className="bg-white border rounded p-6">
      <h3 className="text-sm font-semibold mb-4">
        Schedule details
      </h3>

      <FieldRow label="Schedule name">
        <InputField placeholder="SaaS Europe Q3 Outreach" />
      </FieldRow>

      <FieldRow label="Sequence">
        <SelectField options={["1st only", "2nd only", "Full sequence"]} />
      </FieldRow>

      <FieldRow label="Recurrence">
        <SelectField options={["One-off", "Weekly", "Bi-weekly"]} />
      </FieldRow>

      <FieldRow label="Start date">
        <InputField type="date" />
      </FieldRow>

      <Button
        className="mt-4"
        onClick={() =>
          onNext({
            name: "SaaS Europe Q3 Outreach",
            recurrence: "One-off",
            startDate: "2026-04-21",
          })
        }
      >
        Continue
      </Button>
    </div>
  );
}