/* ============================================================
   GEO SOLUTIONS - api.js  (DRAFT — not loaded yet, do not use
   for the HOD demo)

   What this is:
   The small file from step 2 of the connection plan
   (workspace/goals/geo-solutions-fyp/files/
   frontend-backend-connection-plan.md). It translates between
   the frontend's shape (names as plain text, localStorage)
   and the Django API's shape (links as ids, snake_case names).

   What it is NOT:
   - It is NOT referenced in index.html yet, so the frontend
     still runs on localStorage exactly as before.
   - It does NOT change script.js or the backend.
   - It does NOT add DELETE — the API has no DELETE route yet,
     so deletes stay local-only for now.

   To use it after the HOD meeting (your choice):
   1. Run the backend: python manage.py runserver
   2. Add this line in index.html, just BEFORE script.js:
        <script src="api.js"></script>
   3. In script.js, call loadFromApi() once at start; if it
      returns null (server off), keep using localStorage data.
   4. Wire one module first — Customers — then the rest.

   Tested 2026-12-05 in a throwaway copy of the backend:
   - POST with a plain name ("customer": "Ahmed Raza") fails
     with a 500 ValueError; POST with "customer_id": 1 works
     (201). Same for quotations: "material": 1 fails,
     "material_id": 1 works (201, total Rs 16,000 for
     100 sq.ft. x Rs 150 + Rs 1,000 labour — formula matches).
   - GET /api/projects/ returns the worker as
     {"id": 1, "name": "Bilal Hussain (Site Supervisor)"} —
     the role is inside the name. So this file never trusts
     that name string; it looks the worker up by id in the
     employees list, where the name is plain "Bilal Hussain".
   ============================================================ */

// Where the Django API lives. Change the port if yours differs.
var API_BASE = "http://127.0.0.1:8000/api/";

// One API address per table. "inventory" in the API is the
// Material table in the backend.
var API_TABLES = {
  customers: "customers",
  projects: "projects",
  quotations: "quotations",
  inventory: "inventory",
  employees: "employees",
  expenses: "expenses",
  payments: "payments",
  warranties: "warranties"
};

// ---------- SMALL HELPERS ----------

// Find one row in a list by its plain name (or title).
function findByName(list, name) {
  for (var i = 0; i < list.length; i++) {
    if (list[i].name === name || list[i].title === name) return list[i];
  }
  return null;
}

// Find one row in a list by its id.
function findById(list, id) {
  for (var i = 0; i < list.length; i++) {
    if (list[i].id === id) return list[i];
  }
  return null;
}

// Turn an API link like {"id": 1, "name": "Ahmed Raza"} into the
// plain name the frontend shows. We look it up by id first —
// that is the only safe way for a worker, whose API name
// carries the role in brackets, e.g. "Bilal Hussain
// (Site Supervisor)". If the id is not found, fall back to
// the name with any " (…)" ending removed.
function linkName(link, list) {
  if (!link) return "";
  if (typeof link === "string") return link;
  if (list) {
    var found = findById(list, link.id);
    if (found) return found.name || found.title || "";
  }
  return String(link.name || "").replace(/ \(.*\)$/, "");
}

// ---------- API -> FRONTEND ----------
// Turn one API row into the shape script.js already uses.

function toFrontend(table, row, all) {
  if (table === "customers") {
    return { id: row.id, name: row.name, phone: row.phone,
      email: row.email, address: row.address,
      request: row.service_request };
  }
  if (table === "projects") {
    return { id: row.id, title: row.title,
      customer: linkName(row.customer, all.customers),
      site: row.site_address,
      worker: linkName(row.worker, all.employees),
      status: row.status, progress: row.progress, notes: row.notes };
  }
  if (table === "quotations") {
    return { id: row.id,
      customer: linkName(row.customer, all.customers),
      project: linkName(row.project, all.projects),
      area: row.area_sqft,
      material: linkName(row.material, all.inventory),
      materialCost: row.material_cost, labour: row.labour_cost,
      total: row.total, status: row.status };
  }
  if (table === "inventory") {
    return { id: row.id, name: row.name, category: row.category,
      stock: row.stock, minStock: row.min_stock,
      unit: row.unit, rate: row.rate };
  }
  if (table === "employees") {
    return { id: row.id, name: row.name, role: row.role,
      phone: row.phone, salary: row.salary,
      task: row.assigned_task, attendance: row.attendance };
  }
  if (table === "expenses") {
    return { id: row.id,
      project: linkName(row.project, all.projects),
      type: row.type, amount: row.amount,
      date: row.date, note: row.note };
  }
  if (table === "payments") {
    return { id: row.id,
      project: linkName(row.project, all.projects),
      amount: row.amount, date: row.date, note: row.note };
  }
  if (table === "warranties") {
    return { id: row.id,
      project: linkName(row.project, all.projects),
      customer: linkName(row.customer, all.customers),
      type: row.type, start: row.start_date,
      years: row.duration_years, expiry: row.expiry_date,
      notes: row.notes };
  }
  return row;
}

// ---------- FRONTEND -> API ----------
// Turn one frontend row into the shape the API accepts.
// Links become *_id numbers, looked up by name/title.
// Never send id, total, materialCost or expiry — the
// backend calculates those itself, and sending them
// makes objects.create() fail.

function toApi(table, row, all) {
  var customer = row.customer ? findByName(all.customers, row.customer) : null;
  var project = row.project ? findByName(all.projects, row.project) : null;
  if (table === "customers") {
    return { name: row.name, phone: row.phone, email: row.email,
      address: row.address, service_request: row.request };
  }
  if (table === "projects") {
    var worker = row.worker
      ? findByName(all.employees, String(row.worker).replace(/ \(.*\)$/, ""))
      : null;
    var out = { title: row.title, customer_id: customer ? customer.id : null,
      site_address: row.site, status: row.status,
      progress: row.progress, notes: row.notes };
    if (worker) out.worker_id = worker.id;
    return out;
  }
  if (table === "quotations") {
    var material = row.material ? findByName(all.inventory, row.material) : null;
    var q = { customer_id: customer ? customer.id : null,
      project_id: project ? project.id : null,
      area_sqft: row.area, labour_cost: row.labour,
      status: row.status };
    if (material) q.material_id = material.id;
    return q;
  }
  if (table === "inventory") {
    return { name: row.name, category: row.category, stock: row.stock,
      min_stock: row.minStock, unit: row.unit, rate: row.rate };
  }
  if (table === "employees") {
    return { name: row.name, role: row.role, phone: row.phone,
      salary: row.salary, assigned_task: row.task,
      attendance: row.attendance };
  }
  if (table === "expenses") {
    return { project_id: project ? project.id : null, type: row.type,
      amount: row.amount, date: row.date, note: row.note };
  }
  if (table === "payments") {
    return { project_id: project ? project.id : null,
      amount: row.amount, date: row.date, note: row.note };
  }
  if (table === "warranties") {
    return { project_id: project ? project.id : null,
      customer_id: customer ? customer.id : null,
      type: row.type, start_date: row.start,
      duration_years: row.years, notes: row.notes };
  }
  return row;
}

// ---------- LOAD ALL (GET) ----------
// Fetch every table and return data in the frontend's shape
// (the same shape as sampleData in script.js).
// Returns null if the server is off or answers badly —
// the caller should then keep the localStorage data, so
// the page never goes blank.

async function loadFromApi() {
  try {
    var raw = {};
    var names = Object.keys(API_TABLES);
    for (var i = 0; i < names.length; i++) {
      var res = await fetch(API_BASE + API_TABLES[names[i]] + "/");
      if (!res.ok) return null;
      raw[names[i]] = await res.json();
    }
    var all = {};
    var order = ["customers", "employees", "inventory", "projects",
      "quotations", "expenses", "payments", "warranties"];
    for (var j = 0; j < order.length; j++) {
      var table = order[j];
      all[table] = raw[table].map(function (row) {
        return toFrontend(table, row, all);
      });
    }
    return all;
  } catch (e) {
    return null; // Server off — keep local data.
  }
}

// ---------- SAVE ONE (POST) ----------
// Save one new frontend row to the API and return the saved
// row in frontend shape (with its new id). Throws if the
// server answers with an error — the caller should keep
// the row in localStorage instead.

async function saveOne(table, row, all) {
  var res = await fetch(API_BASE + API_TABLES[table] + "/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(toApi(table, row, all))
  });
  if (!res.ok) throw new Error("API " + res.status + " saving " + table);
  return toFrontend(table, await res.json(), all);
}

// ---------- DELETE ----------
// Not available yet: the API has only GET + POST, no DELETE
// route, so a delete cannot reach the server. Keep deletes
// local-only (as script.js does now) until a DELETE view
// is added to the backend. This function is here only so
// nobody wires a delete up by mistake.
function deleteFromApi(table, id) {
  throw new Error("No DELETE route in the API yet — delete stays local-only.");
}

// Keep the functions usable in a plain Node test without
// changing how they work in the browser.
if (typeof module !== "undefined" && module.exports) {
  module.exports = { API_BASE: API_BASE, API_TABLES: API_TABLES,
    findByName: findByName, findById: findById,
    linkName: linkName, toFrontend: toFrontend, toApi: toApi,
    loadFromApi: loadFromApi, saveOne: saveOne,
    deleteFromApi: deleteFromApi };
}
