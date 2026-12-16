import { z } from "zod";

export const loginSchema = z.object({
  username: z
    .string()
    .trim()
    .min(3, "Username minimal 3 karakter.")
    .max(50, "Username maksimal 50 karakter."),
  password: z
    .string()
    .min(6, "Password minimal 6 karakter."),
});

export const registerSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(3, "Nama lengkap minimal 3 karakter.")
    .max(100, "Nama lengkap maksimal 100 karakter."),
  username: z
    .string()
    .trim()
    .min(3, "Username minimal 3 karakter.")
    .max(50, "Username maksimal 50 karakter.")
    .regex(/^[a-zA-Z0-9_]+$/, "Username hanya boleh huruf, angka, dan underscore."),
  password: z
    .string()
    .min(6, "Password minimal 6 karakter."),
});

export const dailyReportSchema = z.object({
  bookingId: z.number().int().positive("Booking tidak valid."),
  appetiteStatus: z
    .string()
    .trim()
    .min(2, "Status nafsu makan wajib diisi."),
  healthStatus: z
    .string()
    .trim()
    .min(2, "Kondisi kesehatan wajib diisi."),
  activityNote: z
    .string()
    .trim()
    .min(5, "Catatan aktivitas minimal 5 karakter."),
});