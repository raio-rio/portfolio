---
title: "Jobber: Opportunity-intelligence for remote jobs"
summary: "Finds live remote jobs, filters mismatches deterministically, and ranks fit from 0 to 100. Each score comes with an AI explanation, and every model call goes into a cost ledger."
year: 2026
role: "Full-stack engineering, AI"
client: "Personal"
sector: "AI tools"
cover: "/images/projects/jobber.webp"
coverAlt: "Jobber opportunity board with remote job cards ranked by confidence, score, and fit."
gallery:
  - src: /images/projects/jobber-2.webp
    alt: Close view of Jobber's ranked job cards with confidence labels and fit reasons.
stack:
  - Next.js
  - TypeScript
  - FastAPI
  - Supabase
  - TypeSafe
  - Jev
highlights:
  - Pulls from four live job sources and filters mismatches deterministically.
  - Ranks fit from 0 to 100 with explainable AI and a full cost ledger.
isNew: false
order: 2
draft: true
---

Jobber is a board for remote jobs that are worth reading. It pulls live job listings, removes clear mismatches deterministically, and ranks the rest from 0 to 100. The scores come with AI explanations, and a full ledger tracks the cost of each model call.

## What it does

- Pulls from four live job sources.
- Applies deterministic filters for location, arrangement, and stale listings.
- Ranks fit with TypeSafe AI judgments that show their reasoning.
- Keeps an auditable ledger of model calls and cost.
- Sorts the board by opportunity score.

## Stack

Next.js 16, React 19, TypeScript, Tailwind CSS, FastAPI, Supabase Postgres, Treg API, TypeSafe, Jev AI Model, Docker Compose.
