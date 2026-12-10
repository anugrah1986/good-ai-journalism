// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2025-2026 Konsorsium Good AI

import { db, pool } from "./index";
import { users, siteSettings, journeyPhases, resources, partners } from "./schema";
import {
  DEFAULT_SITE_SETTINGS,
  DEFAULT_JOURNEY_PHASES,
  DEFAULT_RESOURCES,
  DEFAULT_PARTNERS,
} from "./defaults";
import { hashPassword } from "../functions/password";
import { eq } from "drizzle-orm";

async function main() {
  console.log("🌱 Seeding MySQL database `good_ai_journalism`...");

  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD;
  const adminName = process.env.ADMIN_NAME?.trim() || "Editorial Admin";

  if (adminEmail && adminPassword) {
    const existingAdmin = await db.select().from(users).where(eq(users.email, adminEmail));

    if (existingAdmin.length === 0) {
      await db.insert(users).values({
        email: adminEmail,
        name: adminName,
        passwordHash: hashPassword(adminPassword),
        role: "admin",
      });
      console.log(`  ✓ Created initial admin user: ${adminEmail}`);
    } else {
      console.log(`  • Admin user already exists: ${adminEmail}`);
    }
  } else {
    console.log("  • Skipped admin seed (set ADMIN_EMAIL and ADMIN_PASSWORD in .env)");
  }

  const existingSettings = await db.select().from(siteSettings).where(eq(siteSettings.id, 1));

  if (existingSettings.length === 0) {
    await db.insert(siteSettings).values(DEFAULT_SITE_SETTINGS);
    console.log("  ✓ Seeded site_settings");
  } else {
    if (existingSettings[0].siteUrl === "https://www.aiforgoodjournalism.com") {
      await db
        .update(siteSettings)
        .set({ siteUrl: "https://goodai.id" })
        .where(eq(siteSettings.id, 1));
      console.log("  ✓ Updated site_settings.siteUrl to https://goodai.id");
    } else {
      console.log("  • site_settings already exists");
    }
  }

  const existingPhases = await db.select().from(journeyPhases);
  if (existingPhases.length === 0) {
    await db.insert(journeyPhases).values(DEFAULT_JOURNEY_PHASES);
    console.log(`  ✓ Seeded ${DEFAULT_JOURNEY_PHASES.length} journey_phases`);
  } else {
    console.log("  • journey_phases already seeded");
  }

  const existingResources = await db.select().from(resources);
  if (existingResources.length === 0) {
    await db.insert(resources).values(DEFAULT_RESOURCES);
    console.log(`  ✓ Seeded ${DEFAULT_RESOURCES.length} resources`);
  } else {
    console.log("  • resources already seeded");
  }

  const existingPartners = await db.select().from(partners);
  if (existingPartners.length === 0) {
    await db.insert(partners).values(DEFAULT_PARTNERS);
    console.log(`  ✓ Seeded ${DEFAULT_PARTNERS.length} partners`);
  } else {
    console.log("  • partners already seeded");
  }

  console.log("✅ Database seeding complete!");
  await pool.end();
}

main().catch((err) => {
  console.error("❌ Seeding failed:", err);
  process.exit(1);
});
