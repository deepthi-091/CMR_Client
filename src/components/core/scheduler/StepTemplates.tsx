import { useEffect, useState } from "react";
import { getTemplates } from "@/services/templateService";

export default function StepTemplates({ onNext, onBack }: any) {
  const [templates, setTemplates] = useState<any[]>([]);

  useEffect(() => {
    getTemplates().then(setTemplates);
  }, []);

  return (
    <div className="bg-white border rounded p-6">
      <h3 className="text-sm font-semibold mb-4">Choose template</h3>

      {templates.map((t) => (
        <div key={t.id} className="border p-4 rounded mb-2">
          <div className="font-medium">{t.name}</div>
          <div className="text-sm text-gray-600">{t.subject}</div>
        </div>
      ))}

      <div className="flex justify-between mt-4">
        <button onClick={onBack}>Back</button>
        <button
          onClick={() => onNext(templates.map((t) => t.name))}
          className="bg-indigo-600 text-white px-4 py-2 rounded"
        >
          Continue
        </button>
      </div>
    </div>
  );
}