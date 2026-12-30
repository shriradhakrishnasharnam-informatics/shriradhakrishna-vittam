<p align="center">
  <img src="./assets/icons/shriradhakrishna-vittam-logo.svg" width="144" height="144" alt="Shriradhakrishna Vittam" />
</p>

# Shriradhakrishna Vittam | श्रीराधाकृष्ण वित्तम्

**100% Offline-First, Trilingual Personal Finance, Portfolio & Family Wealth Legacy PWA**

[![Live Application](https://img.shields.io/badge/Live_App-GitHub_Pages-B84315?style=for-the-badge)](https://shriradhakrishnasharnam-informatics.github.io/shriradhakrishna-vittam/)
[![License: GNU AGPLv3](https://img.shields.io/badge/License-GNU_AGPLv3-1F3552?style=for-the-badge)](./LICENSE)
[![Architecture: Offline First](https://img.shields.io/badge/PWA-100%25_Offline-0E6B4D?style=for-the-badge)](#privacy--zero-server-pledge)
[![Languages](https://img.shields.io/badge/UI-हिन्दी_%7C_English_%7C_संस्कृतम्-8A6112?style=for-the-badge)](#trilingual-interface)

**Live Application:** <https://shriradhakrishnasharnam-informatics.github.io/shriradhakrishna-vittam/>

---

## Executive Overview

**Shriradhakrishna Vittam** is an open-source, zero-backend, offline-first Progressive Web App built for disciplined Indian personal finance, multi-asset portfolio accounting, and orderly family wealth transmission. It operates completely inside your browser using local **IndexedDB (`SRK_Vittam_DB`)** — with zero ads, zero trackers, zero login walls, and zero cloud transmission of financial data.

---

## Key Modules (All 8 Tabs)

1. **Master Net Worth Dashboard:** Live KPI cards (**Total Assets**, **Total Liabilities**, **True Net Worth**, **Monthly Savings Rate**, **Emergency Fund Runway**), interactive pure-SVG Donut Chart & breakdown table across all **8 asset classes**, inline Physical/Custom Assets manager, and a blank Account Holder & Nominee Profile Card.
2. **Daily Cashflow, Expense & Budget Manager:** Quick-add Income / Expense / Investment-SIP entries, monthly category budget limits with **Safe / 80%+ / Over** utilization bars, searchable & filterable ledger, and 1-tap CSV export.
3. **Banking, PPF, FDs & Liabilities Register:** Unlimited bank/PPF (15-year lock-in)/FD/RD account cards with maturity-date alerts, plus a Liabilities & Loans register automatically deducted from True Net Worth.
4. **Government Securities, RBI Retail Direct & Retirement:** RDG Account register for SGBs (grams & 2.5% semi-annual coupon notes), FRSB, G-Secs/T-Bills/SDL, Post Office schemes (NSC/KVP/SSY), and NPS Tier I/II + EPF/VPF breakdown.
5. **Mutual Funds, Indian Equities & Global / GIFT City Portfolios:** Direct/SOA Mutual Fund folios (CAMS/KFintech/MFCentral, DigiLocker toggle, Ethical/Strategy tags), auto-synced Indian Demat stocks with live P&L & Return %, and International/GIFT City holdings supporting fractional shares & a live **Master USD → INR Exchange Rate** that updates the entire app instantly.
6. **Digital Wallets, Insurance Vault & Offline Calculators:** Track PayPal, Stripe, UPI Lite, Digital Rupee (e₹ CBDC), and direct-bank UPI apps (with double-count protection), Term & Health Insurance vault, and **5 instant offline Indian calculators**: SIP / Step-Up SIP, PPF 15-Year, FD / RD Maturity, Loan EMI, and Emergency Fund Target.
7. **Family Legacy Dossier, Nominee Claim Guide & Recovery Hints:** Physical & digital Document Storage Map, **trilingual 7-card Official Indian Nominee Claim Guide**, quarterly **Record Snapshot** log with pure-SVG Net Worth Growth trend chart, and a Credential Hint Matrix with live plain-PIN/OTP warning checks.
8. **A4 Print-Ready Family Legacy Dossier & Encrypted Backup Center:** 1-tap portrait A4 printable PDF dossier (`@media print`, zero clipping), **AES-256-GCM + PBKDF2** optional local vault passphrase lock, encrypted `.vittam.json` backup export/import, plain JSON & CSV exports, Grayscale High-Contrast preview toggle, and opt-in **Load Demo Data / Clear All Data** controls.

---

## Trilingual Interface

Every label, heading, button, tab, chart legend, date, weekday, calculator, and nominee claim guide switches instantly via a persistent 1-tap top-bar selector:

- **हिन्दी (Hindi)**
- **English**
- **संस्कृतम् (Classical Sanskrit — Devanagari)**

---

## Privacy & Zero-Server Pledge

- **100% Local Storage:** All financial records stay strictly in your device's IndexedDB (`SRK_Vittam_DB`). Nothing is uploaded to any server.
- **Zero Telemetry & Zero Ads:** No analytics scripts, no cookies, no SMS scraping, no mandatory accounts.
- **Optional Local Encryption:** Protect local access and export portable `.vittam.json` archives encrypted via browser-native **Web Crypto API (AES-256-GCM + PBKDF2-SHA256, 150,000 iterations)**.
- **Safety Reminder:** Never store ATM PINs, UPI PINs, OTPs, CVVs, or full banking passwords anywhere in the app. Use the Hint Matrix strictly for safe memory clues.
- **Privacy Eye & Grayscale Readiness:** Mask all currency figures (`₹ ••••••`) in one tap for public viewing. High-contrast Light & Dark themes remain legible in Grayscale display mode (`▲`/`▼` indicators and explicit status badges).

---

## A4 Printable Family Legacy Dossier Guide

1. Fill your **Account Holder & Nominee Profile** (Tab 1), account registers (Tabs 3–6), **Document Storage Map**, and optional **Recovery Hints** (Tab 7).
2. Open **A4 Dossier & Backup** (Tab 8), customize your Family Guidance Note (or click **Insert Default Family Note**), and choose whether to include the Claim Guide, Hint Matrix, or recent transactions.
3. Click **Print / Save A4 PDF** (`Ctrl+P` / `Cmd+P`) and select **Save as PDF** with A4 portrait paper size. Sign, date, and place the printed copy inside your family locker alongside your key documents.

---

## Local Development

No build step or package manager is required:

```bash
git clone https://github.com/Shriradhakrishnasharnam-Informatics/shriradhakrishna-vittam.git
cd shriradhakrishna-vittam
python3 -m http.server 8000
```

Open `http://localhost:8000` in any modern browser. To install as an offline PWA, open the live GitHub Pages URL and select **Install App** or **Add to Home Screen**.

---

## Legal, Licensing & Attribution

- **Open-Source License:** GNU Affero General Public License v3.0 or later — see [`LICENSE`](./LICENSE).
- **Trademark & Commercial Dual-Licensing Notice:** AGPLv3 Section 7(e) brand reservations — see [`NOTICE.md`](./NOTICE.md) and [`NOTICE`](./NOTICE).
- **Contributor License Agreement (CLA):** All contributions are governed by [`CLA.md`](https://github.com/Shriradhakrishnasharnam-Informatics/.github).

**Disclaimer:** Shriradhakrishna Vittam is an independent personal record-keeping and educational calculation utility. It does not constitute regulated financial, investment, legal, or tax advice. Always maintain offline backups of your records.

---

- A Shriradhakrishnasharnam Informatics Initiative
- श्रीराधाकृष्णशरणम् इन्फॉर्मेटिक्स का एक उपक्रम
- श्रीराधाकृष्णशरणम् इन्फॉर्मेटिक्स इत्यस्य उपक्रमः
- Official Portal: <https://shriradhakrishnasharnam-informatics.github.io/>

---

## Enterprise Adoption, Commercial Licensing & Custom Engineering

Using this project in a commercial product, private enterprise environment, or need custom automation or features built around it?

**Shriradhakrishnasharnam Informatics** provides **Commercial Dual-Licensing (AGPLv3 copyleft waivers)**, white-label deployments, private AI workflow automation, and dedicated engineering support.

- **[Book a 15-Min Discovery Call](https://cal.com/shriradhakrishnasharnam/15min)** — Fastest path to scope licensing, pilots, or custom builds
- **[Commercial License Terms](https://github.com/shriradhakrishnasharnam-informatics/.github/blob/main/COMMERCIAL-LICENSE.md)** — Proprietary, SaaS & OEM dual-licensing details
- **[Custom Engineering & Services](https://shriradhakrishnasharnam-informatics.github.io/#work-with-us)** — 7-day audits, 14-day sprints & enterprise engineering
- **[Direct Commercial Inquiry](mailto:shriradhakrishnasharnamji@gmail.com?subject=Commercial%20Inquiry%20-%20shriradhakrishna-vittam)** — `shriradhakrishnasharnamji@gmail.com`

---

<div align="center">
  <picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/shriradhakrishnasharnam-informatics/.github/main/assets/shriradhakrishnasharnam-informatics-logo-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/shriradhakrishnasharnam-informatics/.github/main/assets/shriradhakrishnasharnam-informatics-logo-light.svg" />
  <img alt="Shriradhakrishnasharnam Informatics" src="https://raw.githubusercontent.com/shriradhakrishnasharnam-informatics/.github/main/assets/shriradhakrishnasharnam-informatics-logo-light.svg" width="120" />
</picture>
  <p><strong>An Initiative of Shriradhakrishnasharnam Informatics — Shriradhakrishna Software Ecosystem</strong><br/>
  <span>श्रीराधाकृष्णशरणम् इन्फॉर्मेटिक्स का एक उपक्रम • श्रीराधाकृष्णशरणम् इन्फॉर्मेटिक्स इत्यस्य उपक्रमः</span><br/>
  <strong>Jai Shriradhakrishna • जय श्रीराधाकृष्णः</strong></p>
</div>
