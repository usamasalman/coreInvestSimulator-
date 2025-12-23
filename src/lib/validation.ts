import { z } from "zod";
import { SECTORS } from "@/types";

export const userProfileSchema = z.object({
  investment: z.number()
    .min(1000, "Investment must be at least 1,000 SAR")
    .max(100000000, "Investment must be less than 100 million SAR"),
  maxPricePerStock: z.number()
    .min(10, "Maximum price must be at least 10 SAR")
    .max(10000, "Maximum price must be less than 10,000 SAR"),
  riskTolerance: z.enum(["Low", "Medium", "High"]),
  preferredSectors: z.array(z.enum(SECTORS as [string, ...string[]])).optional(),
  investmentHorizon: z.enum(["Short", "Medium", "Long"]),
  desiredRoi: z.number().min(0, "Desired ROI must be at least 0%").max(100, "Desired ROI must be at most 100%"),
  desiredRoiBucket: z.enum(["capital_preservation","conservative_growth","balanced_growth","aggressive_growth","high_growth"]).optional()});

export type UserProfileSchema = z.infer<typeof userProfileSchema>;
