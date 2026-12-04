// Draws the dashboard from data.js: stat cards, reorder product cards, and tables.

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
document.getElementById("stat-categories").textContent = categories.length;
document.getElementById("stat-reorder").textContent = reorderItems.length;

// Product cards: one per reorder item. Text only until a verified photo is added.
const grid = document.getElementById("product-grid");
reorderItems.forEach(function (item) {
  const card = document.createElement("div");
  card.className = "product-card";
  const placeholder = document.createElement("div");
  placeholder.className = "no-photo";
  placeholder.textContent = "Photo not yet verified";
  card.appendChild(placeholder);
  const h = document.createElement("h3");
  h.textContent = item[1];
  const p = document.createElement("p");
  p.textContent = item[2] + " · " + item[3] + " · Qty " + item[4] + " (reorder at " + item[5] + ")";
  card.appendChild(h);
  card.appendChild(p);
  grid.appendChild(card);
});

// Category table: plain sort
const categoryTable = document.getElementById("category-table");
enableSorting(categoryTable, categories, function () { fillTable(categoryTable, categories); });
fillTable(categoryTable, categories);

// Reorder table: plain sort
const reorderTable = document.getElementById("reorder-table");
enableSorting(reorderTable, reorderItems, function () { fillTable(reorderTable, reorderItems); });
fillTable(reorderTable, reorderItems);
