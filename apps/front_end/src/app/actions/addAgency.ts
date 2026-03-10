"use server";

import { db } from "@repo/db";
import { randomBytes, scryptSync } from "node:crypto";

function hashPassword(password: string): string {
  const salt = randomBytes(16);
  const hash = scryptSync(password, salt, 64);
  return `${salt.toString("hex")}:${hash.toString("hex")}`;
}

export type AddAgencyFormData = {
  name: string;
  shortDescription: string;
  email: string;
  password: string;
  code: string;
  category: string;
};

export type AddAgencyResult = { success: true } | { success: false; error: string };

export async function addAgencyAction(data: AddAgencyFormData): Promise<AddAgencyResult> {
  try {
    const passwordHash = hashPassword(data.password);

    await db.$transaction(async (tx) => {
      const tenant = await tx.tenant.create({
        data: {
          name: data.name,
          code: data.code,
          description: data.shortDescription || null,
          config: data.category ? { category: data.category } : null,
          isActive: true,
        },
      });

      await tx.user.create({
        data: {
          tenantId: tenant.id,
          email: data.email,
          username: null,
          passwordHash,
          role: "AGENCY_HEAD",
          isActive: true,
          mustChangePassword: true,
        },
      });
    });

    return { success: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to create agency";
    return { success: false, error: message };
  }
}
