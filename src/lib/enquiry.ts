import { z } from "zod";

export const INTERESTS = ["Home buyer", "Commercial space", "Landowner", "Channel partner"] as const;

/** Shared by the form and the server: what counts as a valid enquiry. */
export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9][0-9\s-]{8,16}$/, "Please enter a valid phone number"),
  email: z.union([z.literal(""), z.string().trim().email("Please enter a valid email").max(200)]),
  interest: z.string().trim().min(1).max(60),
  project: z.string().trim().max(120),
  message: z.string().trim().max(2000),
  sourcePage: z.string().trim().max(300),
  // Hidden field a person leaves empty.
  company: z.string().max(200),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
