import Link from "next/link";
import { Ticket } from "@/lib/types";
import { PriorityBadge, StatusBadge } from "@/components/Badges";

export function TicketCard({ ticket }: { ticket: Ticket }) {
  return (
    <Link
      href={`/tickets/${ticket.id}`}
      className="block overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-xl font-semibold text-slate-950">#{ticket.id}: {ticket.title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600 line-clamp-3">{ticket.description}</p>
        </div>
        <div className="flex items-center gap-2">
          <StatusBadge status={ticket.status} />
          <PriorityBadge priority={ticket.priority} />
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-slate-500">
        <span>Created by: {ticket.createdBy}</span>
        <span>•</span>
        <span>{ticket.comments.length} comments</span>
      </div>
    </Link>
  );
}
