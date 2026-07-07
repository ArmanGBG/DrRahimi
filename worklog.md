---
Task ID: 1
Agent: Main Agent
Task: Migrate DrRahimi Vite site to Next.js with SQLite, admin panel, and SEO

Work Log:
- Cloned source repo from https://github.com/ArmanGBG/DrRahimi
- Read all source files (8 sections, data files, CSS, Tailwind config)
- Found existing Next.js migration from previous session (Prisma schema, sections, API routes, admin panel)
- Applied user's new requirements:
  - Added admin panel link ("مدیریت") in Footer
  - Verified RTL layout and right-alignment for doctor credentials
  - Created individual blog post pages (/blog/[slug]) with SSR metadata and Schema Markup
  - Created individual gallery case pages (/gallery/[slug]) with SSR metadata
  - Fixed URL slug decoding issue (decodeURIComponent for Persian slugs)
  - Fixed fetchData hoisting error in admin dashboard
  - Added metadataBase to root layout for proper OG image resolution
  - Updated API routes to support ?all=true parameter for admin dashboard
  - Renamed image files with spaces to use hyphens
  - Updated DB records with corrected image paths
  - Seeded database with 3 blog posts and 9 gallery cases with full SEO data
  - Added 404 page in Persian
  - Reduced Prisma log level from 'query' to 'error' for memory efficiency

Stage Summary:
- All 8 sections migrated: Navbar, Hero, AboutDoctor, Services, Blog, Gallery, Installment, Footer
- Admin panel with login, CRUD for articles and cases, image upload, Gemini auto-parse
- Full SEO: SSR meta tags, Open Graph, Schema Markup (Physician, Article, MedicalBusiness), sitemap.xml, robots.txt
- SQLite database with Prisma ORM
- RTL layout with Vazirmatn font
- Admin credentials: admin / admin1234
- Blog posts have individual pages with dynamic metadata for SEO
- Gallery cases have individual pages with dynamic metadata
- Site verified via browser: all sections, colors, layout, admin page working correctly
