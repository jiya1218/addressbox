import { z } from "zod";

const optionalNumber = z.coerce.number().finite().optional();

export const propertyInputSchema = z.object({
  title: z.string().trim().min(4).max(140),
  description: z.string().trim().min(30).max(6000),
  purpose: z.enum(["BUY", "RENT"]),
  type: z.enum(["RESIDENTIAL", "COMMERCIAL", "PLOT"]),
  category: z.string().trim().min(2).max(80),
  price: z.coerce.number().positive(),
  negotiable: z.boolean().default(false),
  area: z.coerce.number().positive(),
  bedrooms: z.coerce.number().int().min(0).max(20).optional(),
  bathrooms: z.coerce.number().int().min(0).max(20).optional(),
  parking: z.coerce.number().int().min(0).max(20).default(0),
  furnished: z.enum(["FURNISHED", "SEMI_FURNISHED", "UNFURNISHED"]).default("UNFURNISHED"),
  status: z.enum(["READY_TO_MOVE", "UNDER_CONSTRUCTION"]).default("READY_TO_MOVE"),
  reraId: z.string().trim().max(120).optional().nullable(),
  address: z.string().trim().min(8).max(300),
  city: z.enum(["Ahmedabad", "Gandhinagar"]),
  locality: z.string().trim().min(2).max(100),
  imageUrls: z.array(z.string().url()).max(20).default([]),
  amenities: z.array(z.string().trim().min(2).max(60)).max(40).default([]),
  submit: z.boolean().default(true),
});

export const propertySearchSchema = z.object({
  purpose: z.enum(["BUY", "RENT"]).optional(),
  city: z.enum(["Ahmedabad", "Gandhinagar"]).optional(),
  category: z.string().trim().max(80).optional(),
  query: z.string().trim().max(100).optional(),
  bedrooms: optionalNumber,
  minPrice: optionalNumber,
  maxPrice: optionalNumber,
  furnished: z.enum(["FURNISHED", "SEMI_FURNISHED", "UNFURNISHED"]).optional(),
  status: z.enum(["READY_TO_MOVE", "UNDER_CONSTRUCTION"]).optional(),
  verified: z.enum(["true", "false"]).optional(),
  featured: z.enum(["true", "false"]).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(48).default(12),
});

export const enquirySchema = z.object({
  propertyId: z.string().uuid(),
  name: z.string().trim().min(2).max(100),
  email: z.string().email(),
  phone: z.string().trim().min(8).max(24),
  message: z.string().trim().min(5).max(2000),
});

export const appointmentSchema = z.object({
  propertyId: z.string().uuid(),
  date: z.coerce.date().refine((date) => date > new Date(), "Appointment must be in the future"),
  time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Use a 24-hour time"),
  notes: z.string().trim().max(1000).optional(),
});

export const moderationSchema = z.object({
  status: z.enum(["PUBLISHED", "REJECTED", "ARCHIVED"]),
  reason: z.string().trim().max(1000).optional(),
  isVerified: z.boolean().optional(),
  isFeatured: z.boolean().optional(),
});

export const savedSearchSchema = z.object({
  query: z.string().trim().max(100).default(""),
  filters: z.record(z.string(), z.unknown()),
});
