"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { TicketCard } from "@/components/TicketCard";
import { FilterBar } from "@/components/FilterBar";
import { loadTickets } from "@/lib/ticket-store";
import { Ticket, TicketPriority, TicketStatus } from "@/lib/types";

export default function TicketList() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [statusFilter, setStatusFilter] = useState<TicketStatus | "">("");
  const [priorityFilter, setPriorityFilter] = useState<TicketPriority | "">("");

  useEffect(() => {
    setTickets(loadTickets());
  }, []);

  const filteredTickets = useMemo(() => {
    return tickets.filter((ticket) => {
      const statusMatches = statusFilter ? ticket.status === statusFilter : true;
      const priorityMatches = priorityFilter ? ticket.priority === priorityFilter : true;
      return statusMatches && priorityMatches;
    });
  }, [tickets, statusFilter, priorityFilter]);

  const summary = useMemo(() => {
    const total = tickets.length;
    const open = tickets.filter((ticket) => ticket.status === "Open").length;
    const inProgress = tickets.filter((ticket) => ticket.status === "In Progress").length;
    const resolved = tickets.filter((ticket) => ticket.status === "Resolved").length;
    return { total, open, inProgress, resolved };
  }, [tickets]);

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">Support desk</p>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Tickets</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
              Browse tickets, filter by status and priority, and open any ticket to continue the conversation.
            </p>
          </div>
          <Link
            href="/tickets/new"
            className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            New Ticket
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-4">
          <div className="rounded-3xl bg-slate-50 p-5">
            <p className="text-sm text-slate-500">Total</p>
            <p className="mt-3 text-3xl font-semibold text-slate-950">{summary.total}</p>
          </div>
          <div className="rounded-3xl bg-sky-50 p-5">
            <p className="text-sm text-sky-600">Open</p>
            <p className="mt-3 text-3xl font-semibold text-slate-950">{summary.open}</p>
          </div>
          <div className="rounded-3xl bg-amber-50 p-5">
            <p className="text-sm text-amber-600">In progress</p>
            <p className="mt-3 text-3xl font-semibold text-slate-950">{summary.inProgress}</p>
          </div>
          <div className="rounded-3xl bg-emerald-50 p-5">
            <p className="text-sm text-emerald-600">Resolved</p>
            <p className="mt-3 text-3xl font-semibold text-slate-950">{summary.resolved}</p>
          </div>
        </div>
      </div>

      <FilterBar
        status={statusFilter}
        priority={priorityFilter}
        onStatusChange={setStatusFilter}
        onPriorityChange={setPriorityFilter}
      />

      <div className="space-y-4">
        {filteredTickets.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-slate-600">
            <p className="text-xl font-semibold text-slate-900">No tickets match this filter.</p>
            <p className="mt-2 text-sm">Try adjusting the status or priority filter.</p>
          </div>
        ) : (
          filteredTickets.map((ticket) => <TicketCard key={ticket.id} ticket={ticket} />)
        )}
      </div>
    </div>
  );
}
