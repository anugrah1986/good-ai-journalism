// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2025-2026 Konsorsium Good AI

import { createServerFn } from "@tanstack/react-start";
import type {
  ResourceCategory,
  ProgramObjectiveItem,
  AboutValueItem,
  GlanceCardItem,
  ContactPathwayItem,
} from "../db/schema";
import {
  getCurrentAdmin,
  handleAdminLogin,
  handleAdminLogout,
  handleChangeAdminPassword,
  fetchPublicSiteData,
  handleGetResourceBySlug,
  handleSubmitContact,
  handleSubscribeNewsletter,
  handleGetAdminDashboardData,
  handleUpdateSiteSettings,
  handleSaveResource,
  handleDeleteResource,
  handleSaveJourneyPhase,
  handleDeleteJourneyPhase,
  handleSavePartner,
  handleDeletePartner,
  handleUpdateContactStatus,
  handleDeleteContactSubmission,
  handleDeleteSubscriber,
  handleUploadMedia,
  handleSaveUser,
  handleDeleteUser,
} from "./cms.server";

export interface AdminUser {
  id: number;
  email: string;
  name: string;
  role: string;
}

export const getAdminSessionServerFn = createServerFn({ method: "GET" }).handler(async () => {
  return await getCurrentAdmin();
});

export const loginServerFn = createServerFn({ method: "POST" })
  .validator((data: { email: string; password: string }) => data)
  .handler(async ({ data }) => {
    return await handleAdminLogin(data);
  });

export const logoutServerFn = createServerFn({ method: "POST" }).handler(async () => {
  return await handleAdminLogout();
});

export const changeAdminPasswordServerFn = createServerFn({ method: "POST" })
  .validator((data: { currentPassword: string; newPassword: string; newName?: string }) => data)
  .handler(async ({ data }) => {
    return await handleChangeAdminPassword(data);
  });

export const getPublicSiteDataServerFn = createServerFn({ method: "GET" }).handler(async () => {
  return await fetchPublicSiteData();
});

export const getResourceBySlugServerFn = createServerFn({ method: "GET" })
  .validator((slug: string) => slug)
  .handler(async ({ data: slug }) => {
    return await handleGetResourceBySlug(slug);
  });

export const submitContactServerFn = createServerFn({ method: "POST" })
  .validator(
    (data: {
      name: string;
      organization?: string;
      email: string;
      topic?: string;
      message: string;
    }) => data,
  )
  .handler(async ({ data }) => {
    return await handleSubmitContact(data);
  });

export const subscribeNewsletterServerFn = createServerFn({ method: "POST" })
  .validator((data: { email: string }) => data)
  .handler(async ({ data }) => {
    return await handleSubscribeNewsletter(data);
  });

export const getAdminDashboardDataServerFn = createServerFn({ method: "GET" }).handler(async () => {
  return await handleGetAdminDashboardData();
});

export const updateSiteSettingsServerFn = createServerFn({ method: "POST" })
  .validator(
    (data: {
      siteName: string;
      siteTagline: string;
      siteDescription: string;
      siteUrl: string;
      ogImage: string;
      contactEmail: string;
      contactLocation: string;
      contactOrg: string;
      contactOrgDesc: string;
      responseTimeNote: string;
      heroBadge: string;
      heroTitle: string;
      heroHighlight: string;
      heroSubtitle: string;
      heroFieldNote: string;
      heroImage?: string | null;
      whyEyebrow: string;
      whyTitle: string;
      whyHighlight: string;
      whyParagraph1: string;
      whyParagraph2: string;
      whyParagraph3: string;
      whyImage?: string | null;
      programHeadline: string;
      programDescription: string;
      programThemes: string[];
      programObjectives: ProgramObjectiveItem[];
      aboutHeadline: string;
      aboutMission: string;
      aboutVision: string;
      aboutApproach: string;
      aboutValues: AboutValueItem[];
      glanceCards: GlanceCardItem[];
      contactPathways: ContactPathwayItem[];
    }) => data,
  )
  .handler(async ({ data }) => {
    return await handleUpdateSiteSettings(data);
  });

export const saveResourceServerFn = createServerFn({ method: "POST" })
  .validator(
    (data: {
      id?: number;
      slug?: string;
      title: string;
      category: ResourceCategory;
      description: string;
      contentHtml: string;
      fileType: string;
      fileUrl: string;
      language: string;
      publishedDateLabel: string;
      tint: string;
      thumbnailUrl?: string | null;
      isFeatured: boolean;
      isPublished: boolean;
      metaTitle?: string | null;
      metaDescription?: string | null;
      sortOrder: number;
    }) => data,
  )
  .handler(async ({ data }) => {
    return await handleSaveResource(data);
  });

export const deleteResourceServerFn = createServerFn({ method: "POST" })
  .validator((data: { id: number }) => data)
  .handler(async ({ data }) => {
    return await handleDeleteResource(data);
  });

export const saveJourneyPhaseServerFn = createServerFn({ method: "POST" })
  .validator(
    (data: {
      id?: number;
      sortOrder: number;
      phaseNumber: string;
      tag: string;
      shortTitle: string;
      shortDesc: string;
      title: string;
      description: string;
      outputs: string[];
      tint: string;
      icon: string;
      isPublished: boolean;
    }) => data,
  )
  .handler(async ({ data }) => {
    return await handleSaveJourneyPhase(data);
  });

export const deleteJourneyPhaseServerFn = createServerFn({ method: "POST" })
  .validator((data: { id: number }) => data)
  .handler(async ({ data }) => {
    return await handleDeleteJourneyPhase(data);
  });

export const savePartnerServerFn = createServerFn({ method: "POST" })
  .validator(
    (data: {
      id?: number;
      sortOrder: number;
      name: string;
      role: string;
      description: string;
      websiteUrl?: string | null;
      logoUrl?: string | null;
      tint: string;
      isPublished: boolean;
    }) => data,
  )
  .handler(async ({ data }) => {
    return await handleSavePartner(data);
  });

export const deletePartnerServerFn = createServerFn({ method: "POST" })
  .validator((data: { id: number }) => data)
  .handler(async ({ data }) => {
    return await handleDeletePartner(data);
  });

export const updateContactStatusServerFn = createServerFn({ method: "POST" })
  .validator((data: { id: number; status: "unread" | "read" | "archived" }) => data)
  .handler(async ({ data }) => {
    return await handleUpdateContactStatus(data);
  });

export const deleteContactSubmissionServerFn = createServerFn({ method: "POST" })
  .validator((data: { id: number }) => data)
  .handler(async ({ data }) => {
    return await handleDeleteContactSubmission(data);
  });

export const deleteSubscriberServerFn = createServerFn({ method: "POST" })
  .validator((data: { id: number }) => data)
  .handler(async ({ data }) => {
    return await handleDeleteSubscriber(data);
  });

export const uploadMediaServerFn = createServerFn({ method: "POST" })
  .validator((data: { fileName: string; mimeType: string; base64Data: string }) => data)
  .handler(async ({ data }) => {
    return await handleUploadMedia(data);
  });

export const saveUserServerFn = createServerFn({ method: "POST" })
  .validator(
    (data: {
      id?: number;
      name: string;
      email: string;
      password?: string;
      role: "admin" | "editor";
    }) => data,
  )
  .handler(async ({ data }) => {
    return await handleSaveUser(data);
  });

export const deleteUserServerFn = createServerFn({ method: "POST" })
  .validator((data: { id: number }) => data)
  .handler(async ({ data }) => {
    return await handleDeleteUser(data);
  });
