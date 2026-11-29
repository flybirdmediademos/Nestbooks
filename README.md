# Nest Books

> Built for Indian Businesses: GST Billing, Invoicing, Inventory, Ledgers & Accounting.  
> Standardized Fly Bird Media Architecture for Hostinger PHP + MySQL.

---

## 1. Project Overview
Nest Books is a web application designed to handle GST billing, stock management, double-entry bookkeeping, debit/credit notes, and tax compliance for Indian businesses.

* **Platform:** Hostinger PHP + MySQL
* **Repository:** `https://github.com/flybirdmediademos/Nestbooks.git`
* **Live Domain:** `https://nestbooks.in` (Configured in `.env`)

---

## 2. Local Development

### Prerequisites
* PHP 8.1+ or higher
* MySQL 8.0+ / MariaDB (e.g. XAMPP, Laragon, or standalone MySQL)

### Setup Steps
1. **Configure Environment:**
   Copy `.env.example` to `.env` (if not already done):
   ```bash
   cp .env.example .env
   ```
   Set your local database credentials in `.env`:
   ```ini
   APP_ENV=local
   LIVE_DOMAIN=https://nestbooks.in
   DB_HOST=localhost
   DB_NAME=nestbooks
   DB_USER=root
   DB_PASS=
   ```

2. **Run Migrations (MySQL):**
   Import the schema into your local database:
   ```bash
   mysql -u root -p nestbooks < database/migrations/001_initial_schema.sql
   mysql -u root -p nestbooks < database/seed.sql
   ```

3. **Start Local PHP Server:**
   ```bash
   php -S localhost:8000
   ```
   Visit `http://localhost:8000` in your browser.

---

## 3. Deployment Workflow

We strictly deploy using Git (No FTP):

* **Staging Environment (`dev` branch):**
  * Push to `dev` branch to test new features.
  * Staging is automatically protected with `X-Robots-Tag: noindex, nofollow`.
  * Analytics / GTM tracking is completely disabled on staging.

* **Live / Production Environment (`main` branch):**
  * Once tested and verified on `dev`, merge `dev` into `main`.
  * Hostinger Git Auto-deployment deploys `main` to the live site.
  * Search engine indexing and GTM tracking become active.

---

## 4. Key Rules for Contributors
Please consult [AGENTS.md](AGENTS.md) for full guidelines on SEO, security, migrations, and performance.
