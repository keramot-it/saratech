import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(120),
  phone: z
    .string()
    .trim()
    .min(6, "Please enter a valid phone number")
    .max(30)
    .regex(/^[+\d][\d\s\-()]{5,}$/, "Please enter a valid phone number"),
  email: z.email("Please enter a valid email address").max(200),
  company: z.string().trim().min(1, "Please enter your company name").max(200),
  message: z.string().trim().min(10, "Tell us a bit more (10+ characters)").max(5000),
  website: z.string().max(200).optional(), // honeypot — humans never fill this
});

export const quotationSchema = z.object({
  name: z.string().trim().min(2, "Please enter the contact person's name").max(120),
  phone: z
    .string()
    .trim()
    .min(6, "Please enter a valid phone number")
    .max(30)
    .regex(/^[+\d][\d\s\-()]{5,}$/, "Please enter a valid phone number"),
  email: z.email("Please enter a valid email address").max(200),
  company: z.string().trim().min(1, "Please enter your company name").max(200),
  service: z.string().trim().min(1, "Please choose a service type"),
  budget: z.string().trim().max(100).optional().or(z.literal("")),
  timeline: z.string().trim().max(100).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Give us a few details about the project (10+ characters)")
    .max(5000),
  website: z.string().max(200).optional(), // honeypot
});

export type ContactInput = z.infer<typeof contactSchema>;
export type QuotationInput = z.infer<typeof quotationSchema>;
