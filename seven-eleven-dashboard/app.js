// Draws the dashboard tables from data.js with filtering and sorting.

function fmt(n) {
  return typeof n === "number" ? n.toLocaleString("en-PH", { maximumFractionDigits: 2 }) : n;
}

function fillTable(table, rows) {
  const tbody = table.querySelector("tbody");
  tbody.innerHTML = "";
  rows.forEach(function (row) {
    const tr = document.createElement("tr");
    row.forEach(function (cell) {
      const td = document.createElement("td");
      td.textContent = fmt(cell);
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
}

// Sort a table's rows by a column when its header is clicked.
function enableSorting(table, rows, onChange) {
  let sortKey = null;
  let ascending = true;
  table.querySelectorAll("th").forEach(function (th) {
    th.style.cursor = "pointer";
    th.addEventListener("click", function () {
      const key = Number(th.dataset.key);
      ascending = sortKey === key ? !ascending : true;
      sortKey = key;
      rows.sort(function (a, b) {
        const x = a[key], y = b[key];
        if (typeof x === "number" && typeof y === "number") {
          return ascending ? x - y : y - x;
        }
        return ascending
          ? String(x).localeCompare(String(y))
          : String(y).localeCompare(String(x));
      });
      onChange();
    });
  });
}

// Stat cards
document.getElementById("stat-branches").textContent = branches.length;
document.getElementById("stat-categories").textContent = categories.length;
document.getElementById("stat-reorder").textContent = reorderItems.length;

// Branches: filter by text and region, sort by column
const branchTable = document.getElementById("branch-table");
const branchFilter = document.getElementById("branch-filter");
const islandFilter = document.getElementById("island-filter");

// Region is the last word group inside parentheses, e.g. "Ilocos" from "Urdaneta (Ilocos)".
function regionOf(cityRegion) {
  const m = cityRegion.match(/\(([^)]+)\)\s*$/);
  return m ? m[1] : "";
}
const regions = Array.from(new Set(branches.map(function (b) { return regionOf(b[3]); }))).sort();
regions.forEach(function (r) {
  const opt = document.createElement("option");
  opt.value = r;
  opt.textContent = r;
  islandFilter.appendChild(opt);
});

function renderBranches() {
  const q = branchFilter.value.trim().toLowerCase();
  const region = islandFilter.value;
  const filtered = branches.filter(function (b) {
    const text = b.join(" ").toLowerCase();
    return (!q || text.indexOf(q) !== -1) && (!region || regionOf(b[3]) === region);
  });
  fillTable(branchTable, filtered);
}

// Sort the full array so filters keep the chosen order.
enableSorting(branchTable, branches, renderBranches);
branchFilter.addEventListener("input", renderBranches);
islandFilter.addEventListener("change", renderBranches);
renderBranches();

// Category table: plain sort
const categoryTable = document.getElementById("category-table");
enableSorting(categoryTable, categories, function () { fillTable(categoryTable, categories); });
fillTable(categoryTable, categories);

// Reorder table: plain sort
const reorderTable = document.getElementById("reorder-table");
enableSorting(reorderTable, reorderItems, function () { fillTable(reorderTable, reorderItems); });
fillTable(reorderTable, reorderItems);
