"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CommentThread } from "@/components/CommentThread";
import { PriorityBadge, StatusBadge } from "@/components/Badges";
import { addComment, getTicketById, updateTicket } from "@/lib/ticket-store";
import { Ticket, TicketPriority, TicketStatus } from "@/lib/types";

export default function TicketDetail({ ticketId }: { ticketId: string }) {
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const numericId = Number(ticketId);
    if (Number.isNaN(numericId)) {
      setError("Invalid ticket ID.");
      setLoading(false);
      return;
    }

    const result = getTicketById(numericId);
    if (!result) {
      setError("Ticket not found.");
      setLoading(false);
      return;
    }

    setTicket(result);
    setLoading(false);
  }, [ticketId]);

  const handleStatusChange = (newStatus: TicketStatus) => {
    if (!ticket) {
      return;
    }

    const updated = updateTicket(ticket.id, { status: newStatus });
    if (updated) {
      setTicket(updated);
    }
  };

  const handleAddComment = async (commentText: string) => {
    if (!ticket) {
      return;
    }
    addComment(ticket.id, commentText);
    const refreshed = getTicketById(ticket.id);
    if (refreshed) {
      setTicket(refreshed);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[50vh] rounded-3xl border border-slate-200 bg-white p-10 shadow-sm">
        <p className="text-sm text-slate-600">Loading ticket details…</p>
      </div>
    );
  }

  if (error || !ticket) {
    return (
      <div className="min-h-[50vh] rounded-3xl border border-slate-200 bg-white p-10 shadow-sm">
        <p className="text-sm text-red-600">{error || "Unable to load ticket."}</p>
        <Link href="/tickets" className="mt-4 inline-flex text-slate-950 underline">
          Back to tickets
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-10">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">Ticket details</p>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950">#{ticket.id}: {ticket.title}</h1>
          </div>
          <Link href="/tickets" className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-slate-100">
            Back to tickets
          </Link>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.6fr_0.95fr]">
          <div className="space-y-6">
            <div className="space-y-3 rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <div className="flex flex-wrap items-center gap-3">
                <StatusBadge status={ticket.status} />
                <PriorityBadge priority={ticket.priority} />
              </div>
              <p className="text-sm leading-7 text-slate-700">{ticket.description}</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-slate-200 bg-white p-5">
                <p className="text-sm text-slate-500">Created by</p>
                <p className="mt-2 text-sm font-semibold text-slate-950">{ticket.createdBy}</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-white p-5">
                <p className="text-sm text-slate-500">Last updated</p>
                <p className="mt-2 text-sm font-semibold text-slate-950">{new Date(ticket.updatedAt).toLocaleString()}</p>
              </div>
            </div>

            <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6">
              <label className="block text-sm font-semibold text-slate-900">Update status</label>
              <select
                value={ticket.status}
                onChange={(event) => handleStatusChange(event.target.value as TicketStatus)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
              >
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
                <option value="Closed">Closed</option>
              </select>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl border border-slate-200 bg-white p-6">
              <p className="text-sm font-semibold text-slate-900">Ticket metadata</p>
              <dl className="mt-5 grid gap-4 text-sm text-slate-600">
                <div>
                  <dt className="font-medium text-slate-900">Priority</dt>
                  <dd className="mt-1">{ticket.priority}</dd>
                </div>
                <div>
                  <dt className="font-medium text-slate-900">Status</dt>
                  <dd className="mt-1">{ticket.status}</dd>
                </div>
                <div>
                  <dt className="font-medium text-slate-900">Comments</dt>
                  <dd className="mt-1">{ticket.comments.length}</dd>
                </div>
              </dl>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <p className="text-sm text-slate-500">Use the comment thread below to add updates, troubleshooting notes, or follow-up on this ticket.</p>
            </div>
          </div>
        </div>
      </div>

      <CommentThread comments={ticket.comments} onAddComment={handleAddComment} />
    </div>
  );
}
