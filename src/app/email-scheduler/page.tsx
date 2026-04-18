import Link from "next/link";

export default function EmailSchedulerPage() {
  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex justify-between mb-6">
        <h1 className="text-xl font-semibold">Email Scheduler</h1>

        <Link
          href="/email-scheduler/new"
          className="px-4 py-2 bg-indigo-600 text-white rounded text-sm"
        >
          + New Schedule
        </Link>
      </div>

      <div className="bg-white border rounded p-6 text-gray-500 text-sm">
        No schedules created yet.
      </div>
    </div>
  );
}