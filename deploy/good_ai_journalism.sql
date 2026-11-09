-- MariaDB dump 10.19-12.2.2-MariaDB, for osx10.21 (arm64)
--
-- Host: localhost    Database: good_ai_journalism
-- ------------------------------------------------------
-- Server version	12.2.2-MariaDB

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*M!100616 SET @OLD_NOTE_VERBOSITY=@@NOTE_VERBOSITY, NOTE_VERBOSITY=0 */;

--
-- Table structure for table `contact_submissions`
--

DROP TABLE IF EXISTS `contact_submissions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `contact_submissions` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(191) NOT NULL,
  `organization` varchar(191) DEFAULT NULL,
  `email` varchar(191) NOT NULL,
  `topic` varchar(191) DEFAULT NULL,
  `message` text NOT NULL,
  `status` varchar(50) NOT NULL DEFAULT 'unread',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `contact_submissions`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `contact_submissions` WRITE;
/*!40000 ALTER TABLE `contact_submissions` DISABLE KEYS */;
/*!40000 ALTER TABLE `contact_submissions` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `journey_phases`
--

DROP TABLE IF EXISTS `journey_phases`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `journey_phases` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `sort_order` int(11) NOT NULL DEFAULT 1,
  `phase_number` varchar(20) NOT NULL,
  `tag` varchar(50) NOT NULL,
  `short_title` varchar(100) NOT NULL,
  `short_desc` varchar(255) NOT NULL,
  `title` varchar(191) NOT NULL,
  `description` text NOT NULL,
  `outputs` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL CHECK (json_valid(`outputs`)),
  `tint` varchar(30) NOT NULL DEFAULT '#59B0A0',
  `icon` varchar(50) NOT NULL DEFAULT 'Microscope',
  `is_published` tinyint(1) NOT NULL DEFAULT 1,
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `journey_phases`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `journey_phases` WRITE;
/*!40000 ALTER TABLE `journey_phases` DISABLE KEYS */;
INSERT INTO `journey_phases` VALUES
(1,1,'01','Phase 01','Research','Understanding newsroom needs and the AI landscape.','Research & Discovery','Scanning the global and local landscape of AI in environmental journalism — from tools already in use to gaps in the field.','[\"Landscape review\",\"Field interviews\",\"Reading list\"]','#59B0A0','Microscope',1,'2026-11-09 03:27:21'),
(2,2,'02','Phase 02','Workshop','Bringing journalists and technologists into shared inquiry.','Understanding Newsroom Needs','Listening to environmental reporters, editors and community journalists in Indonesia to understand real challenges and hopes.','[\"Needs assessment\",\"Editorial interviews\",\"Case snapshots\"]','#52B1E0','Users',1,'2026-11-09 03:27:21'),
(3,3,'03','Phase 03','Experiment','Prototyping responsible AI tools with local context.','Co-creation Workshops','Bringing journalists, researchers and technologists together to shape tools and questions collaboratively.','[\"Workshop kits\",\"Facilitator notes\",\"Design artifacts\"]','#4E427F','Sparkles',1,'2026-11-09 03:27:21'),
(4,4,'04','Phase 04','Publication','Documenting reflections, insights and case studies.','AI Experimentation','Prototyping and testing responsible AI applications for reporting, verification and public understanding of environmental issues.','[\"Prototype briefs\",\"Model cards\",\"Evaluation notes\"]','#59B0A0','FileText',1,'2026-11-09 03:27:21'),
(5,5,'05','Phase 05','OER','Open education resources for wider communities.','Documentation & Reflection','Writing openly about what we learned — including uncomfortable findings — and publishing open resources for other communities.','[\"Public report\",\"Open education resources\",\"Public talks\"]','#52B1E0','BookOpen',1,'2026-11-09 03:27:21');
/*!40000 ALTER TABLE `journey_phases` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `newsletter_subscribers`
--

DROP TABLE IF EXISTS `newsletter_subscribers`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `newsletter_subscribers` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `email` varchar(191) NOT NULL,
  `status` varchar(50) NOT NULL DEFAULT 'active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `newsletter_subscribers_email_unique` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `newsletter_subscribers`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `newsletter_subscribers` WRITE;
/*!40000 ALTER TABLE `newsletter_subscribers` DISABLE KEYS */;
/*!40000 ALTER TABLE `newsletter_subscribers` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `partners`
--

DROP TABLE IF EXISTS `partners`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `partners` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `sort_order` int(11) NOT NULL DEFAULT 1,
  `name` varchar(191) NOT NULL,
  `role` varchar(191) NOT NULL,
  `description` text NOT NULL,
  `website_url` varchar(500) DEFAULT NULL,
  `logo_url` varchar(500) DEFAULT NULL,
  `tint` varchar(30) NOT NULL DEFAULT '#59B0A0',
  `is_published` tinyint(1) NOT NULL DEFAULT 1,
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `partners`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `partners` WRITE;
/*!40000 ALTER TABLE `partners` DISABLE KEYS */;
INSERT INTO `partners` VALUES
(1,1,'Icebauhaus','International network','An international network focusing on innovation, digital development, media and social transformation.','https://icebauhaus.com',NULL,'#59B0A0',1,'2026-11-09 03:27:21'),
(2,2,'Labtek Indie','Human-centered technology studio','A human-centered technology studio from Indonesia focused on research, design and digital innovation.','https://labtekindie.com',NULL,'#52B1E0',1,'2026-11-09 03:27:21'),
(3,3,'BandungBergerak','Independent public-interest media','An independent, public-interest media organization committed to environmental and constructive journalism.','https://bandungbergerak.id',NULL,'#4E427F',1,'2026-11-09 03:27:21');
/*!40000 ALTER TABLE `partners` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `resources`
--

DROP TABLE IF EXISTS `resources`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `resources` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `slug` varchar(191) NOT NULL,
  `title` varchar(255) NOT NULL,
  `category` varchar(100) NOT NULL,
  `description` text NOT NULL,
  `content_html` text NOT NULL,
  `file_type` varchar(50) NOT NULL DEFAULT 'PDF',
  `file_url` varchar(500) NOT NULL DEFAULT '#',
  `language` varchar(50) NOT NULL DEFAULT 'EN / ID',
  `published_date_label` varchar(50) NOT NULL,
  `tint` varchar(30) NOT NULL DEFAULT '#59B0A0',
  `thumbnail_url` varchar(500) DEFAULT NULL,
  `is_featured` tinyint(1) NOT NULL DEFAULT 0,
  `is_published` tinyint(1) NOT NULL DEFAULT 1,
  `meta_title` varchar(255) DEFAULT NULL,
  `meta_description` text DEFAULT NULL,
  `sort_order` int(11) NOT NULL DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `resources_slug_unique` (`slug`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `resources`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `resources` WRITE;
/*!40000 ALTER TABLE `resources` DISABLE KEYS */;
INSERT INTO `resources` VALUES
(1,'landscape-review-ai-in-environmental-journalism','Landscape Review: AI in Environmental Journalism','Research','A synthesis of current tools, practices and open questions across the field.','<p>This landscape review examines how artificial intelligence is currently deployed in environmental journalism globally and across Southeast Asia, with a dedicated focus on Indonesian newsrooms.</p><h3>Key Findings</h3><ul><li><strong>Data Processing vs. Local Context:</strong> While AI excels at parsing satellite imagery and climate datasets, local ecological context and indigenous knowledge remain underrepresented in training corpora.</li><li><strong>Verification Workflows:</strong> Newsrooms prioritize assistive tools that help cross-check environmental claims, corporate sustainability reports, and deforestation data without automating final editorial judgment.</li><li><strong>Resource Asymmetry:</strong> Independent regional media need lightweight, low-cost, and transparent models rather than heavy enterprise pipelines.</li></ul>','PDF','/resources/landscape-review-ai-environmental-journalism.pdf','EN / ID','Mar 2026','#59B0A0',NULL,1,1,'Landscape Review: AI in Environmental Journalism — AI for Good Journalism','Download our comprehensive synthesis of current AI tools, practices, and open questions in environmental journalism across Indonesia.',1,'2026-11-09 03:27:21','2026-11-09 03:27:21'),
(2,'newsroom-needs-assessment-indonesia','Newsroom Needs Assessment (Indonesia)','Research','Findings from interviews with environmental reporters, editors and independent media.','<p>Based on in-depth interviews and focus group discussions with environmental journalists, editors, and community reporters in Indonesia, this assessment maps the real-world bottlenecks in climate and ecological reporting.</p><h3>Core Priorities from Indonesian Newsrooms</h3><ul><li>Transcribing and indexing multilingual regional field interviews (Bahasa Indonesia and local languages).</li><li>Structuring public environmental impact documents (AMDAL), concession maps, and court filings.</li><li>Clear ethical guidelines to protect journalistic integrity and audience trust when using AI assistance.</li></ul>','PDF','/resources/newsroom-needs-assessment-indonesia.pdf','ID','Apr 2026','#52B1E0',NULL,1,1,'Newsroom Needs Assessment (Indonesia) — AI for Good Journalism','Findings from field interviews with Indonesian environmental reporters, editors, and independent public-interest media.',2,'2026-11-09 03:27:21','2026-11-09 03:27:21'),
(3,'co-creation-workshop-kit','Co-creation Workshop Kit','Learning Materials','Facilitator notes, activities and worksheets for running responsible AI workshops.','<p>An open-source facilitation kit designed for newsrooms, universities, and civil society organizations to host collaborative workshops around AI and environmental reporting.</p><h3>What\'s Inside the Kit</h3><ul><li>Step-by-step facilitator agendas (half-day and full-day formats).</li><li>Printable problem-framing canvases and risk/harm mapping cards.</li><li>Case study prompts grounded in Indonesian environmental reporting scenarios.</li></ul>','ZIP','/resources/co-creation-workshop-kit.zip','EN / ID','May 2026','#4E427F',NULL,0,1,'Co-creation Workshop Kit — AI for Good Journalism','Facilitator notes, activities, and printable worksheets for running responsible AI workshops in newsrooms.',3,'2026-11-09 03:27:21','2026-11-09 03:27:21'),
(4,'prompting-for-environmental-reporting','Prompting for Environmental Reporting','Learning Materials','A short guide to using generative AI carefully in investigative reporting.','<p>A practical handbook for journalists on how to structure prompts for document analysis, hypothesis generation, and data cleaning while avoiding hallucinations and preserving source confidentiality.</p>','PDF','/resources/prompting-for-environmental-reporting.pdf','EN','Jun 2026','#59B0A0',NULL,0,1,'Prompting for Environmental Reporting — AI for Good Journalism','A practical guide to using generative AI carefully and responsibly in investigative environmental reporting.',4,'2026-11-09 03:27:21','2026-11-09 03:27:21'),
(5,'field-verification-prototype','Field Verification Prototype','Tools','Open prototype for cross-checking claims about environmental data.','<p>An experimental open-source tool built during our co-creation sprint to help reporters cross-reference corporate environmental claims against public satellite alerts, concession registries, and local community reports.</p>','Web','/resources/field-verification-prototype','EN','Jul 2026','#52B1E0',NULL,0,1,'Field Verification Prototype — AI for Good Journalism','Explore our open prototype for cross-checking claims about environmental data in Indonesia.',5,'2026-11-09 03:27:21','2026-11-09 03:27:21'),
(6,'bias-and-transparency-checklist','Bias & Transparency Checklist','Documentation','A working checklist for newsrooms adopting AI systems.','<p>Before deploying an AI tool in an editorial workflow, newsrooms can use this 12-point checklist to evaluate dataset bias, language representation, disclosure standards, and human-in-the-loop accountability.</p>','MD','/resources/bias-and-transparency-checklist.md','EN / ID','Aug 2026','#4E427F',NULL,0,1,'Bias & Transparency Checklist for Newsrooms — AI for Good Journalism','A working checklist for newsrooms adopting AI systems with transparency and editorial independence.',6,'2026-11-09 03:27:21','2026-11-09 03:27:21'),
(7,'model-card-template-for-newsrooms','Model Card Template for Newsrooms','Documentation','A lightweight template to document AI models used in reporting.','<p>Adapted from machine learning transparency research for everyday newsroom use, this template helps editors document what an AI tool does, where it fails, and how its outputs were verified prior to publication.</p>','MD','/resources/model-card-template-for-newsrooms.md','EN','Sep 2026','#59B0A0',NULL,0,1,'Model Card Template for Newsrooms — AI for Good Journalism','A lightweight markdown template to document AI models and tools used in investigative reporting.',7,'2026-11-09 03:27:21','2026-11-09 03:27:21'),
(8,'open-education-resource-responsible-ai-101','Open Education Resource: Responsible AI 101','Learning Materials','A modular course introducing responsible AI for journalists and students.','<p>A self-paced modular curriculum designed for journalism schools, student press, and community media in Indonesia to build critical AI literacy for environmental storytelling.</p>','Web','/resources/responsible-ai-101','EN / ID','Oct 2026','#52B1E0',NULL,0,1,'Responsible AI 101 (OER Course) — AI for Good Journalism','A modular open course introducing responsible AI for environmental journalists and students.',8,'2026-11-09 03:27:21','2026-11-09 03:27:21');
/*!40000 ALTER TABLE `resources` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `sessions`
--

DROP TABLE IF EXISTS `sessions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `sessions` (
  `id` varchar(128) NOT NULL,
  `user_id` int(11) NOT NULL,
  `expires_at` timestamp NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `sessions`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `sessions` WRITE;
/*!40000 ALTER TABLE `sessions` DISABLE KEYS */;
INSERT INTO `sessions` VALUES
('0157c6264d62f06219da1c10d2926b7c86fc5f7df8542db73a0527fdaaa9d144',1,'2026-11-15 21:25:25','2026-11-09 04:25:25');
/*!40000 ALTER TABLE `sessions` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `site_settings`
--

DROP TABLE IF EXISTS `site_settings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `site_settings` (
  `id` int(11) NOT NULL DEFAULT 1,
  `site_name` varchar(191) NOT NULL,
  `site_tagline` varchar(255) NOT NULL,
  `site_description` text NOT NULL,
  `site_url` varchar(255) NOT NULL,
  `og_image` varchar(500) NOT NULL,
  `contact_email` varchar(191) NOT NULL,
  `contact_location` varchar(191) NOT NULL,
  `contact_org` varchar(191) NOT NULL,
  `contact_org_desc` text NOT NULL,
  `response_time_note` text NOT NULL,
  `hero_badge` varchar(191) NOT NULL,
  `hero_title` varchar(255) NOT NULL,
  `hero_highlight` varchar(191) NOT NULL,
  `hero_subtitle` text NOT NULL,
  `hero_field_note` varchar(255) NOT NULL,
  `why_eyebrow` varchar(191) NOT NULL,
  `why_title` varchar(255) NOT NULL,
  `why_highlight` varchar(191) NOT NULL,
  `why_paragraph_1` text NOT NULL,
  `why_paragraph_2` text NOT NULL,
  `why_paragraph_3` text NOT NULL,
  `program_headline` varchar(255) NOT NULL,
  `program_description` text NOT NULL,
  `program_themes` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL CHECK (json_valid(`program_themes`)),
  `program_objectives` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL CHECK (json_valid(`program_objectives`)),
  `about_headline` varchar(255) NOT NULL,
  `about_mission` text NOT NULL,
  `about_vision` text NOT NULL,
  `about_approach` text NOT NULL,
  `about_values` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL CHECK (json_valid(`about_values`)),
  `glance_cards` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL CHECK (json_valid(`glance_cards`)),
  `contact_pathways` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL CHECK (json_valid(`contact_pathways`)),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `site_settings`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `site_settings` WRITE;
/*!40000 ALTER TABLE `site_settings` DISABLE KEYS */;
INSERT INTO `site_settings` VALUES
(1,'AI for Good Journalism','Responsible AI for Environmental Journalism','Exploring Responsible Artificial Intelligence for Environmental Journalism in Indonesia. An initiative by Icebauhaus, Labtek Indie and BandungBergerak.','https://www.aiforgoodjournalism.com','/logo.png','hello@aiforgoodjournalism.com','Bandung, Indonesia','Labtek Indie','The technology studio coordinating operations for AI for Good Journalism.','We aim to reply within one working week. Complex partnerships may take longer.','An International Research Initiative · 2025 →','Building Responsible AI for Environmental Journalism in Indonesia.','Responsible AI','AI for Good Journalism explores how artificial intelligence can support journalists, strengthen environmental reporting, and expand access to reliable information through locally grounded knowledge and open collaboration.','“Technology should serve journalism — not replace it.”','Why this matters','The future of AI depends on whose knowledge is represented.','whose knowledge','Artificial intelligence is transforming how information is produced, distributed and consumed — and with it, how the public understands the world around them.','Yet the future of AI depends on whose stories are amplified, whose realities are included, and whose local knowledge shapes the systems being built.','AI for Good Journalism explores how AI can become a meaningful tool for environmental journalism by connecting technology, local knowledge and newsroom practices.','Exploring what responsible AI could mean for journalism.','The rapid development of artificial intelligence creates both opportunities and challenges for journalism. Our program is a space to research, experiment and reflect — together with newsrooms and communities.','[\"Bias\",\"Transparency\",\"Accountability\",\"Editorial Independence\",\"Local Knowledge\",\"Human-centered AI\"]','[{\"icon\":\"Search\",\"tint\":\"#59B0A0\",\"title\":\"Explore\",\"description\":\"Map the landscape of AI in environmental journalism — what exists, what\'s missing, what\'s at stake.\"},{\"icon\":\"Sparkles\",\"tint\":\"#52B1E0\",\"title\":\"Experiment\",\"description\":\"Prototype and test tools with journalists, grounded in real newsroom workflows and local realities.\"},{\"icon\":\"FileText\",\"tint\":\"#4E427F\",\"title\":\"Document\",\"description\":\"Reflect openly on process, challenges and learnings — including what did not work.\"},{\"icon\":\"GraduationCap\",\"tint\":\"#59B0A0\",\"title\":\"Share\",\"description\":\"Publish open education resources so knowledge can travel far beyond this program.\"}]','A shared inquiry, rooted in Indonesia, connected to the world.','Support environmental journalism through responsible, human-centered AI grounded in local knowledge.','A future where AI strengthens public-interest journalism — and never replaces it.','Research, co-creation, experimentation and open documentation — practiced together with newsrooms and communities.','[{\"title\":\"Transparency\",\"description\":\"We publish our methods, findings and doubts — not only our successes.\",\"color\":\"#59B0A0\"},{\"title\":\"Openness\",\"description\":\"Knowledge is a public good. Our resources are open by design.\",\"color\":\"#52B1E0\"},{\"title\":\"Collaboration\",\"description\":\"We work with — not for — journalists, researchers and communities.\",\"color\":\"#4E427F\"},{\"title\":\"Responsible Innovation\",\"description\":\"We ask hard questions before we build, and after we ship.\",\"color\":\"#59B0A0\"}]','[{\"color\":\"#59B0A0\",\"icon\":\"Users\",\"title\":\"Partners\",\"items\":[\"Icebauhaus\",\"Labtek Indie\",\"BandungBergerak\"]},{\"color\":\"#52B1E0\",\"icon\":\"Leaf\",\"title\":\"Focus\",\"items\":[\"Artificial Intelligence\",\"Environmental Journalism\",\"Open Knowledge\"]},{\"color\":\"#4E427F\",\"icon\":\"Compass\",\"title\":\"Approach\",\"items\":[\"Research\",\"Experimentation\",\"Co-creation\"]},{\"color\":\"#59B0A0\",\"icon\":\"BookOpen\",\"title\":\"Outputs\",\"items\":[\"Research\",\"Workshops\",\"Open Resources\",\"Public Documentation\"]}]','[{\"icon\":\"Handshake\",\"title\":\"Partnership\",\"description\":\"Funders, foundations and institutions supporting responsible AI and public-interest journalism.\",\"tint\":\"#59B0A0\"},{\"icon\":\"Newspaper\",\"title\":\"Media Collaboration\",\"description\":\"Newsrooms interested in co-reporting, tool testing or shared editorial experiments.\",\"tint\":\"#52B1E0\"},{\"icon\":\"Microscope\",\"title\":\"Research Collaboration\",\"description\":\"Universities, labs and researchers exploring AI, media and environment.\",\"tint\":\"#4E427F\"},{\"icon\":\"MessageCircle\",\"title\":\"Feedback & Ideas\",\"description\":\"Anyone who wants to challenge, extend or contribute to what we do.\",\"tint\":\"#59B0A0\"}]','2026-11-09 03:27:21');
/*!40000 ALTER TABLE `site_settings` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `email` varchar(191) NOT NULL,
  `name` varchar(191) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `role` varchar(50) NOT NULL DEFAULT 'admin',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_email_unique` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES
(1,'admin@aiforgoodjournalism.com','Editorial Admin','22b770f6f6260507b253cffbae65f40b:464b2f2bac25757933af02ce9bda0ca1f2701239459d92d899c1e4e768920041de52e087c86a41bad418ef33b9e5fdb6bd306fbbc1f7c2226daa8df395751102','admin','2026-11-09 03:27:21','2026-11-09 03:27:21');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Dumping routines for database 'good_ai_journalism'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*M!100616 SET NOTE_VERBOSITY=@OLD_NOTE_VERBOSITY */;

-- Dump completed on 2026-11-09 11:47:54
