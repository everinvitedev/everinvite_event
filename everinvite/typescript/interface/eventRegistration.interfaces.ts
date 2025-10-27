import { BaseApiResponse } from "./common.interface";

export interface EventRegistrationData {
  title: string;
  summary: string;
  imageUrl?: string;
  eventDate: string;
  startTime: string;
  endTime: string;
  location: string;
  ticketType: 'free' | 'paid' | 'donation';
  ticketName?: string;
  ticketPrice?: string;
  ticketAvailable?: number;
  absorbFees?: number;
  salesStartDate?: string;
  salesStartTime?: string;
  salesEndDate?: string;
  salesEndTime?: string;
  showSalesDates?: number;
  ticketDescription?: string;
  organizerName: string;
  organizerEmail: string;
  customQuestions?: CustomQuestion[];
}

export interface CustomQuestion {
  question: string;
  type: 'short-answer' | 'paragraph' | 'radio' | 'checkbox' | 'dropdown' | 'date' | 'time';
  options?: string[];
}

export interface EventRegistrationResponse extends BaseApiResponse {
  data: {
    _id: string;
    title: string;
    summary: string;
    imageUrl?: string;
    eventDate: string;
    startTime: string;
    endTime: string;
    location: string;
    ticketType: string;
    ticketName?: string;
    ticketPrice?: string;
    ticketAvailable?: number;
    absorbFees?: number;
    salesStartDate?: string;
    salesStartTime?: string;
    salesEndDate?: string;
    salesEndTime?: string;
    showSalesDates?: number;
    ticketDescription?: string;
    organizerName: string;
    organizerEmail: string;
    customQuestions?: CustomQuestion[];
    createdAt: string;
    updatedAt: string;
  };
}