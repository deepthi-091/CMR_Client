export default function StepTiming() {
  return (
    <div className="bg-white border rounded p-6">
      <h3 className="text-sm font-semibold mb-4">Send Timing</h3>

      <select className="border p-2 w-full mb-4">
        <option>One-off</option>
        <option>Weekly</option>
      </select>

      <button className="bg-green-600 text-white px-4 py-2 rounded">
        Activate Schedule
      </button>
    </div>
  );
}