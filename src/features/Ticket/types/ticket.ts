export interface Ticket {
  id: string;
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  createdAt?: string;
  assignee?: string;
}
export const MAX_DESCRIPTION_LENGTH = 800;


export const TicketType = {
  BUG : "BUG",
  FEATURE : "FEATURE",
  IMPROVEMENT : "IMPROVEMENT",
  TASK : "TASK",
  INCIDENT : "INCIDENT",
  INVESTIGATION : "INVESTIGATION",
  SUPPORT : "SUPPORT",
} as const;
  
export type TicketType = typeof TicketType[keyof typeof TicketType];




export const TicketStatus = {
  UNASSIGNED : "UNASSIGNED",
  TODO : "TODO",
  IN_PROGRESS : "IN PROGRESS",
  BLOCKED : "BLOCKED",
  IN_REVIEW : "IN REVIEW",
  DONE : "DONE"
} as const;

export type TicketStatus = typeof TicketStatus[keyof typeof TicketStatus];

export const TicketPriority = {
  LOW: "LOW",
  MEDIUM: "MEDIUM",
  HIGH: "HIGH",
  URGENT: "URGENT"
} as const;

export type TicketPriority =
  typeof TicketPriority[keyof typeof TicketPriority];


