import { z } from "zod";

export const tokenFactorySchema = z.object({
  network: z.string(),
  tokenName: z.string()
    .min(3, "Token name must be at least 3 characters")
    .max(50, "Token name must be 50 characters or less")
    .regex(/^[a-zA-Z0-9\s]+$/, "Token name can only contain letters, numbers, and spaces")
    .refine((val) => val.trim() === val, "Token name cannot have leading or trailing spaces"),
  symbol: z.string()
    .min(2, "Symbol must be at least 2 characters")
    .max(8, "Symbol must be 8 characters or less")
    .regex(/^[A-Z0-9]+$/, "Symbol must be uppercase letters and numbers only"),
  tokenSupply: z.string()
    .min(1, "Token supply is required")
    .regex(/^\d+$/, "Token supply must be a number")
    .refine((val) => parseInt(val) > 0, "Token supply must be greater than 0"),
  decimals: z.string(),
  ownerAddress: z.string().min(1, "Owner address is required"),
  listOnSwap: z.boolean(),
  raiseOnLaunchpad: z.boolean(),
  // Optional configurations
  taxTransactionEnabled: z.boolean(),
  // Tax configuration fields
  buyTaxPercentage: z.string().optional(),
  sellTaxPercentage: z.string().optional(),
  transferTaxPercentage: z.string().optional(),
  taxWallets: z.array(z.object({
    address: z.string(),
    selectedTypes: z.array(z.enum(["buy", "sell", "transfer"]))
  })).optional(),
  // Ownership configurations
  revokeOwnership: z.boolean(),
  revokeFreeze: z.boolean(),
  revokeMint: z.boolean(),
  transferOwnershipAddress: z.string(),
  blacklistAddresses: z.boolean(),
  freezeUnfreeze: z.boolean(),
  liquidityLockProof: z.string().optional(),
});

export type TokenFactoryFormData = z.infer<typeof tokenFactorySchema>;
