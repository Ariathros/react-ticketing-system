import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-14 lg:px-8">
        <section className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-sm sm:p-14">
          <div className="grid gap-10 lg:grid-cols-[1.3fr_0.8fr] lg:items-center">
            <div className="space-y-6">
              <p className="inline-flex rounded-full bg-sky-100 px-4 py-2 text-sm font-semibold text-sky-700">Ticketing System</p>
              <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                Build clarity around every support ticket in one place.
              </h1>
              <p className="max-w-2xl text-base leading-7 text-slate-600">
                Create tickets, track priority, update status, and keep the team aligned with comments and metadata.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/tickets"
                  className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  View Tickets
                </Link>
                <Link
                  href="/tickets/new"
                  className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-50"
                >
                  Create Ticket
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-50 p-6">
                <p className="text-sm font-semibold text-slate-500">Ticket pipeline</p>
                <p className="mt-3 text-3xl font-semibold text-slate-950">24</p>
              </div>
              <div className="rounded-3xl bg-amber-50 p-6">
                <p className="text-sm font-semibold text-amber-700">In progress</p>
                <p className="mt-3 text-3xl font-semibold text-slate-950">7</p>
              </div>
              <div className="rounded-3xl bg-emerald-50 p-6">
                <p className="text-sm font-semibold text-emerald-700">Resolved</p>
                <p className="mt-3 text-3xl font-semibold text-slate-950">12</p>
              </div>
              <div className="rounded-3xl bg-red-50 p-6">
                <p className="text-sm font-semibold text-red-700">Urgent</p>
                <p className="mt-3 text-3xl font-semibold text-slate-950">3</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
