// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2025-2026 Konsorsium Good AI

import type { ResourceCategory } from "./schema";

export const DEFAULT_SITE_SETTINGS = {
  id: 1,
  siteName: "AI for Good Journalism",
  siteTagline: "Responsible AI for Environmental Journalism",
  siteDescription:
    "Exploring Responsible Artificial Intelligence for Environmental Journalism in Indonesia. An initiative by Icebauhaus, Labtek Indie and BandungBergerak.",
  siteUrl: "https://goodai.id",
  ogImage: "/logo.png",
  contactEmail: "hello@aiforgoodjournalism.com",
  contactLocation: "Bandung, Indonesia",
  contactOrg: "Labtek Indie",
  contactOrgDesc: "The technology studio coordinating operations for AI for Good Journalism.",
  responseTimeNote:
    "We aim to reply within one working week. Complex partnerships may take longer.",

  heroBadge: "An International Research Initiative · 2025 →",
  heroTitle: "Building Responsible AI for Environmental Journalism in Indonesia.",
  heroHighlight: "Responsible AI",
  heroSubtitle:
    "AI for Good Journalism explores how artificial intelligence can support journalists, strengthen environmental reporting, and expand access to reliable information through locally grounded knowledge and open collaboration.",
  heroFieldNote: "“Technology should serve journalism — not replace it.”",
  heroImage: null,

  whyEyebrow: "Why this matters",
  whyTitle: "The future of AI depends on whose knowledge is represented.",
  whyHighlight: "whose knowledge",
  whyParagraph1:
    "Artificial intelligence is transforming how information is produced, distributed and consumed — and with it, how the public understands the world around them.",
  whyParagraph2:
    "Yet the future of AI depends on whose stories are amplified, whose realities are included, and whose local knowledge shapes the systems being built.",
  whyParagraph3:
    "AI for Good Journalism explores how AI can become a meaningful tool for environmental journalism by connecting technology, local knowledge and newsroom practices.",
  whyImage: null,

  programHeadline: "Exploring what responsible AI could mean for journalism.",
  programDescription:
    "The rapid development of artificial intelligence creates both opportunities and challenges for journalism. Our program is a space to research, experiment and reflect — together with newsrooms and communities.",
  programThemes: [
    "Bias",
    "Transparency",
    "Accountability",
    "Editorial Independence",
    "Local Knowledge",
    "Human-centered AI",
  ],
  programObjectives: [
    {
      icon: "Search",
      tint: "#59B0A0",
      title: "Explore",
      description:
        "Map the landscape of AI in environmental journalism — what exists, what's missing, what's at stake.",
    },
    {
      icon: "Sparkles",
      tint: "#52B1E0",
      title: "Experiment",
      description:
        "Prototype and test tools with journalists, grounded in real newsroom workflows and local realities.",
    },
    {
      icon: "FileText",
      tint: "#4E427F",
      title: "Document",
      description:
        "Reflect openly on process, challenges and learnings — including what did not work.",
    },
    {
      icon: "GraduationCap",
      tint: "#59B0A0",
      title: "Share",
      description:
        "Publish open education resources so knowledge can travel far beyond this program.",
    },
  ],

  aboutHeadline: "A shared inquiry, rooted in Indonesia, connected to the world.",
  aboutMission:
    "Support environmental journalism through responsible, human-centered AI grounded in local knowledge.",
  aboutVision: "A future where AI strengthens public-interest journalism — and never replaces it.",
  aboutApproach:
    "Research, co-creation, experimentation and open documentation — practiced together with newsrooms and communities.",
  aboutValues: [
    {
      title: "Transparency",
      description: "We publish our methods, findings and doubts — not only our successes.",
      color: "#59B0A0",
    },
    {
      title: "Openness",
      description: "Knowledge is a public good. Our resources are open by design.",
      color: "#52B1E0",
    },
    {
      title: "Collaboration",
      description: "We work with — not for — journalists, researchers and communities.",
      color: "#4E427F",
    },
    {
      title: "Responsible Innovation",
      description: "We ask hard questions before we build, and after we ship.",
      color: "#59B0A0",
    },
  ],

  glanceCards: [
    {
      color: "#59B0A0",
      icon: "Users",
      title: "Partners",
      items: ["Icebauhaus", "Labtek Indie", "BandungBergerak"],
    },
    {
      color: "#52B1E0",
      icon: "Leaf",
      title: "Focus",
      items: ["Artificial Intelligence", "Environmental Journalism", "Open Knowledge"],
    },
    {
      color: "#4E427F",
      icon: "Compass",
      title: "Approach",
      items: ["Research", "Experimentation", "Co-creation"],
    },
    {
      color: "#59B0A0",
      icon: "BookOpen",
      title: "Outputs",
      items: ["Research", "Workshops", "Open Resources", "Public Documentation"],
    },
  ],

  contactPathways: [
    {
      icon: "Handshake",
      title: "Partnership",
      description:
        "Funders, foundations and institutions supporting responsible AI and public-interest journalism.",
      tint: "#59B0A0",
    },
    {
      icon: "Newspaper",
      title: "Media Collaboration",
      description:
        "Newsrooms interested in co-reporting, tool testing or shared editorial experiments.",
      tint: "#52B1E0",
    },
    {
      icon: "Microscope",
      title: "Research Collaboration",
      description: "Universities, labs and researchers exploring AI, media and environment.",
      tint: "#4E427F",
    },
    {
      icon: "MessageCircle",
      title: "Feedback & Ideas",
      description: "Anyone who wants to challenge, extend or contribute to what we do.",
      tint: "#59B0A0",
    },
  ],
};

export const DEFAULT_JOURNEY_PHASES = [
  {
    sortOrder: 1,
    phaseNumber: "01",
    tag: "Phase 01",
    shortTitle: "Research",
    shortDesc: "Understanding newsroom needs and the AI landscape.",
    title: "Research & Discovery",
    description:
      "Scanning the global and local landscape of AI in environmental journalism — from tools already in use to gaps in the field.",
    outputs: ["Landscape review", "Field interviews", "Reading list"],
    tint: "#59B0A0",
    icon: "Microscope",
    isPublished: true,
  },
  {
    sortOrder: 2,
    phaseNumber: "02",
    tag: "Phase 02",
    shortTitle: "Workshop",
    shortDesc: "Bringing journalists and technologists into shared inquiry.",
    title: "Understanding Newsroom Needs",
    description:
      "Listening to environmental reporters, editors and community journalists in Indonesia to understand real challenges and hopes.",
    outputs: ["Needs assessment", "Editorial interviews", "Case snapshots"],
    tint: "#52B1E0",
    icon: "Users",
    isPublished: true,
  },
  {
    sortOrder: 3,
    phaseNumber: "03",
    tag: "Phase 03",
    shortTitle: "Experiment",
    shortDesc: "Prototyping responsible AI tools with local context.",
    title: "Co-creation Workshops",
    description:
      "Bringing journalists, researchers and technologists together to shape tools and questions collaboratively.",
    outputs: ["Workshop kits", "Facilitator notes", "Design artifacts"],
    tint: "#4E427F",
    icon: "Sparkles",
    isPublished: true,
  },
  {
    sortOrder: 4,
    phaseNumber: "04",
    tag: "Phase 04",
    shortTitle: "Publication",
    shortDesc: "Documenting reflections, insights and case studies.",
    title: "AI Experimentation",
    description:
      "Prototyping and testing responsible AI applications for reporting, verification and public understanding of environmental issues.",
    outputs: ["Prototype briefs", "Model cards", "Evaluation notes"],
    tint: "#59B0A0",
    icon: "FileText",
    isPublished: true,
  },
  {
    sortOrder: 5,
    phaseNumber: "05",
    tag: "Phase 05",
    shortTitle: "OER",
    shortDesc: "Open education resources for wider communities.",
    title: "Documentation & Reflection",
    description:
      "Writing openly about what we learned — including uncomfortable findings — and publishing open resources for other communities.",
    outputs: ["Public report", "Open education resources", "Public talks"],
    tint: "#52B1E0",
    icon: "BookOpen",
    isPublished: true,
  },
];

export const DEFAULT_RESOURCES: Array<{
  slug: string;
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
  metaTitle: string;
  metaDescription: string;
  sortOrder: number;
}> = [
  {
    slug: "landscape-review-ai-in-environmental-journalism",
    title: "Landscape Review: AI in Environmental Journalism",
    category: "Research",
    description: "A synthesis of current tools, practices and open questions across the field.",
    contentHtml: `<p>This landscape review examines how artificial intelligence is currently deployed in environmental journalism globally and across Southeast Asia, with a dedicated focus on Indonesian newsrooms.</p><h3>Key Findings</h3><ul><li><strong>Data Processing vs. Local Context:</strong> While AI excels at parsing satellite imagery and climate datasets, local ecological context and indigenous knowledge remain underrepresented in training corpora.</li><li><strong>Verification Workflows:</strong> Newsrooms prioritize assistive tools that help cross-check environmental claims, corporate sustainability reports, and deforestation data without automating final editorial judgment.</li><li><strong>Resource Asymmetry:</strong> Independent regional media need lightweight, low-cost, and transparent models rather than heavy enterprise pipelines.</li></ul>`,
    fileType: "PDF",
    fileUrl: "/resources/landscape-review-ai-environmental-journalism.pdf",
    language: "EN / ID",
    publishedDateLabel: "Mar 2026",
    tint: "#59B0A0",
    isFeatured: true,
    isPublished: true,
    metaTitle: "Landscape Review: AI in Environmental Journalism — AI for Good Journalism",
    metaDescription:
      "Download our comprehensive synthesis of current AI tools, practices, and open questions in environmental journalism across Indonesia.",
    sortOrder: 1,
  },
  {
    slug: "newsroom-needs-assessment-indonesia",
    title: "Newsroom Needs Assessment (Indonesia)",
    category: "Research",
    description:
      "Findings from interviews with environmental reporters, editors and independent media.",
    contentHtml: `<p>Based on in-depth interviews and focus group discussions with environmental journalists, editors, and community reporters in Indonesia, this assessment maps the real-world bottlenecks in climate and ecological reporting.</p><h3>Core Priorities from Indonesian Newsrooms</h3><ul><li>Transcribing and indexing multilingual regional field interviews (Bahasa Indonesia and local languages).</li><li>Structuring public environmental impact documents (AMDAL), concession maps, and court filings.</li><li>Clear ethical guidelines to protect journalistic integrity and audience trust when using AI assistance.</li></ul>`,
    fileType: "PDF",
    fileUrl: "/resources/newsroom-needs-assessment-indonesia.pdf",
    language: "ID",
    publishedDateLabel: "Apr 2026",
    tint: "#52B1E0",
    isFeatured: true,
    isPublished: true,
    metaTitle: "Newsroom Needs Assessment (Indonesia) — AI for Good Journalism",
    metaDescription:
      "Findings from field interviews with Indonesian environmental reporters, editors, and independent public-interest media.",
    sortOrder: 2,
  },
  {
    slug: "co-creation-workshop-kit",
    title: "Co-creation Workshop Kit",
    category: "Learning Materials",
    description:
      "Facilitator notes, activities and worksheets for running responsible AI workshops.",
    contentHtml: `<p>An open-source facilitation kit designed for newsrooms, universities, and civil society organizations to host collaborative workshops around AI and environmental reporting.</p><h3>What's Inside the Kit</h3><ul><li>Step-by-step facilitator agendas (half-day and full-day formats).</li><li>Printable problem-framing canvases and risk/harm mapping cards.</li><li>Case study prompts grounded in Indonesian environmental reporting scenarios.</li></ul>`,
    fileType: "ZIP",
    fileUrl: "/resources/co-creation-workshop-kit.zip",
    language: "EN / ID",
    publishedDateLabel: "May 2026",
    tint: "#4E427F",
    isFeatured: false,
    isPublished: true,
    metaTitle: "Co-creation Workshop Kit — AI for Good Journalism",
    metaDescription:
      "Facilitator notes, activities, and printable worksheets for running responsible AI workshops in newsrooms.",
    sortOrder: 3,
  },
  {
    slug: "prompting-for-environmental-reporting",
    title: "Prompting for Environmental Reporting",
    category: "Learning Materials",
    description: "A short guide to using generative AI carefully in investigative reporting.",
    contentHtml: `<p>A practical handbook for journalists on how to structure prompts for document analysis, hypothesis generation, and data cleaning while avoiding hallucinations and preserving source confidentiality.</p>`,
    fileType: "PDF",
    fileUrl: "/resources/prompting-for-environmental-reporting.pdf",
    language: "EN",
    publishedDateLabel: "Jun 2026",
    tint: "#59B0A0",
    isFeatured: false,
    isPublished: true,
    metaTitle: "Prompting for Environmental Reporting — AI for Good Journalism",
    metaDescription:
      "A practical guide to using generative AI carefully and responsibly in investigative environmental reporting.",
    sortOrder: 4,
  },
  {
    slug: "field-verification-prototype",
    title: "Field Verification Prototype",
    category: "Tools",
    description: "Open prototype for cross-checking claims about environmental data.",
    contentHtml: `<p>An experimental open-source tool built during our co-creation sprint to help reporters cross-reference corporate environmental claims against public satellite alerts, concession registries, and local community reports.</p>`,
    fileType: "Web",
    fileUrl: "/resources/field-verification-prototype",
    language: "EN",
    publishedDateLabel: "Jul 2026",
    tint: "#52B1E0",
    isFeatured: false,
    isPublished: true,
    metaTitle: "Field Verification Prototype — AI for Good Journalism",
    metaDescription:
      "Explore our open prototype for cross-checking claims about environmental data in Indonesia.",
    sortOrder: 5,
  },
  {
    slug: "bias-and-transparency-checklist",
    title: "Bias & Transparency Checklist",
    category: "Documentation",
    description: "A working checklist for newsrooms adopting AI systems.",
    contentHtml: `<p>Before deploying an AI tool in an editorial workflow, newsrooms can use this 12-point checklist to evaluate dataset bias, language representation, disclosure standards, and human-in-the-loop accountability.</p>`,
    fileType: "MD",
    fileUrl: "/resources/bias-and-transparency-checklist.md",
    language: "EN / ID",
    publishedDateLabel: "Aug 2026",
    tint: "#4E427F",
    isFeatured: false,
    isPublished: true,
    metaTitle: "Bias & Transparency Checklist for Newsrooms — AI for Good Journalism",
    metaDescription:
      "A working checklist for newsrooms adopting AI systems with transparency and editorial independence.",
    sortOrder: 6,
  },
  {
    slug: "model-card-template-for-newsrooms",
    title: "Model Card Template for Newsrooms",
    category: "Documentation",
    description: "A lightweight template to document AI models used in reporting.",
    contentHtml: `<p>Adapted from machine learning transparency research for everyday newsroom use, this template helps editors document what an AI tool does, where it fails, and how its outputs were verified prior to publication.</p>`,
    fileType: "MD",
    fileUrl: "/resources/model-card-template-for-newsrooms.md",
    language: "EN",
    publishedDateLabel: "Sep 2026",
    tint: "#59B0A0",
    isFeatured: false,
    isPublished: true,
    metaTitle: "Model Card Template for Newsrooms — AI for Good Journalism",
    metaDescription:
      "A lightweight markdown template to document AI models and tools used in investigative reporting.",
    sortOrder: 7,
  },
  {
    slug: "open-education-resource-responsible-ai-101",
    title: "Open Education Resource: Responsible AI 101",
    category: "Learning Materials",
    description: "A modular course introducing responsible AI for journalists and students.",
    contentHtml: `<p>A self-paced modular curriculum designed for journalism schools, student press, and community media in Indonesia to build critical AI literacy for environmental storytelling.</p>`,
    fileType: "Web",
    fileUrl: "/resources/responsible-ai-101",
    language: "EN / ID",
    publishedDateLabel: "Oct 2026",
    tint: "#52B1E0",
    isFeatured: false,
    isPublished: true,
    metaTitle: "Responsible AI 101 (OER Course) — AI for Good Journalism",
    metaDescription:
      "A modular open course introducing responsible AI for environmental journalists and students.",
    sortOrder: 8,
  },
];

export const DEFAULT_PARTNERS = [
  {
    sortOrder: 1,
    name: "Icebauhaus",
    role: "International network",
    description:
      "An international network focusing on innovation, digital development, media and social transformation.",
    websiteUrl: "https://icebauhaus.com",
    tint: "#59B0A0",
    isPublished: true,
  },
  {
    sortOrder: 2,
    name: "Labtek Indie",
    role: "Human-centered technology studio",
    description:
      "A human-centered technology studio from Indonesia focused on research, design and digital innovation.",
    websiteUrl: "https://labtekindie.com",
    tint: "#52B1E0",
    isPublished: true,
  },
  {
    sortOrder: 3,
    name: "BandungBergerak",
    role: "Independent public-interest media",
    description:
      "An independent, public-interest media organization committed to environmental and constructive journalism.",
    websiteUrl: "https://bandungbergerak.id",
    tint: "#4E427F",
    isPublished: true,
  },
];
