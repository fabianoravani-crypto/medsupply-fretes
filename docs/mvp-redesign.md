# MedSupply Fretes - MVP Redesign

## Understanding Summary

- Rebuild the current MedSupply freight/CTe audit app while preserving the domain and intent already implemented.
- Use `Conferencia de Fretes v2.xlsx`, sheet `BD`, as the source for the main form and database table.
- Ignore the unnamed spreadsheet columns `L` and `U`.
- Prepare the project for a new free Supabase database with SQL schema, environment variables, and deployment instructions.
- Use temporary demo login in the MVP to validate screens and permissions before Supabase Auth.
- Support three roles: read, write, and power user.
- Use the spreadsheet as a one-time initial import source for Supabase.
- Provide screens for login, freight records/forms, indicators, users, and settings.

## Assumptions

- Target scale: up to 20 users and up to 100,000 freight records.
- The MVP may handle real operational data, so public exposure should be avoided and the design should prepare for Supabase Auth/RLS.
- The app is expected to support daily operational use with maintainable structure.
- Tables and UI should support filtering and pagination rather than loading all records at once.
- Deployment target recommendation is Vercel for the Vite/React frontend.
- Power BI will connect to Supabase later for reporting.

## Decisions

- Adopt a modular operational MVP approach.
- Keep React/Vite as the frontend stack.
- Prepare Supabase through `schema.sql` and `.env.example`, without automating project creation.
- Use demo login temporarily.
- Define roles:
  - `read`: view indicators and records.
  - `write`: view, create, and edit records.
  - `power`: manage everything, including demo users.
- Model the main table from the spreadsheet `BD` sheet.
- Ignore unnamed columns `L` and `U`.
- Treat spreadsheet import as a one-time initial database load.
- Build the freight form for both manual creation and operational conference, with initial focus on imported records.
- Use Vercel as the recommended deployment path.

## Data Model

### `freight_records`

Fields from the spreadsheet:

- `date`
- `partner_code`
- `partner_name`
- `invoice_number`
- `company`
- `carrier`
- `direction`
- `invoice_value`
- `quote_value`
- `quote_number`
- `fob_freight_included`
- `weight`
- `volumes`
- `quote_owner`
- `pickup_date`
- `pickup_status`
- `delivery_forecast`
- `delivery_date`
- `result`
- `delivery_status`
- `delay_days`
- `cte_number`
- `cte_value`
- `conference_status`
- `conference_percent`
- `difference_value`
- `divergence_resolved`
- `notes`

Technical fields:

- `id`
- `created_at`
- `updated_at`
- `created_by`
- `updated_by`

### `demo_users`

- `id`
- `name`
- `email`
- `role`
- `active`
- `created_at`

Allowed roles:

- `read`
- `write`
- `power`

## Screens

### Login

Temporary demo login with predefined users and roles. This is not the final security model.

### Dashboard

Initial indicators:

- total records
- total invoice value
- total CTe value
- total difference
- divergence percentage
- delayed deliveries
- resolved divergences
- carrier ranking

### Freight Records

Records list with search, filters, pagination, and a form organized by:

- invoice and partner data
- transport and quote
- pickup and delivery
- financial conference
- resolution and notes

Permissions:

- `read`: view only.
- `write`: create and edit.
- `power`: full management.

### Users

Only `power` users can access. Supports creating, editing, activating, deactivating, and assigning roles for demo users.

### Settings

Shows Supabase connection status, required environment variables, deployment notes, and future Power BI connection guidance.

## Validation Rules

- Required fields: partner, invoice number, carrier, and direction.
- Monetary fields should accept decimal numbers.
- Date fields should be stored as real dates.
- `difference_value` may be calculated from `cte_value - quote_value`.
- `conference_percent` may be calculated from difference over quote value.
- `delay_days` may be calculated when delivery forecast and delivery date exist.
- Calculated fields may remain editable in the MVP to preserve manual adjustments from the spreadsheet.

## Risks

- Demo login is not adequate final security for real data.
- Supabase Auth and RLS should be implemented before broad production use.
- Excel import in the browser is out of scope for this MVP; initial import should happen through Supabase CSV import.
- Power BI connectivity depends on the connection method configured in Power BI.

## Implementation Plan

1. Create project structure for pages, components, data, and utilities.
2. Replace the large single-file app with modular React screens.
3. Implement demo session and role-based navigation.
4. Implement dashboard indicators from shared freight data.
5. Implement records table, filters, pagination, and freight form.
6. Implement demo user management for power users.
7. Add Supabase schema and environment template.
8. Add spreadsheet import/deploy documentation.
9. Run lint/build and start the local dev server for review.
