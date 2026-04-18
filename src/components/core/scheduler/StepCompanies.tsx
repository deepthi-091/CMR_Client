import { useEffect, useState } from "react";
import { getLeads } from "@/services/contactService";

export default function StepCompanies({ onNext, onBack }: any) {
  const [leads, setLeads] = useState<any[]>([]);

  useEffect(() => {
    getLeads().then(setLeads);
  }, []);

  return (
    <div className="bg-white border rounded p-6">
      <h3 className="text-sm font-semibold mb-4">Select companies</h3>

      <ul className="text-sm mb-4">
        {leads.map((c) => (
          <li key={c.id}>✅ {c.companyName}</li>
        ))}
      </ul>

      <div className="flex justify-between">
        <button onClick={onBack}>Back</button>
        <button
          onClick={() =>
            onNext({ companies: leads.length, contacts: leads.length * 2 })
          }
          className="bg-indigo-600 text-white px-4 py-2 rounded"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
