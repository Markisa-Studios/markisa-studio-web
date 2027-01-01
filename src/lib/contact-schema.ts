import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  company: z.string().optional(),
  projectType: z.string().min(1, "Please select a project type"),
  budget: z.string().optional(),
  description: z.string().min(10, "Description must be at least 10 characters"),
  timeline: z.string().optional(),
});

export type ContactFormData = z.infer<typeof contactSchema>;
