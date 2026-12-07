# Geo Solutions — Smart Waterproofing Management System

Frontend for the FYP project **Geo Solutions Smart Waterproofing Management System**.
Plain HTML, CSS and JavaScript only — no frameworks, no build tools, no npm.

## How to run it

### Option 1 — Double-click (easiest)
1. Open this folder in **VS Code**.
2. Double-click `index.html` — it opens in your browser.

### Option 2 — VS Code Live Server (recommended for demos)
1. Open this folder in **VS Code**.
2. Install the **Live Server** extension (by Ritwick Dey) if you do not have it.
3. Right-click `index.html` → **Open with Live Server**.

### Option 3 — Python (quick check)
```bash
cd geo-solutions-frontend
python3 -m http.server 8000
```
Then open http://localhost:8000 in your browser.

## File structure

| File | What it does |
|---|---|
| `index.html` | The whole website: sidebar menu + Dashboard + one section for each of the 8 modules. |
| `style.css` | The only stylesheet. Blue/teal waterproofing theme, responsive (sidebar stacks on mobile). |
| `script.js` | All the logic: sample data, add/search/filter, quotation calculator, low-stock alerts, profit, warranty expiry, localStorage saving. |
| `README.md` | This file. |

## The 8 modules (from the FYP pager)

| Module | What this frontend does |
|---|---|
| **Admin Dashboard** | Stat cards (customers, active projects, low-stock count, total profit), low-stock alerts, warranties expiring soon, recent projects. |
| **Customer Panel** | Add customers (name, phone, email, address, service request). Search by name/phone/service. Delete a customer. |
| **Project Management** | Add projects (title, customer, site, worker, status, progress %, notes). Filter by status, search by title/site. |
| **Quotation Management** | Calculator: **Total = (Area × Material Rate) + Labour Cost**. Material rates come from Inventory. Save quotations (Approved / Pending). |
| **Inventory Management** | Add materials (chemicals, membranes, waterstoppers). **Low-stock alert** when stock < minimum stock, shown on Dashboard and Inventory. Search + category filter. |
| **Employee Management** | Add employees (role, phone, salary, assigned task, attendance today). Search by name/task. |
| **Expense & Profit Management** | Add expenses (material, labour, transport, tools) and payments per project. **Profit per project = Payments − Expenses.** |
| **Warranty Management** | Add warranties; expiry date is calculated from start date + duration. **Red = expired, Orange = expiring within 90 days, Green = active.** |

## Sample data

`script.js` starts with realistic sample data (4 customers, 4 projects, 2 quotations,
5 materials, 4 employees, expenses, payments, 4 warranties), so every page looks
alive on first open. Anything you add or delete is saved in the browser
(`localStorage`, key `geoSolutionsData`) and survives a reload. Use the
**“Reset sample data”** button in the sidebar to bring the original samples back.

> No real company data is used. All names, phone numbers and amounts are made-up samples.

## How each form maps to a future Django model / API

When you build the Django backend later, replace the `localStorage` save/load in
`script.js` with `fetch()` calls. One Django model per table, roughly:

| Frontend form / table | Django model (suggested) | Key fields |
|---|---|---|
| Customers | `Customer` | name, phone, email, address, service_request |
| Projects | `Project` | title, customer (ForeignKey), site_address, worker (ForeignKey to Employee), status, progress, notes |
| Quotations | `Quotation` | customer, project, area_sqft, material (ForeignKey to Inventory), material_cost, labour_cost, total, status |
| Inventory | `Material` / `Inventory` | name, category, stock, min_stock, unit, rate |
| Employees | `Employee` | name, role, phone, salary, assigned_task, attendance |
| Expenses | `Expense` | project (ForeignKey), type, amount, date, note |
| Payments | `Payment` | project (ForeignKey), amount, date, note |
| Warranties | `Warranty` | project, customer, type, start_date, duration_years, expiry_date, notes |

Suggested API endpoints (Django REST Framework or plain Django views):

```
GET    /api/customers/      POST /api/customers/
GET    /api/projects/       POST /api/projects/
GET    /api/quotations/     POST /api/quotations/
GET    /api/inventory/      POST /api/inventory/
GET    /api/employees/      POST /api/employees/
GET    /api/expenses/       POST /api/expenses/
GET    /api/payments/       POST /api/payments/
GET    /api/warranties/     POST /api/warranties/
```

Calculated values to keep in the backend later: quotation total
(`area × rate + labour`), profit per project (`payments − expenses`), and
warranty expiry (`start_date + duration_years`). The frontend already does
these calculations — copy the same formulas into the Django models/views.

## Notes for the FYP report

- **Frontend:** HTML, CSS, JavaScript (this folder).
- **Backend (planned):** Python / Django.
- **Database (planned):** MySQL.
- **Tools:** Visual Studio Code.
- **Phasing (from the pager):** Core first — Customer, Project, Quotation,
  Inventory, Expense & Profit, Admin Dashboard — then Employee and Warranty.
