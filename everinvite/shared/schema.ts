import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, decimal, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const customQuestionSchema = z.object({
  question: z.string().min(1, "Question is required"),
  type: z.enum(["radio", "checkbox", "short-answer", "paragraph", "dropdown", "date", "time"]),
  options: z.array(z.string().min(1, "Option cannot be empty")).min(2, "At least two options are required").optional(),
}).refine(
  (data) => {
    // Options required only for radio, checkbox, and dropdown
    if (['radio', 'checkbox', 'dropdown'].includes(data.type)) {
      return data.options && data.options.length >= 2;
    }
    return true;
  },
  {
    message: "At least two options are required for this question type",
    path: ["options"],
  }
);

export const events = pgTable("events", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  summary: text("summary").notNull(),
  imageUrl: text("image_url"),
  eventDate: timestamp("event_date").notNull(),
  startTime: text("start_time").notNull(),
  endTime: text("end_time").notNull(),
  location: text("location").notNull(),
  // Ticket fields
  ticketType: text("ticket_type").default('free'), // 'paid' | 'free' | 'donation'
  ticketName: text("ticket_name"),
  ticketPrice: decimal("ticket_price", { precision: 10, scale: 2 }),
  ticketAvailable: integer("ticket_available"),
  absorbFees: integer("absorb_fees").default(0), // 0 or 1 (boolean as integer)
  salesStartDate: text("sales_start_date"),
  salesStartTime: text("sales_start_time"),
  salesEndDate: text("sales_end_date"),
  salesEndTime: text("sales_end_time"),
  showSalesDates: integer("show_sales_dates").default(0), // 0 or 1 (boolean as integer)
  ticketDescription: text("ticket_description"),
  // Organizer fields
  organizerName: text("organizer_name").notNull(),
  organizerEmail: text("organizer_email").notNull(),
  customQuestions: jsonb("custom_questions"),
  createdAt: timestamp("created_at").default(sql`now()`),
});

export const registrations = pgTable("registrations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  eventId: varchar("event_id").notNull().references(() => events.id),
  attendeeName: text("attendee_name").notNull(),
  attendeeEmail: text("attendee_email").notNull(),
  attendeePhone: text("attendee_phone").notNull(),
  ticketQuantity: integer("ticket_quantity").notNull(),
  totalAmount: decimal("total_amount", { precision: 10, scale: 2 }).notNull(),
  createdAt: timestamp("created_at").default(sql`now()`),
});

export const insertEventSchema = createInsertSchema(events).omit({
  id: true,
  createdAt: true,
}).extend({
  eventDate: z.string(),
  ticketType: z.enum(['free']).optional(),
  ticketName: z.string().max(50).optional(),
  ticketPrice: z.string().optional(),
  ticketAvailable: z.number().min(1).optional(),
  absorbFees: z.number().min(0).max(1).optional(), // 0 or 1
  salesStartDate: z.string().optional(),
  salesStartTime: z.string().optional(),
  salesEndDate: z.string().optional(),
  salesEndTime: z.string().optional(),
  showSalesDates: z.number().min(0).max(1).optional(), // 0 or 1
  ticketDescription: z.string().max(2500).optional(),
  customQuestions: z.array(customQuestionSchema).optional(),
});

export const insertRegistrationSchema = createInsertSchema(registrations).omit({
  id: true,
  createdAt: true,
}).extend({
  ticketQuantity: z.number().min(1),
  totalAmount: z.string(),
});

export type CustomQuestion = z.infer<typeof customQuestionSchema>;
export type InsertEvent = z.infer<typeof insertEventSchema>;
export type Event = typeof events.$inferSelect;
export type InsertRegistration = z.infer<typeof insertRegistrationSchema>;
export type Registration = typeof registrations.$inferSelect;
