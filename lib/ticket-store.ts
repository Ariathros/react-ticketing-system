import { Comment, Ticket, TicketPriority, TicketStatus } from "@/lib/types";

const STORAGE_KEY = "ticketing-system-data";

const sampleTickets: Ticket[] = [
  {
    id: 1,
    title: "Database connection error",
    description:
      "Users occasionally receive an error when the app tries to connect to the database. Investigate the connection pool and retry logic.",
    status: "Open",
    priority: "High",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    createdBy: "Product Team",
    comments: [
      {
        id: 1,
        ticketId: 1,
        author: "Support Bot",
        text: "Initial investigation should start with the database connection string and the network router.",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 23).toISOString(),
      },
    ],
  },
  {
    id: 2,
    title: "Feature request: shared ticket views",
    description:
      "Add a shared team view so multiple users can see the same ticket filters and save common ticket searches.",
    status: "In Progress",
    priority: "Medium",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
    createdBy: "Design Team",
    comments: [],
  },
];

function isClient(): boolean {
  return typeof window !== "undefined";
}

function parseTickets(data: unknown): Ticket[] {
  if (!Array.isArray(data)) {
    return sampleTickets;
  }

  return data.map((item) => ({
    id: typeof item === "object" && item !== null && "id" in item ? Number((item as any).id) : 0,
    title: typeof item === "object" && item !== null && "title" in item ? String((item as any).title) : "",
    description:
      typeof item === "object" && item !== null && "description" in item ? String((item as any).description) : "",
    status:
      typeof item === "object" && item !== null && "status" in item
        ? (String((item as any).status) as TicketStatus)
        : "Open",
    priority:
      typeof item === "object" && item !== null && "priority" in item
        ? (String((item as any).priority) as TicketPriority)
        : "Low",
    createdAt:
      typeof item === "object" && item !== null && "createdAt" in item
        ? String((item as any).createdAt)
        : new Date().toISOString(),
    updatedAt:
      typeof item === "object" && item !== null && "updatedAt" in item
        ? String((item as any).updatedAt)
        : new Date().toISOString(),
    createdBy:
      typeof item === "object" && item !== null && "createdBy" in item
        ? String((item as any).createdBy)
        : "Demo User",
    comments:
      typeof item === "object" && item !== null && "comments" in item && Array.isArray((item as any).comments)
        ? (item as any).comments.map((comment: any) => ({
            id: Number(comment.id || 0),
            ticketId: Number(comment.ticketId || 0),
            author: String(comment.author || "Unknown"),
            text: String(comment.text || ""),
            createdAt: String(comment.createdAt || new Date().toISOString()),
          }))
        : [],
  }));
}

function getStoredTickets(): Ticket[] {
  if (!isClient()) {
    return sampleTickets;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleTickets));
      return sampleTickets;
    }

    return parseTickets(JSON.parse(raw));
  } catch {
    return sampleTickets;
  }
}

export function loadTickets(): Ticket[] {
  return getStoredTickets();
}

export function saveTickets(tickets: Ticket[]): void {
  if (!isClient()) {
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
}

export function getTicketById(id: number): Ticket | undefined {
  return loadTickets().find((ticket) => ticket.id === id);
}

export function createTicket(
  data: Pick<Ticket, "title" | "description" | "priority">
): Ticket {
  const tickets = loadTickets();
  const nextId = tickets.reduce((maxId, ticket) => Math.max(maxId, ticket.id), 0) + 1;
  const now = new Date().toISOString();
  const ticket: Ticket = {
    id: nextId,
    title: data.title.trim(),
    description: data.description.trim(),
    status: "Open",
    priority: data.priority,
    createdAt: now,
    updatedAt: now,
    createdBy: "Demo User",
    comments: [],
  };

  const updated = [ticket, ...tickets];
  saveTickets(updated);
  return ticket;
}

export function updateTicket(id: number, changes: Partial<Pick<Ticket, "status">>): Ticket | undefined {
  const tickets = loadTickets();
  const updated = tickets.map((ticket) => {
    if (ticket.id !== id) {
      return ticket;
    }

    return {
      ...ticket,
      ...changes,
      updatedAt: new Date().toISOString(),
    };
  });

  saveTickets(updated);
  return updated.find((ticket) => ticket.id === id);
}

export function addComment(ticketId: number, text: string): Comment | undefined {
  const tickets = loadTickets();
  const target = tickets.find((ticket) => ticket.id === ticketId);
  if (!target) {
    return undefined;
  }

  const nextCommentId = target.comments.reduce((maxId, comment) => Math.max(maxId, comment.id), 0) + 1;
  const comment: Comment = {
    id: nextCommentId,
    ticketId,
    author: "Demo User",
    text: text.trim(),
    createdAt: new Date().toISOString(),
  };

  target.comments = [comment, ...target.comments];
  target.updatedAt = new Date().toISOString();
  saveTickets(tickets);
  return comment;
}

export function getStatuses(): TicketStatus[] {
  return ["Open", "In Progress", "Resolved", "Closed"];
}

export function getPriorities(): TicketPriority[] {
  return ["Low", "Medium", "High", "Urgent"];
}
