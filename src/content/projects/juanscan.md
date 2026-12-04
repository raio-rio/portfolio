---
title: "Juan Scan: Android ID scanning for front desks"
summary: "An Android app for security desks, condos, events, and offices. Scan an ID with Google ML Kit on-device OCR, keep a clean visitor log, and skip handwriting at the front desk."
year: 2026
role: "Android engineering, design"
client: "Personal"
sector: "Security tools"
cover: "/images/projects/juanscan.webp"
coverAlt: "Juan Scan landing page for the Android ID scanner, with the headline scan ids, skip writing and a demo video showing an ID card and phone."
preview:
  src: /juanscan-intro.mp4
  poster: /images/projects/juanscan-preview-poster.jpg
  alt: "Animated Juan Scan demo showing an Android phone scanning an ID with on-device OCR and adding it to a timestamped visitor log."
  background: "#fafafa"
gallery:
  - src: /images/projects/juanscan-2.webp
    alt: "Juan Scan section showing manual logs break under pressure, with scan, extract, log, time, format, and flow feature cards."
  - src: /images/projects/juanscan-3.webp
    alt: "Juan Scan waitlist section with the headline every scan, a clean log and an email signup."
stack:
  - Android
  - Google ML Kit
  - React
  - Vite
  - Tailwind CSS
  - Framer Motion
highlights:
  - Runs on Android and reads IDs on-device with Google ML Kit OCR.
  - Turns each scan into a timestamped visitor entry with consistent fields.
  - Ships with a React landing page, animated demo, and prelaunch waitlist.
links:
  - label: Visit site
    href: "https://juan-scan-web.vercel.app/"
isNew: false
order: 2
draft: false
---

Juan Scan is an Android app for front desks. Point the phone at an ID, let Google ML Kit read the details on-device, and save a timestamped visitor entry without handwriting.

## What it does

- Scans IDs on Android with Google ML Kit OCR.
- Extracts the visitor details and timestamps each entry.
- Keeps the same fields across shifts and builds a clean visitor log.

## The page

The React landing page pairs an animated product demo with the problem: manual logs break under pressure. Six cards cover scan, extract, log, time, format, and flow, then the page closes on a prelaunch waitlist.

## Stack

Android, Google ML Kit, React, Vite, Tailwind CSS, Framer Motion.

[Visit Juan Scan](https://juan-scan-web.vercel.app/)
