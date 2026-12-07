/* ============================================================
   GEO SOLUTIONS - Smart Waterproofing Management System
   Plain JavaScript only. No framework, no library.

   HOW TO READ THIS FILE (read it top to bottom):
   1. SAMPLE DATA - the starting records shown on first open.
   2. SAVE AND LOAD - how data is kept in the browser.
   3. SMALL HELPERS - tiny tools used by many functions.
   4. PAGE NAVIGATION - show one page, hide the others.
   5. DASHBOARD - the four number boxes at the top.
   6. ONE PART FOR EACH MODULE - Customers, Projects,
      Quotations, Inventory, Employees, Expenses, Warranties.
      Each part has the same pattern:
        render...()  = draw the table on the page
        delete...()  = remove one row after asking "are you sure?"
   7. DROPDOWN LISTS - fill the <select> boxes from the data.
   8. FORM HANDLERS - what happens when a form is submitted.
   9. START THE APP - the two lines at the very bottom run first.

   HOW TO REBUILD THIS WEBSITE FROM SCRATCH:
   1. Make index.html with a menu and one <section> per module.
      Give every table body and every input an id.
   2. Make style.css with simple rules for .sidebar, .box,
      .card, table, .btn and .badge. Link it in index.html.
   3. Make script.js like this file: sample data, then
      one small render function per table, then form handlers.
   4. Open index.html in the browser. That is all.
   ============================================================ */


// ============================================================
// 1. SAMPLE DATA
// These are made-up records, so the website looks alive
// on the first open. Press "Reset sample data" to bring them back.
// ============================================================

var sampleData = {
  customers: [
    { id: 1, name: "Ahmed Raza", phone: "0300-1234567", email: "ahmed@example.com", address: "House 12, Gulberg III, Lahore", request: "Roof waterproofing" },
    { id: 2, name: "Fatima Khan", phone: "0321-7654321", email: "fatima@example.com", address: "Street 5, DHA Phase 4, Lahore", request: "Basement waterproofing" },
    { id: 3, name: "Bilal Ahmed", phone: "0333-9876543", email: "bilal@example.com", address: "Flat 8, Model Town, Lahore", request: "Bathroom leakage repair" },
    { id: 4, name: "Ayesha Malik", phone: "0345-1122334", email: "ayesha@example.com", address: "House 45, Johar Town, Lahore", request: "Water tank waterproofing" }
  ],
  projects: [
    { id: 1, title: "Roof Waterproofing - Gulberg", customer: "Ahmed Raza", site: "House 12, Gulberg III, Lahore", worker: "Bilal Hussain", status: "In Progress", progress: 60, notes: "Photos saved in site folder" },
    { id: 2, title: "Basement Waterproofing - DHA", customer: "Fatima Khan", site: "Street 5, DHA Phase 4, Lahore", worker: "Usman Ali", status: "In Progress", progress: 35, notes: "Cracks on north wall" },
    { id: 3, title: "Bathroom Leakage Repair", customer: "Bilal Ahmed", site: "Flat 8, Model Town, Lahore", worker: "Bilal Hussain", status: "Completed", progress: 100, notes: "Final inspection done" },
    { id: 4, title: "Water Tank Coating", customer: "Ayesha Malik", site: "House 45, Johar Town, Lahore", worker: "Hassan Raza", status: "Not Started", progress: 0, notes: "Start next week" }
  ],
  quotations: [
    { id: 1, customer: "Ahmed Raza", project: "Roof Waterproofing - Gulberg", area: 1200, material: "Bitumen Membrane", materialCost: 180000, labour: 25000, total: 205000, status: "Approved" },
    { id: 2, customer: "Fatima Khan", project: "Basement Waterproofing - DHA", area: 800, material: "Waterproofing Chemical", materialCost: 96000, labour: 20000, total: 116000, status: "Pending" }
  ],
  inventory: [
    { id: 1, name: "Bitumen Membrane", category: "Membrane", stock: 40, minStock: 10, unit: "rolls", rate: 150 },
    { id: 2, name: "Waterproofing Chemical", category: "Chemical", stock: 8, minStock: 15, unit: "litres", rate: 120 },
    { id: 3, name: "PVC Waterstopper", category: "Waterstopper", stock: 25, minStock: 10, unit: "metres", rate: 85 },
    { id: 4, name: "Cement Grout", category: "Chemical", stock: 5, minStock: 20, unit: "kg", rate: 60 },
    { id: 5, name: "Roof Coating Paint", category: "Other", stock: 30, minStock: 10, unit: "litres", rate: 450 }
  ],
  employees: [
    { id: 1, name: "Bilal Hussain", role: "Site Supervisor", phone: "0321-1112233", salary: 60000, task: "Roof coating - Gulberg site", attendance: "Present" },
    { id: 2, name: "Usman Ali", role: "Waterproofing Worker", phone: "0301-4455667", salary: 45000, task: "Basement work - DHA site", attendance: "Present" },
    { id: 3, name: "Hassan Raza", role: "Waterproofing Worker", phone: "0332-8899001", salary: 45000, task: "Water tank coating", attendance: "Absent" },
    { id: 4, name: "Sara Iqbal", role: "Office Staff", phone: "0344-5566778", salary: 40000, task: "Customer calls and quotations", attendance: "Present" }
  ],
  expenses: [
    { id: 1, project: "Roof Waterproofing - Gulberg", type: "Material Cost", amount: 60000, date: "2026-11-20", note: "10 rolls membrane purchased" },
    { id: 2, project: "Roof Waterproofing - Gulberg", type: "Labour Cost", amount: 15000, date: "2026-11-25", note: "Worker wages - week 1" },
    { id: 3, project: "Basement Waterproofing - DHA", type: "Material Cost", amount: 40000, date: "2026-11-28", note: "Waterproofing chemical" },
    { id: 4, project: "Bathroom Leakage Repair", type: "Transport", amount: 3000, date: "2026-11-15", note: "Material delivery" }
  ],
  payments: [
    { id: 1, project: "Roof Waterproofing - Gulberg", amount: 100000, date: "2026-11-18", note: "Advance payment" },
    { id: 2, project: "Basement Waterproofing - DHA", amount: 50000, date: "2026-11-26", note: "Advance payment" },
    { id: 3, project: "Bathroom Leakage Repair", amount: 45000, date: "2026-12-01", note: "Full payment" }
  ],
  warranties: [
    { id: 1, project: "Bathroom Leakage Repair", customer: "Bilal Ahmed", type: "Bathroom / Kitchen", start: "2026-12-01", years: 5, expiry: "2031-12-01", notes: "Free inspection after 1 year" },
    { id: 2, project: "Roof Waterproofing - Gulberg", customer: "Ahmed Raza", type: "Roof Waterproofing", start: "2025-06-15", years: 5, expiry: "2030-06-15", notes: "Annual check-up included" },
    { id: 3, project: "Water Tank Coating", customer: "Ayesha Malik", type: "Water Tank", start: "2024-02-10", years: 2, expiry: "2026-02-10", notes: "Expired - offer renewal" },
    { id: 4, project: "Basement Waterproofing - DHA", customer: "Fatima Khan", type: "Basement Waterproofing", start: "2026-01-20", years: 1, expiry: "2027-01-20", notes: "Expiring soon - call customer" }
  ]
};

// This variable holds the data we are working with right now.
var data = loadData();


// ============================================================
// 2. SAVE AND LOAD
// localStorage is a small storage inside the browser.
// Data saved there is still there after a page reload.
// ============================================================

// Load data from the browser. If nothing is saved yet, use sample data.
function loadData() {
  var saved = localStorage.getItem("geoSolutionsData");
  if (saved) {
    return JSON.parse(saved);
  }
  // Copy the sample data, so the original sample data stays clean.
  return JSON.parse(JSON.stringify(sampleData));
}

// Save the current data in the browser.
function saveData() {
  localStorage.setItem("geoSolutionsData", JSON.stringify(data));
}

// Bring back the original sample data (used by the Reset button).
function resetData() {
  if (confirm("Reset all data back to the original sample data?")) {
    localStorage.removeItem("geoSolutionsData");
    data = JSON.parse(JSON.stringify(sampleData));
    renderAll();
    alert("Sample data has been restored.");
  }
}


// ============================================================
// 3. SMALL HELPERS
// Tiny tools. Each one does one small job.
// ============================================================

// Make a new id: take the biggest id in a list and add 1.
function nextId(list) {
  var biggest = 0;
  for (var i = 0; i < list.length; i++) {
    if (list[i].id > biggest) {
      biggest = list[i].id;
    }
  }
  return biggest + 1;
}

// Make a new list that has everything except the item with this id.
// Used by every delete function.
function removeById(list, id) {
  var kept = [];
  for (var i = 0; i < list.length; i++) {
    if (list[i].id !== id) {
      kept.push(list[i]);
    }
  }
  return kept;
}

// Show a number as money. Example: 205000 becomes "Rs 205,000".
function money(amount) {
  return "Rs " + Number(amount).toLocaleString("en-PK");
}

// Get the text from an input box, with spaces removed from the ends.
function getValue(id) {
  return document.getElementById(id).value.trim();
}

// Get the chosen value from a dropdown (<select>) box.
function getChoice(id) {
  return document.getElementById(id).value;
}

// Make text safe to show on the page, so a name like <script>
// cannot break the page.
function safe(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// Make a small coloured label (a "badge") from a word and a colour name.
// Example: badge("Completed", "green")
function badge(word, colour) {
  return '<span class="badge badge-' + colour + '">' + safe(word) + "</span>";
}

// Put rows into a table. If there are no rows, show a short message.
function showRows(tableId, rows, columns, emptyMessage) {
  if (rows === "") {
    document.getElementById(tableId).innerHTML =
      '<tr><td colspan="' + columns + '" class="empty">' + emptyMessage + "</td></tr>";
  } else {
    document.getElementById(tableId).innerHTML = rows;
  }
}

// Make one <option> line for a dropdown box.
function option(value, label) {
  return '<option value="' + safe(value) + '">' + safe(label) + "</option>";
}


// ============================================================
// 4. PAGE NAVIGATION
// Show one page and hide the others. Called by the menu buttons.
// ============================================================

function showPage(pageId, button) {
  // Hide every page.
  var pages = document.querySelectorAll(".page");
  for (var i = 0; i < pages.length; i++) {
    pages[i].classList.remove("active");
  }
  // Show only the page we want.
  document.getElementById(pageId).classList.add("active");

  // Remove the highlight from every menu button.
  var buttons = document.querySelectorAll(".sidebar nav button");
  for (var j = 0; j < buttons.length; j++) {
    buttons[j].classList.remove("active");
  }
  // Highlight the button that was clicked.
  if (button) {
    button.classList.add("active");
  }
}


// ============================================================
// 5. DASHBOARD
// The four number boxes at the top of the first page.
// ============================================================

function renderDashboard() {
  // Box 1: how many customers are there?
  document.getElementById("statCustomers").textContent = data.customers.length;

  // Box 2: how many projects are "In Progress"?
  var active = 0;
  for (var i = 0; i < data.projects.length; i++) {
    if (data.projects[i].status === "In Progress") {
      active = active + 1;
    }
  }
  document.getElementById("statProjects").textContent = active;

  // Box 3: how many materials are low on stock?
  var lowItems = getLowStockItems();
  document.getElementById("statLowStock").textContent = lowItems.length;

  // Box 4: total profit = all payments minus all expenses.
  document.getElementById("statProfit").textContent = money(totalProfit());

  // Low stock alerts under the boxes.
  showLowStockAlerts(lowItems);

  // Warranties that expire soon, under the boxes.
  showExpiringWarranties();

  // The "Recent Projects" table: the last 4 projects, newest first.
  showRecentProjects();
}

// Total profit = all payments minus all expenses.
function totalProfit() {
  var pay = 0;
  for (var i = 0; i < data.payments.length; i++) {
    pay = pay + Number(data.payments[i].amount);
  }
  var exp = 0;
  for (var j = 0; j < data.expenses.length; j++) {
    exp = exp + Number(data.expenses[j].amount);
  }
  return pay - exp;
}

// Show the low stock alert box on the dashboard.
function showLowStockAlerts(lowItems) {
  var box = document.getElementById("lowStockAlerts");
  if (lowItems.length === 0) {
    box.innerHTML = '<div class="alert ok"><p>All stock levels are OK.</p></div>';
    return;
  }
  var html = "";
  for (var i = 0; i < lowItems.length; i++) {
    html = html + '<div class="alert"><p><strong>' + safe(lowItems[i].name) + "</strong> — only "
      + lowItems[i].stock + " " + safe(lowItems[i].unit)
      + " left (minimum: " + lowItems[i].minStock + "). Please reorder.</p></div>";
  }
  box.innerHTML = html;
}

// Show the "warranties expiring soon" box on the dashboard.
function showExpiringWarranties() {
  var soon = getExpiringWarranties();
  var box = document.getElementById("expiringWarranties");
  if (soon.length === 0) {
    box.innerHTML = '<div class="alert ok"><p>No warranty is expiring soon.</p></div>';
    return;
  }
  var html = "";
  for (var i = 0; i < soon.length; i++) {
    html = html + '<div class="alert"><p><strong>' + safe(soon[i].customer) + "</strong> — "
      + safe(soon[i].type) + " expires on " + soon[i].expiry + ".</p></div>";
  }
  box.innerHTML = html;
}

// Fill the "Recent Projects" table with the last 4 projects.
function showRecentProjects() {
  var rows = "";
  // Start from the end of the list (newest) and go back 4 steps.
  var count = 0;
  for (var i = data.projects.length - 1; i >= 0; i--) {
    if (count >= 4) {
      break;
    }
    var p = data.projects[i];
    rows = rows + "<tr><td>" + safe(p.title) + "</td><td>" + safe(p.customer)
      + "</td><td>" + safe(p.site) + "</td><td>" + projectBadge(p.status)
      + "</td><td>" + p.progress + "%</td></tr>";
    count = count + 1;
  }
  document.getElementById("recentProjects").innerHTML = rows;
}

// A small coloured label for a project status.
function projectBadge(status) {
  if (status === "Completed") {
    return badge("Completed", "green");
  }
  if (status === "In Progress") {
    return badge("In Progress", "blue");
  }
  if (status === "On Hold") {
    return badge("On Hold", "orange");
  }
  return badge("Not Started", "grey");
}


// ============================================================
// 6. CUSTOMERS
// ============================================================

// Draw the customer table. Uses the search box to filter the rows.
function renderCustomers() {
  var search = getValue("customerSearch").toLowerCase();
  var rows = "";
  for (var i = 0; i < data.customers.length; i++) {
    var c = data.customers[i];
    // Skip this customer if it does not match the search text.
    var text = (c.name + " " + c.phone + " " + c.request).toLowerCase();
    if (search !== "" && text.indexOf(search) === -1) {
      continue;
    }
    rows = rows + "<tr><td>" + safe(c.name) + "</td><td>" + safe(c.phone) + "</td><td>"
      + safe(c.email) + "</td><td>" + safe(c.address) + "</td><td>" + safe(c.request)
      + '</td><td><button class="btn-delete" onclick="deleteCustomer(' + c.id + ')">Delete</button></td></tr>';
  }
  showRows("customerTable", rows, 6, "No customers found.");
}

function deleteCustomer(id) {
  if (confirm("Delete this customer?") === false) {
    return;
  }
  data.customers = removeById(data.customers, id);
  saveData();
  renderAll();
}


// ============================================================
// 7. PROJECTS
// ============================================================

// Draw the project table. Uses the status filter and the search box.
function renderProjects() {
  var filter = getChoice("projectFilter");
  var search = getValue("projectSearch").toLowerCase();
  var rows = "";
  for (var i = 0; i < data.projects.length; i++) {
    var p = data.projects[i];
    if (filter !== "All" && p.status !== filter) {
      continue;
    }
    var text = (p.title + " " + p.site).toLowerCase();
    if (search !== "" && text.indexOf(search) === -1) {
      continue;
    }
    rows = rows + "<tr><td>" + safe(p.title) + "</td><td>" + safe(p.customer) + "</td><td>"
      + safe(p.site) + "</td><td>" + safe(p.worker) + "</td><td>" + projectBadge(p.status)
      + "</td><td>" + p.progress + "%</td><td>"
      + '<button class="btn-delete" onclick="deleteProject(' + p.id + ')">Delete</button></td></tr>';
  }
  showRows("projectTable", rows, 7, "No projects found.");
}

function deleteProject(id) {
  if (confirm("Delete this project?") === false) {
    return;
  }
  data.projects = removeById(data.projects, id);
  saveData();
  renderAll();
}


// ============================================================
// 8. QUOTATIONS
// Formula: Total = (Area x Material Rate) + Labour Cost
// ============================================================

// Work out the total and show it in the result box.
// Returns the numbers, so the Save button can use them too.
function calculateQuotation() {
  var area = Number(getValue("quoteArea"));
  var labour = Number(getValue("quoteLabour"));
  var materialName = getChoice("quoteMaterial");
  var rate = findMaterialRate(materialName);
  if (area === 0 || area < 0) {
    document.getElementById("quoteResult").textContent = "Please enter the area in sq. ft. first.";
    return null;
  }
  var materialCost = area * rate;
  var total = materialCost + labour;
  document.getElementById("quoteResult").innerHTML =
    "Material: " + area + " sq.ft. × " + money(rate) + " = <strong>" + money(materialCost) + "</strong><br>"
    + "Labour: <strong>" + money(labour) + "</strong><br>"
    + "Total Quotation: <strong>" + money(total) + "</strong>";
  return { material: materialName, materialCost: materialCost, total: total };
}

// Find the rate (price) of one material by its name.
function findMaterialRate(materialName) {
  for (var i = 0; i < data.inventory.length; i++) {
    if (data.inventory[i].name === materialName) {
      return Number(data.inventory[i].rate);
    }
  }
  return 0;
}

// Draw the saved quotations table.
function renderQuotations() {
  var rows = "";
  for (var i = 0; i < data.quotations.length; i++) {
    var q = data.quotations[i];
    var status = quotationBadge(q.status);
    rows = rows + "<tr><td>" + safe(q.customer) + "</td><td>" + safe(q.project) + "</td><td>"
      + q.area + " sq.ft.</td><td>" + safe(q.material) + "</td><td>" + money(q.materialCost)
      + "</td><td>" + money(q.labour) + "</td><td><strong>" + money(q.total) + "</strong></td><td>"
      + status + '</td><td><button class="btn-delete" onclick="deleteQuotation(' + q.id + ')">Delete</button></td></tr>';
  }
  showRows("quotationTable", rows, 9, "No quotations saved yet.");
}

// A small coloured label for a quotation status.
function quotationBadge(status) {
  if (status === "Approved") {
    return badge("Approved", "green");
  }
  return badge("Pending", "orange");
}

function deleteQuotation(id) {
  if (confirm("Delete this quotation?") === false) {
    return;
  }
  data.quotations = removeById(data.quotations, id);
  saveData();
  renderAll();
}


// ============================================================
// 9. INVENTORY
// A material is "low stock" when stock is below its minimum.
// ============================================================

// Make a list of only the materials that are low on stock.
function getLowStockItems() {
  var low = [];
  for (var i = 0; i < data.inventory.length; i++) {
    if (data.inventory[i].stock < data.inventory[i].minStock) {
      low.push(data.inventory[i]);
    }
  }
  return low;
}

// Draw the stock table and the low stock alert box.
function renderInventory() {
  var search = getValue("inventorySearch").toLowerCase();
  var filter = getChoice("inventoryFilter");

  // First, the alert box at the top of the Inventory page.
  var lowItems = getLowStockItems();
  var alertBox = document.getElementById("inventoryAlerts");
  if (lowItems.length === 0) {
    alertBox.innerHTML = '<div class="alert ok"><p>All stock levels are OK.</p></div>';
  } else {
    var alertHtml = "";
    for (var a = 0; a < lowItems.length; a++) {
      alertHtml = alertHtml + '<div class="alert"><p><strong>' + safe(lowItems[a].name) + "</strong> is low: "
        + lowItems[a].stock + " left, minimum is " + lowItems[a].minStock + ".</p></div>";
    }
    alertBox.innerHTML = alertHtml;
  }

  // Then, the table rows.
  var rows = "";
  for (var i = 0; i < data.inventory.length; i++) {
    var item = data.inventory[i];
    if (filter !== "All" && item.category !== filter) {
      continue;
    }
    if (search !== "" && item.name.toLowerCase().indexOf(search) === -1) {
      continue;
    }
    var status = stockBadge(item);
    rows = rows + "<tr><td>" + safe(item.name) + "</td><td>" + safe(item.category) + "</td><td>"
      + item.stock + "</td><td>" + item.minStock + "</td><td>" + safe(item.unit) + "</td><td>"
      + money(item.rate) + "</td><td>" + status + '</td><td><button class="btn-delete" onclick="deleteInventory('
      + item.id + ')">Delete</button></td></tr>';
  }
  showRows("inventoryTable", rows, 8, "No materials found.");
}

// A small coloured label: red when stock is low, green when it is OK.
function stockBadge(item) {
  if (item.stock < item.minStock) {
    return badge("Low Stock", "red");
  }
  return badge("In Stock", "green");
}

function deleteInventory(id) {
  if (confirm("Delete this material?") === false) {
    return;
  }
  data.inventory = removeById(data.inventory, id);
  saveData();
  renderAll();
}


// ============================================================
// 10. EMPLOYEES
// ============================================================

// Draw the employee table. Uses the search box to filter the rows.
function renderEmployees() {
  var search = getValue("employeeSearch").toLowerCase();
  var rows = "";
  for (var i = 0; i < data.employees.length; i++) {
    var e = data.employees[i];
    var text = (e.name + " " + e.task).toLowerCase();
    if (search !== "" && text.indexOf(search) === -1) {
      continue;
    }
    var status = attendanceBadge(e.attendance);
    rows = rows + "<tr><td>" + safe(e.name) + "</td><td>" + safe(e.role) + "</td><td>" + safe(e.phone)
      + "</td><td>" + money(e.salary) + "</td><td>" + safe(e.task) + "</td><td>" + status
      + '</td><td><button class="btn-delete" onclick="deleteEmployee(' + e.id + ')">Delete</button></td></tr>';
  }
  showRows("employeeTable", rows, 7, "No employees found.");
}

// A small coloured label for attendance.
function attendanceBadge(attendance) {
  if (attendance === "Present") {
    return badge("Present", "green");
  }
  if (attendance === "Absent") {
    return badge("Absent", "red");
  }
  return badge("On Leave", "orange");
}

function deleteEmployee(id) {
  if (confirm("Delete this employee?") === false) {
    return;
  }
  data.employees = removeById(data.employees, id);
  saveData();
  renderAll();
}


// ============================================================
// 11. EXPENSES & PROFIT
// Profit for one project = its payments minus its expenses.
// ============================================================

// Draw the "Profit Per Project" table and the expense list.
function renderExpenses() {
  var rows = "";
  for (var i = 0; i < data.projects.length; i++) {
    var projectName = data.projects[i].title;
    var expTotal = totalExpensesFor(projectName);
    var payTotal = totalPaymentsFor(projectName);
    var profit = payTotal - expTotal;
    var profitLabel = profitBadge(profit);
    rows = rows + "<tr><td>" + safe(projectName) + "</td><td>" + money(expTotal) + "</td><td>"
      + money(payTotal) + "</td><td>" + profitLabel + "</td></tr>";
  }
  document.getElementById("profitTable").innerHTML = rows;

  var expRows = "";
  for (var j = 0; j < data.expenses.length; j++) {
    var ex = data.expenses[j];
    expRows = expRows + "<tr><td>" + safe(ex.project) + "</td><td>" + safe(ex.type) + "</td><td>"
      + money(ex.amount) + "</td><td>" + ex.date + "</td><td>" + safe(ex.note)
      + '</td><td><button class="btn-delete" onclick="deleteExpense(' + ex.id + ')">Delete</button></td></tr>';
  }
  showRows("expenseTable", expRows, 6, "No expenses yet.");
}

// Add up all expenses for one project.
function totalExpensesFor(projectName) {
  var total = 0;
  for (var i = 0; i < data.expenses.length; i++) {
    if (data.expenses[i].project === projectName) {
      total = total + Number(data.expenses[i].amount);
    }
  }
  return total;
}

// Add up all payments for one project.
function totalPaymentsFor(projectName) {
  var total = 0;
  for (var i = 0; i < data.payments.length; i++) {
    if (data.payments[i].project === projectName) {
      total = total + Number(data.payments[i].amount);
    }
  }
  return total;
}

// A small coloured label for profit: green when positive, red when negative.
function profitBadge(profit) {
  if (profit >= 0) {
    return badge(money(profit), "green");
  }
  return badge(money(profit), "red");
}

function deleteExpense(id) {
  if (confirm("Delete this expense?") === false) {
    return;
  }
  data.expenses = removeById(data.expenses, id);
  saveData();
  renderAll();
}


// ============================================================
// 12. WARRANTIES
// Expiry date = start date + duration in years.
// Red = expired. Orange = expiring within 90 days. Green = active.
// ============================================================

// Make a list of warranties that are expired,
// or expire in the next 90 days.
function getExpiringWarranties() {
  var result = [];
  var today = new Date();
  var limit = new Date();
  limit.setDate(today.getDate() + 90);
  for (var i = 0; i < data.warranties.length; i++) {
    var expiry = new Date(data.warranties[i].expiry);
    if (expiry <= limit) {
      result.push(data.warranties[i]);
    }
  }
  return result;
}

// Work out the status label for one warranty.
function warrantyStatus(expiryDate) {
  // Today, with the time set to midnight, so only the date matters.
  var today = new Date();
  today.setHours(0, 0, 0, 0);
  var expiry = new Date(expiryDate);
  // The date 90 days from today.
  var limit = new Date();
  limit.setDate(limit.getDate() + 90);
  if (expiry < today) {
    return badge("Expired", "red");
  }
  if (expiry <= limit) {
    return badge("Expiring Soon", "orange");
  }
  return badge("Active", "green");
}

// Draw the warranty table.
function renderWarranties() {
  var rows = "";
  for (var i = 0; i < data.warranties.length; i++) {
    var w = data.warranties[i];
    var status = warrantyStatus(w.expiry);
    rows = rows + "<tr><td>" + safe(w.project) + "</td><td>" + safe(w.customer) + "</td><td>"
      + safe(w.type) + "</td><td>" + w.start + "</td><td>" + w.expiry + "</td><td>"
      + status + "</td><td>" + safe(w.notes)
      + '</td><td><button class="btn-delete" onclick="deleteWarranty(' + w.id + ')">Delete</button></td></tr>';
  }
  showRows("warrantyTable", rows, 8, "No warranties yet.");
}

function deleteWarranty(id) {
  if (confirm("Delete this warranty?") === false) {
    return;
  }
  data.warranties = removeById(data.warranties, id);
  saveData();
  renderAll();
}


// ============================================================
// 13. DROPDOWN LISTS
// Fill the <select> boxes from the current data, so new
// customers, projects and materials appear as choices at once.
// ============================================================

function fillDropdowns() {
  fillCustomerDropdowns();
  fillProjectDropdowns();
  fillWorkerDropdown();
  fillMaterialDropdown();
}

// Customer dropdowns: used in Projects, Quotations and Warranties.
function fillCustomerDropdowns() {
  var html = "";
  for (var i = 0; i < data.customers.length; i++) {
    html = html + option(data.customers[i].name, data.customers[i].name);
  }
  document.getElementById("projCustomer").innerHTML = html;
  document.getElementById("quoteCustomer").innerHTML = html;
  document.getElementById("warCustomer").innerHTML = html;
}

// Project dropdowns: used in Quotations, Expenses, Payments, Warranties.
function fillProjectDropdowns() {
  var html = "";
  for (var i = 0; i < data.projects.length; i++) {
    html = html + option(data.projects[i].title, data.projects[i].title);
  }
  document.getElementById("quoteProject").innerHTML = html;
  document.getElementById("expProject").innerHTML = html;
  document.getElementById("payProject").innerHTML = html;
  document.getElementById("warProject").innerHTML = html;
}

// Worker dropdown: used in Projects. Shows name and role.
function fillWorkerDropdown() {
  var html = "";
  for (var i = 0; i < data.employees.length; i++) {
    var label = data.employees[i].name + " (" + data.employees[i].role + ")";
    html = html + option(data.employees[i].name, label);
  }
  document.getElementById("projWorker").innerHTML = html;
}

// Material dropdown: used in the quotation calculator. Shows name and rate.
function fillMaterialDropdown() {
  var html = "";
  for (var i = 0; i < data.inventory.length; i++) {
    var label = data.inventory[i].name + " — " + money(data.inventory[i].rate);
    html = html + option(data.inventory[i].name, label);
  }
  document.getElementById("quoteMaterial").innerHTML = html;
}


// ============================================================
// 14. FORM HANDLERS
// Each form adds one new record, saves it, and redraws the page.
// Every handler follows the same 4 steps:
//   1. Stop the page from reloading.
//   2. Read the form and add the new record to the list.
//   3. Save the data.
//   4. Clear the form and redraw everything.
// ============================================================

function setupForms() {
  document.getElementById("customerForm").addEventListener("submit", addCustomer);
  document.getElementById("projectForm").addEventListener("submit", addProject);
  document.getElementById("quotationForm").addEventListener("submit", addQuotation);
  document.getElementById("inventoryForm").addEventListener("submit", addMaterial);
  document.getElementById("employeeForm").addEventListener("submit", addEmployee);
  document.getElementById("expenseForm").addEventListener("submit", addExpense);
  document.getElementById("paymentForm").addEventListener("submit", addPayment);
  document.getElementById("warrantyForm").addEventListener("submit", addWarranty);
}

function addCustomer(event) {
  event.preventDefault();
  data.customers.push({
    id: nextId(data.customers),
    name: getValue("custName"),
    phone: getValue("custPhone"),
    email: getValue("custEmail"),
    address: getValue("custAddress"),
    request: getValue("custRequest")
  });
  saveData();
  document.getElementById("customerForm").reset();
  renderAll();
  alert("Customer added.");
}

function addProject(event) {
  event.preventDefault();
  data.projects.push({
    id: nextId(data.projects),
    title: getValue("projTitle"),
    customer: getChoice("projCustomer"),
    site: getValue("projSite"),
    worker: getChoice("projWorker"),
    status: getChoice("projStatus"),
    progress: Number(getValue("projProgress")) || 0,
    notes: getValue("projNotes")
  });
  saveData();
  document.getElementById("projectForm").reset();
  renderAll();
  alert("Project added.");
}

function addQuotation(event) {
  event.preventDefault();
  // Calculate first. If the area is missing, calculateQuotation
  // shows a message and returns null, so we stop here.
  var result = calculateQuotation();
  if (result === null) {
    return;
  }
  data.quotations.push({
    id: nextId(data.quotations),
    customer: getChoice("quoteCustomer"),
    project: getChoice("quoteProject"),
    area: Number(getValue("quoteArea")),
    material: result.material,
    materialCost: result.materialCost,
    labour: Number(getValue("quoteLabour")),
    total: result.total,
    status: "Pending"
  });
  saveData();
  document.getElementById("quotationForm").reset();
  document.getElementById("quoteResult").textContent = "Quotation saved. Enter a new one above.";
  renderAll();
  alert("Quotation saved.");
}

function addMaterial(event) {
  event.preventDefault();
  data.inventory.push({
    id: nextId(data.inventory),
    name: getValue("invName"),
    category: getChoice("invCategory"),
    stock: Number(getValue("invStock")),
    minStock: Number(getValue("invMin")),
    unit: getValue("invUnit"),
    rate: Number(getValue("invRate")) || 0
  });
  saveData();
  document.getElementById("inventoryForm").reset();
  renderAll();
  alert("Material added.");
}

function addEmployee(event) {
  event.preventDefault();
  data.employees.push({
    id: nextId(data.employees),
    name: getValue("empName"),
    role: getChoice("empRole"),
    phone: getValue("empPhone"),
    salary: Number(getValue("empSalary")) || 0,
    task: getValue("empTask"),
    attendance: getChoice("empAttendance")
  });
  saveData();
  document.getElementById("employeeForm").reset();
  renderAll();
  alert("Employee added.");
}

function addExpense(event) {
  event.preventDefault();
  data.expenses.push({
    id: nextId(data.expenses),
    project: getChoice("expProject"),
    type: getChoice("expType"),
    amount: Number(getValue("expAmount")),
    date: getValue("expDate"),
    note: getValue("expNote")
  });
  saveData();
  document.getElementById("expenseForm").reset();
  renderAll();
  alert("Expense added.");
}

function addPayment(event) {
  event.preventDefault();
  data.payments.push({
    id: nextId(data.payments),
    project: getChoice("payProject"),
    amount: Number(getValue("payAmount")),
    date: getValue("payDate"),
    note: getValue("payNote")
  });
  saveData();
  document.getElementById("paymentForm").reset();
  renderAll();
  alert("Payment added.");
}

function addWarranty(event) {
  event.preventDefault();
  var start = getValue("warStart");
  var years = Number(getValue("warYears"));
  // Expiry date = start date + duration in years.
  var expiryDate = new Date(start);
  expiryDate.setFullYear(expiryDate.getFullYear() + years);
  var expiry = expiryDate.toISOString().slice(0, 10);
  data.warranties.push({
    id: nextId(data.warranties),
    project: getChoice("warProject"),
    customer: getChoice("warCustomer"),
    type: getChoice("warType"),
    start: start,
    years: years,
    expiry: expiry,
    notes: getValue("warNotes")
  });
  saveData();
  document.getElementById("warrantyForm").reset();
  renderAll();
  alert("Warranty added. Expiry date: " + expiry);
}


// ============================================================
// 15. START THE APP
// Redraw every table and dropdown on the page.
// These two lines run when the page first loads.
// ============================================================

function renderAll() {
  fillDropdowns();
  renderDashboard();
  renderCustomers();
  renderProjects();
  renderQuotations();
  renderInventory();
  renderEmployees();
  renderExpenses();
  renderWarranties();
}

setupForms();
renderAll();
