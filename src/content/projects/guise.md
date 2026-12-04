---
title: "Guise: A non-detectable browser profile manager"
summary: "Each account gets its own isolated browser, identity, and proxy in this local-first desktop workspace. Record a browsing flow once, then replay it with human timing."
year: 2026
role: "Full-stack engineering"
client: "Personal"
sector: "Developer tools"
cover: "/images/projects/guise.webp"
coverAlt: "Guise desktop app showing three isolated browser profiles with proxy status and a New profile action."
preview:
  src: /guise-preview.mp4
  poster: /images/projects/guise-preview-poster.jpg
  alt: "Screen recording of Guise creating browser profiles and assigning proxies."
gallery:
  - src: /images/projects/guise-2.webp
    alt: Guise landing page with the headline Every account in one device and the profile grid.
stack:
  - Tauri
  - Rust
  - Next.js
  - FastAPI
  - SQLite
  - Playwright
highlights:
  - Each profile keeps its own browser storage, fingerprint, and proxy.
  - Record a browsing flow once, then replay it with human timing.
links:
  - label: Visit site
    href: "https://joinguise.vercel.app/"
isNew: false
order: 1
draft: false
---

Guise is a local-first browser profile manager for scraping and automation. Each profile has its own browser storage, stable fingerprint, and dedicated proxy. Accounts stay separate without a cloud seat.

## What it does

- Create profiles in bulk, group them, and reorder them.
- Choose an undetected Firefox or Chrome engine per profile.
- Keep fingerprints and locale consistent across restarts, and reset to a fresh identity when you need one.
- Assign named proxy groups, with credentials stored in Windows Credential Manager.
- Copy authenticated sessions between profiles instead of logging in everywhere.
- Record a browsing flow once, then replay it with human timing and pauses for input.

## How it runs

The desktop shell is Tauri and Rust. The interface is Next.js and React, backed by FastAPI and SQLite. Profiles, cookies, and automation runs stay on the machine, and the app works offline.

## Stack

Tauri, Rust, Next.js, React, TypeScript, Tailwind CSS, FastAPI, Python, SQLite, Camoufox, Playwright.

[Visit Guise](https://joinguise.vercel.app/)
