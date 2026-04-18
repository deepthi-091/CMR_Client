type SchedulerSummaryProps = {
  step?: number
  [key: string]: string | number | string[] | undefined | null
}

function formatLabel(key: string) {
  return key
    .replace(/_/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/\b\w/g, c => c.toUpperCase())
}

export default function SchedulerSummary({
  step,
  ...summary
}: SchedulerSummaryProps) {
  return (
    <div className="bg-white border rounded p-4 sticky top-6 text-sm">
      <h4 className="font-semibold mb-3">Summary</h4>

      {Object.entries(summary)
        .filter(([, value]) => {
          if (value == null) return false
          if (Array.isArray(value)) return value.length > 0
          return true
        })
        .map(([key, value]) => (
          <div
            key={key}
            className="flex justify-between gap-4 py-1"
          >
            <span className="text-gray-600">
              {formatLabel(key)}
            </span>

            <span className="text-right font-medium truncate max-w-[60%]">
              {Array.isArray(value) ? value.join(", ") : value}
            </span>
          </div>
        ))}
    </div>
  )
}