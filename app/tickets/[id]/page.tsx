import TicketDetail from "@/components/TicketDetail";

export default function TicketDetailPage({ params }: { params: { id: string } }) {
  return (
    <main className="min-h-screen bg-slate-50">
      <TicketDetail ticketId={params.id} />
    </main>
  );
}
