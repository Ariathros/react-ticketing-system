import { TicketPriority, TicketStatus } from "@/lib/types";

export function FilterBar({
  status,
  priority,
  onStatusChange,
  onPriorityChange,
}: {
  status: TicketStatus | "";
  priority: TicketPriority | "";
  onStatusChange: (value: TicketStatus | "") => void;
  onPriorityChange: (value: TicketPriority | "") => void;
}) {
  const statuses: Array<TicketStatus | ""> = ["", "Open", "In Progress", "Resolved", "Closed"];
  const priorities: Array<TicketPriority | ""> = ["", "Low", "Medium", "High", "Urgent"];

  return (
    <div className="grid gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-2">
      <label className="space-y-2 text-sm font-semibold text-slate-900">
        Status
        <select
          value={status}
          onChange={(event) => onStatusChange(event.target.value as TicketStatus | "")}
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
        >
          {statuses.map((option) => (
            <option key={option || "all-status"} value={option}>{option || "All Statuses"}</option>
          ))}
        </select>
      </label>

      <label className="space-y-2 text-sm font-semibold text-slate-900">
        Priority
        <select
          value={priority}
          onChange={(event) => onPriorityChange(event.target.value as TicketPriority | "")}
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
        >
          {priorities.map((option) => (
            <option key={option || "all-priority"} value={option}>{option || "All Priorities"}</option>
          ))}
        </select>
      </label>
    </div>
  );
}
