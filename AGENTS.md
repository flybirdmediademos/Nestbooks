# AI & Developer Rules for Nest Books (Fly Bird Media)

All AI agents, developers, and contributors working on this project must strictly adhere to the following rules:

---

### 1. Deployment & Version Control
* **Git-Only Deployment:** Deploy code exclusively via Git.
  * `dev` branch = Staging environment
  * `main` branch = Live / Production environment
* **Zero FTP Policy:** Never use FTP/SFTP to deploy, edit, or upload files directly to any server.

---

### 2. Security & Data Protection
* **Never Commit Secrets:** Passwords, API keys, database credentials, and `.env` must NEVER be committed to Git.
* **Keep Databases Private:** Never commit database dumps, live data files, or SQLite/MySQL dumps (`*.db`, `*.sqlite`, `*.sql` outside `database/migrations/` and `database/seed.sql`).
* **Customer Uploads:** User-uploaded invoices, receipts, logos, or media belong in `uploads/` and are strictly ignored by `.gitignore`.

---

### 3. SEO & Page Architecture Foundation
* Every new public page must include:
  * Unique `<title>` tag
  * Unique `<meta name="description">`
  * Canonical link tag pointing explicitly to `LIVE_DOMAIN`
  * Exactly one `<h1>` tag representing the page topic
  * Accessible `alt` text and explicit `width`/`height` on all `<img>` tags for CLS prevention
  * Relevant JSON-LD structured data (LocalBusiness, Organization, Product, FAQ, or BreadcrumbList)
* Automatically register all new permanent pages in `sitemap.php` / `sitemap.xml`.
* **Zero Broken Links:** Never alter or remove an existing URL without putting a 301 redirect in `.htaccess`.

---

### 4. Environments & Crawlers
* **Staging Must Never Be Indexed:** Staging, local, or preview environments must ALWAYS send `X-Robots-Tag: noindex, nofollow` headers and render `<meta name="robots" content="noindex, nofollow">`.
* **Never use robots.txt Disallow for staging:** Search engines can still index URLs blocked by robots.txt if linked externally; only `noindex` headers/tags guarantee prevention.
* **Production Tracking Only:** Google Tag Manager (GTM) and analytics scripts must strictly load ONLY when `APP_ENV === 'production'` and `GTM_ID` is set. Never trigger tracking on staging or localhost.

---

### 5. Database Evolutions
* Schema modifications must be written as sequential, numbered migration scripts under `database/migrations/` (e.g., `002_add_customer_gst_type.sql`).
* Never run manual ad-hoc SQL changes on production without a corresponding migration script.

---

### 6. Media & Asset Performance
* Convert all visual assets to modern, compressed formats (preferably **WebP** or **AVIF**).
* Target image sizes under **~200 KB** to maintain fast load times on mobile devices.
