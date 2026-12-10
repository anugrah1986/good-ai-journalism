// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2025-2026 Konsorsium Good AI

import { mysqlTable, int, varchar, text, boolean, timestamp, json } from "drizzle-orm/mysql-core";

export interface ProgramObjectiveItem {
  icon: string;
  tint: string;
  title: string;
  description: string;
}

export interface AboutValueItem {
  title: string;
  description: string;
  color: string;
}

export interface GlanceCardItem {
  title: string;
  color: string;
  icon: string;
  items: string[];
}

export interface ContactPathwayItem {
  title: string;
  description: string;
  tint: string;
  icon: string;
}

export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  email: varchar("email", { length: 191 }).notNull().unique(),
  name: varchar("name", { length: 191 }).notNull(),
  passwordHash: varchar("password_hash", { length: 255 }).notNull(),
  role: varchar("role", { length: 50 }).notNull().default("admin"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

export const sessions = mysqlTable("sessions", {
  id: varchar("id", { length: 128 }).primaryKey(),
  userId: int("user_id").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const siteSettings = mysqlTable("site_settings", {
  id: int("id").primaryKey().default(1),
  siteName: varchar("site_name", { length: 191 }).notNull(),
  siteTagline: varchar("site_tagline", { length: 255 }).notNull(),
  siteDescription: text("site_description").notNull(),
  siteUrl: varchar("site_url", { length: 255 }).notNull(),
  ogImage: varchar("og_image", { length: 500 }).notNull(),
  contactEmail: varchar("contact_email", { length: 191 }).notNull(),
  contactLocation: varchar("contact_location", { length: 191 }).notNull(),
  contactOrg: varchar("contact_org", { length: 191 }).notNull(),
  contactOrgDesc: text("contact_org_desc").notNull(),
  responseTimeNote: text("response_time_note").notNull(),

  // Home Hero & Why section
  heroBadge: varchar("hero_badge", { length: 191 }).notNull(),
  heroTitle: varchar("hero_title", { length: 255 }).notNull(),
  heroHighlight: varchar("hero_highlight", { length: 191 }).notNull(),
  heroSubtitle: text("hero_subtitle").notNull(),
  heroFieldNote: varchar("hero_field_note", { length: 255 }).notNull(),
  heroImage: varchar("hero_image", { length: 500 }),
  whyEyebrow: varchar("why_eyebrow", { length: 191 }).notNull(),
  whyTitle: varchar("why_title", { length: 255 }).notNull(),
  whyHighlight: varchar("why_highlight", { length: 191 }).notNull(),
  whyParagraph1: text("why_paragraph_1").notNull(),
  whyParagraph2: text("why_paragraph_2").notNull(),
  whyParagraph3: text("why_paragraph_3").notNull(),
  whyImage: varchar("why_image", { length: 500 }),

  // Program Page
  programHeadline: varchar("program_headline", { length: 255 }).notNull(),
  programDescription: text("program_description").notNull(),
  programThemes: json("program_themes").$type<string[]>().notNull(),
  programObjectives: json("program_objectives").$type<ProgramObjectiveItem[]>().notNull(),

  // About Page
  aboutHeadline: varchar("about_headline", { length: 255 }).notNull(),
  aboutMission: text("about_mission").notNull(),
  aboutVision: text("about_vision").notNull(),
  aboutApproach: text("about_approach").notNull(),
  aboutValues: json("about_values").$type<AboutValueItem[]>().notNull(),

  // Home Glance & Contact Pathways
  glanceCards: json("glance_cards").$type<GlanceCardItem[]>().notNull(),
  contactPathways: json("contact_pathways").$type<ContactPathwayItem[]>().notNull(),

  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

export const journeyPhases = mysqlTable("journey_phases", {
  id: int("id").autoincrement().primaryKey(),
  sortOrder: int("sort_order").notNull().default(1),
  phaseNumber: varchar("phase_number", { length: 20 }).notNull(),
  tag: varchar("tag", { length: 50 }).notNull(),
  shortTitle: varchar("short_title", { length: 100 }).notNull(),
  shortDesc: varchar("short_desc", { length: 255 }).notNull(),
  title: varchar("title", { length: 191 }).notNull(),
  description: text("description").notNull(),
  outputs: json("outputs").$type<string[]>().notNull(),
  tint: varchar("tint", { length: 30 }).notNull().default("#59B0A0"),
  icon: varchar("icon", { length: 50 }).notNull().default("Microscope"),
  isPublished: boolean("is_published").notNull().default(true),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

export type ResourceCategory = "Research" | "Learning Materials" | "Tools" | "Documentation";

export const resources = mysqlTable("resources", {
  id: int("id").autoincrement().primaryKey(),
  slug: varchar("slug", { length: 191 }).notNull().unique(),
  title: varchar("title", { length: 255 }).notNull(),
  category: varchar("category", { length: 100 }).$type<ResourceCategory>().notNull(),
  description: text("description").notNull(),
  contentHtml: text("content_html").notNull(),
  fileType: varchar("file_type", { length: 50 }).notNull().default("PDF"),
  fileUrl: varchar("file_url", { length: 500 }).notNull().default("#"),
  language: varchar("language", { length: 50 }).notNull().default("EN / ID"),
  publishedDateLabel: varchar("published_date_label", { length: 50 }).notNull(),
  tint: varchar("tint", { length: 30 }).notNull().default("#59B0A0"),
  thumbnailUrl: varchar("thumbnail_url", { length: 500 }),
  isFeatured: boolean("is_featured").notNull().default(false),
  isPublished: boolean("is_published").notNull().default(true),
  metaTitle: varchar("meta_title", { length: 255 }),
  metaDescription: text("meta_description"),
  sortOrder: int("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

export const partners = mysqlTable("partners", {
  id: int("id").autoincrement().primaryKey(),
  sortOrder: int("sort_order").notNull().default(1),
  name: varchar("name", { length: 191 }).notNull(),
  role: varchar("role", { length: 191 }).notNull(),
  description: text("description").notNull(),
  websiteUrl: varchar("website_url", { length: 500 }),
  logoUrl: varchar("logo_url", { length: 500 }),
  tint: varchar("tint", { length: 30 }).notNull().default("#59B0A0"),
  isPublished: boolean("is_published").notNull().default(true),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

export const contactSubmissions = mysqlTable("contact_submissions", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 191 }).notNull(),
  organization: varchar("organization", { length: 191 }),
  email: varchar("email", { length: 191 }).notNull(),
  topic: varchar("topic", { length: 191 }),
  message: text("message").notNull(),
  status: varchar("status", { length: 50 }).notNull().default("unread"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const newsletterSubscribers = mysqlTable("newsletter_subscribers", {
  id: int("id").autoincrement().primaryKey(),
  email: varchar("email", { length: 191 }).notNull().unique(),
  status: varchar("status", { length: 50 }).notNull().default("active"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
