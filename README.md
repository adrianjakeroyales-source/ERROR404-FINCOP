# Financial Performance Analysis and Monitoring System for the Magarao Multi-Purpose Cooperative (MMPC)

Vite-based research prototype for MMPC.

Run: `npm install` then `npm run dev`. Open the local URL printed by Vite.

The notification bell opens the existing notifications dialog; its example notifications are demonstration content, not live alerts.

# FINCOOP MAGARAO — Vite Edition

This is a **Vite multi-page application** converted from the improved FINCOOP MAGARAO prototype. All existing HTML pages, CSS, and JavaScript are retained to preserve the prototype's behavior. **It does not use React**; Vite is the development server and production build tool.

## Requirements
- Node.js 20.19+ or 22.12+ recommended for current Vite releases (Vite 6 supports older Node versions as well).
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL shown in the terminal (usually http://localhost:5173).

## Build
```bash
npm run build
npm run preview
```
The `dist/` folder includes all HTML pages, styles, and JavaScript.

## Notes
- Login is a **demo**, not real authentication.
- The Financial Workspace uses browser localStorage; **do not enter real member or confidential cooperative data**.
- This is a research prototype, not a production-ready financial system.
- To convert the UI into React components would be a separate migration; Vite alone does not imply React.


## MMPC branding
The supplied official MMPC seal is included at `assets/mmpc-logo.jpg` and used on the login page, sidebar and favicon. Colors follow the seal’s green and golden-yellow palette.


## 2026 display fixes
Dashboard labels now show 2026; financial values are demonstration data and have not been recalculated. KPI cards wrap long amounts, financial ratios are compact, and income/expense bars fit their plot area. Run `npm install` then `npm run dev` from this directory.


FINCOP system logo is used across the login, sidebar, and favicon. The original official MMPC seal remains available in assets/mmpc-logo.jpg for reference.


Branding update: Both FINCOP and MMPC logo images removed from visible pages and favicon references. Titles and ERROR 404 credits retained.


## Research-aligned demo user
The research identifies MMPC Manager and Accounting Staff as intended system users; the Bookkeeper was the requirements respondent. The former hardcoded researcher/developer name in the interface has been replaced with **MMPC Manager** (a placeholder role-based demo profile), initials **MM**, and **Manager** in the header and profile menu. This does not implement secure authentication or establish the actual name of any MMPC employee. Real identity and permissions must come from authenticated accounts in a production backend.

## Research-grounded demo profile (2026)
The MMPC Permission Letter identifies **Ms. Doris Y. Sena** as **Manager**. The header and profile now display her name, initials DS and role Manager. The research does not provide her personal login credentials, email address or phone number; the profile displays “Not provided in research” for those fields. This remains a demo UI, not an authenticated user identity.


## Clean text-only branding update
The MMPC seal and decorative gold divider were removed from the top header. The sidebar remains text-only with the full Financial Performance Analysis & Monitoring System title.


## Enhanced Financial Performance Workspace
The `research-workspace.html` page now includes a responsive dashboard, monthly budget/actual chart, summary cards, indicators, and functional View/Edit/Delete actions. On first use it displays clearly marked fictional sample data. The Add Record form validates financial inputs and balance-sheet equality. Data remains in localStorage only and is not suitable for confidential or production financial records.


## Spacious Financial Performance Workspace update
The `research-workspace.html` page uses a stacked, full-width layout: summary cards, a wide financial records table, a large budget/actual chart, and a separate financial indicators section. It scrolls vertically and reflows for smaller screens. All other pages retain their original structure. Data is fictional demonstration data and browser-local only.


2026 dashboard-matched update: research-workspace.html now uses the existing dashboard topbar, footer, typography, neutral white KPI cards, table styling and stacked full-width sections. The financial record logic is unchanged. Demo data only; no secure backend.


## 2026 Unified Dashboard Design
All authenticated pages now load `dashboard-unified.css`, which applies the existing dashboard's card surfaces, typography, table styling, green palette, spacing and responsive behavior across the entire website. The login page retains its purpose-built login layout. Financial Workspace remains spacious and vertically scrollable. The underlying page scripts and data logic have not been replaced.

### Latest update — top search
The search field in the header has been made slightly wider and taller on all pages (up to 340px wide and 43px tall). Existing search behavior and responsive mobile visibility are unchanged.


Latest fix: preserves enlarged global search and ensures action icons are centered with flex alignment and fixed button dimensions.


## Financial Workspace header update
The Financial Workspace now displays FINANCIAL YEAR 2026, the workspace title, and a concise description matching the Dashboard style. The long demonstration notice and reconciliation explanation were removed from the visible workspace UI only.

**Important prototype limitation:** Financial records are stored in browser localStorage and are not securely stored in a cooperative database. Example figures are fictional; avoid entering confidential/member data. Calculations should be reconciled with official ledgers before operational use.

## Latest header update
Removed the oval border/background around the Doris Y. Sena profile in the top header across all pages. The circular DS avatar, name, Manager role and click-to-open profile menu remain.


Login visual update: the uploaded FINCOP emblem appears in the left login panel with the tagline “Empowering Financial Transparency and Cooperative Growth”. The sign-in form remains unchanged. New files: assets/fincop-login-emblem.png, login-logo-panel.css.


## Login UI update (November 2026)
The login page uses `login-refined.css` for larger, responsive controls, removes the demo-label text, and retains the FINCOP emblem and tagline. Authentication is still the original frontend-only sessionStorage mechanism and is not secure production authentication; the password reset action requires a backend.


Expense Review now uses Dashboard-style three-column KPI cards and a matching responsive expense table. Existing records and Review actions remain available.


## Settings dashboard alignment
The Settings page now uses the same KPI summary-card grid as the Dashboard, consistent green/white card styling, navigation and typography. General, Financial, Notifications, Security, and Data Management panels retain their previous behavior. Settings are browser-local; real account security and server synchronization require a backend.


## Financial records
Some initial financial records are illustrative and are not verified MMPC accounting records. Replace or validate them before official reporting. Currency settings change display symbols, not exchange-rate values. The financial-year preference changes the year label, but does not filter or recalculate underlying financial records.


## All 11 pages: consistent dashboard headers
Each sidebar page now uses its own purpose-based heading in both the topbar and main content, with a consistent Dashboard-derived title, subtitle, spacing, and color treatment. Existing page-specific features and popups are retained. Styles are in `fincop-all-pages-dashboard.css`.

## Dynamic cooperative header
The top header displays the cooperative name saved in Settings > General Settings. Changes apply immediately on save and persist in localStorage across pages and reloads in the same browser. Main page headings and account identity remain unchanged.


## Polished UI update (Nov 2026)
Refined Add/Edit User, Engagement Plan, Financial Report Preview, ratio/detail and Expense Review interfaces with consistent visual language, accessible focus states, mobile-friendly modal layouts, polished action buttons and modal background blur. Fixed user contact number not being restored/saved. Added Escape/backdrop close behavior for standard dialogs. Local storage is browser-local and report figures require verification.


## 2026 Modern Controls Update
All 13 HTML pages load `fincop-modern-controls.css` and `fincop-modern-controls.js`. Search fields have search/clear icons, buttons have hover/focus effects, and existing CSV exports remain functional. Other export formats are not advertised without implementations. Ratio modal header divider styling is suppressed for matching selectors.


Latest fixes: removed the horizontal divider below all ratio analysis modal headers and standardized search focus colors to FINCOP green (#087348) across all HTML pages.

## Account Requests (browser-local preview)
Open `index.html` and submit Create Account, then visit `user-management.html` in the same browser/site storage. The new Account Requests panel supports Pending Requests, Approve, Reject, role assignment and Review History. Approvals add an **Inactive** record to the local User Management list, not a usable login. Passwords are not saved. This is a prototype only, not secure authentication or a multi-device workflow. For real registration, administrator authorization and activation, integrate a server-side authentication provider and database.


System Users: Delete button with confirmation and last-active-administrator protection. Browser-local demo only: signed-in identity and admin-only access cannot be securely enforced without backend authentication.

## Create Account: Role / Position
The registration form includes a required free-text Role / Position field (no dropdown or example helper text). The submitted value is displayed in User Management > Account Requests as the requested position; it does not grant permissions. Administrators choose an actual system access role during review. Browser-local prototype only.
