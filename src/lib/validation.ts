import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(100).regex(/^[^\r\n]+$/, "Enter your name on one line."),
  email: z.string().trim().max(200).email("Enter a valid email address."),
  intent: z.enum(["job", "project", "other"], { error: "Choose what you are contacting me about." }),
  company: z.string().trim().max(120).optional().default(""),
  role: z.string().trim().max(120).optional().default(""),
  service: z.string().trim().max(80).optional().default(""),
  budget: z.string().trim().max(80).optional().default(""),
  message: z.string().trim().min(20, "Tell me a little more (20 characters or longer).").max(2000),
  website: z.string().max(200).optional().default(""), // honeypot
}, { error: "Check the form and try again." });
