import * as yup from 'yup';
import type { InferType } from 'yup';

export const customQuestionSchema = yup.object({
  question: yup.string().required('Question is required'),
  type: yup.string().oneOf(['radio', 'checkbox', 'short-answer', 'paragraph', 'dropdown', 'date', 'time']).required('Type is required'),
  options: yup.array().of(yup.string().required('Option cannot be empty')).when('type', {
    is: (val: string) => ['radio', 'checkbox', 'dropdown'].includes(val),
    then: (schema) => schema.min(2, 'At least two options are required').required(),
    otherwise: (schema) => schema.optional(),
  }),
});

export const insertEventSchema = yup.object({
  title: yup.string().required('Title is required'),
  summary: yup.string().max(140, 'Summary must be 140 characters or less').required('Summary is required'),
  imageUrl: yup.string().nullable().optional(),
  eventDate: yup.string().required('Event date is required'),
  startTime: yup.string().required('Start time is required'),
  endTime: yup.string().required('End time is required'),
  location: yup.string().required('Location is required'),
  // Ticket fields
  ticketType: yup.string().oneOf(['free']).optional(),
  ticketName: yup.string().max(50, 'Ticket name must be 50 characters or less').optional(),
  ticketPrice: yup.string().optional(),
  ticketAvailable: yup.number().min(1, 'Must be at least 1').optional(),
  absorbFees: yup.number().oneOf([0, 1]).optional(),
  salesStartDate: yup.string().optional(),
  salesStartTime: yup.string().optional(),
  salesEndDate: yup.string().optional(),
  salesEndTime: yup.string().optional(),
  showSalesDates: yup.number().oneOf([0, 1]).optional(),
  ticketDescription: yup.string().max(2500, 'Description must be 2500 characters or less').optional(),
  // Organizer fields
  organizerName: yup.string().required('Organizer name is required'),
  organizerEmail: yup.string().email('Invalid email').required('Organizer email is required'),
  customQuestions: yup.array().of(customQuestionSchema).optional(),
});

export const insertRegistrationSchema = yup.object({
  eventId: yup.string().required('Event ID is required'),
  attendeeName: yup.string().required('Name is required'),
  attendeeEmail: yup.string().email('Invalid email').required('Email is required'),
  attendeePhone: yup.string().required('Phone is required'),
  ticketQuantity: yup.number().min(1, 'Must be at least 1').required('Quantity is required'),
  totalAmount: yup.string().required('Total amount is required'),
});

export type CustomQuestion = InferType<typeof customQuestionSchema>;
export type InsertEvent = InferType<typeof insertEventSchema>;
export type InsertRegistration = InferType<typeof insertRegistrationSchema>;

export type Event = {
  id: string;
  title: string;
  summary: string;
  imageUrl: string | null;
  eventDate: Date;
  startTime?: string;
  endTime?: string;
  location: string;
  // Ticket fields
  ticketType?: string | null;
  ticketName?: string | null;
  ticketPrice: string | null;
  ticketAvailable: number | null;
  absorbFees?: number | null;
  salesStartDate?: string | null;
  salesStartTime?: string | null;
  salesEndDate?: string | null;
  salesEndTime?: string | null;
  showSalesDates?: number | null;
  ticketDescription?: string | null;
  // Organizer fields
  organizerName: string;
  organizerEmail: string;
  customQuestions?: CustomQuestion[] | null;
  createdAt: Date | null;
};

export type Registration = {
  id: string;
  eventId: string;
  attendeeName: string;
  attendeeEmail: string;
  attendeePhone: string;
  ticketQuantity: number;
  totalAmount: string;
  createdAt: Date | null;
};
