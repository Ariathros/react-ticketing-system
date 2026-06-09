"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createTicket } from "@/lib/ticket-store";
import { TicketForm } from "@/components/TicketForm";

export default function NewTicketPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (input: { title: string; description: string; priority: string }) => {
    setLoading(true);
    createTicket({
      title: input.title,
      description: input.description,
      priority: input.priority as any,
    });
    setLoading(false);
    router.push("/tickets");
  };

  return (
    <main className="min-h-screen bg-slate-50 py-10">
      <div className="mx-auto w-full max-w-4xl px-6">
        <div className="mb-8 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">New support ticket</p>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Create a ticket</h1>
            <p className="mt-3 text-sm leading-6 text-slate-600">Capture the issue and set priority so your team can triage it immediately.</p>
          </div>
          <Link
            href="/tickets"
            className="inline-flex items-center rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-50"
          >
            Back to tickets
          </Link>
        </div>

        <TicketForm onSubmit={handleSubmit} loading={loading} />
      </div>
    </main>
  );
}
