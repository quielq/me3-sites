// Draws the dashboard from data.js: stat cards, filtered product cards, and tables.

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

// Fill the category and status dropdowns from the data.
const categoryFilter = document.getElementById("category-filter");
const statusFilter = document.getElementById("status-filter");
Array.from(new Set(reorderItems.map(function (i) { return i[2]; }))).sort().forEach(function (c) {
  const o = document.createElement("option");
  o.value = c;
  o.textContent = c;
  categoryFilter.appendChild(o);
});
Array.from(new Set(reorderItems.map(function (i) { return i[8]; }))).sort().forEach(function (s) {
  const o = document.createElement("option");
  o.value = s;
  o.textContent = s;
  statusFilter.appendChild(o);
});

// Product cards: one per reorder item, each linking to its own product page.
const grid = document.getElementById("product-grid");
const searchBox = document.getElementById("product-search");

function renderProducts() {
  const q = searchBox.value.trim().toLowerCase();
  const cat = categoryFilter.value;
  const st = statusFilter.value;
  grid.innerHTML = "";
  reorderItems.forEach(function (item, index) {
    const text = item.join(" ").toLowerCase();
    if (q && text.indexOf(q) === -1) return;
    if (cat && item[2] !== cat) return;
    if (st && item[8] !== st) return;

    const link = document.createElement("a");
    link.className = "product-card";
    link.href = "product.html?id=" + index;

    if (productPhotos[item[1]]) {
      const img = document.createElement("img");
      img.src = productPhotos[item[1]];
      img.alt = item[1];
      link.appendChild(img);
    } else {
      const placeholder = document.createElement("div");
      placeholder.className = "no-photo";
      placeholder.textContent = "Product photo";
      link.appendChild(placeholder);
    }

    const h = document.createElement("h3");
    h.textContent = item[1];
    const p = document.createElement("p");
    p.textContent = item[2] + " · " + item[3] + " · Qty " + item[4];
    link.appendChild(h);
    link.appendChild(p);
    grid.appendChild(link);
  });
  if (!grid.children.length) {
    grid.textContent = "No products match these filters.";
  }
}

searchBox.addEventListener("input", renderProducts);
categoryFilter.addEventListener("change", renderProducts);
statusFilter.addEventListener("change", renderProducts);
renderProducts();

// Category table: plain sort
const categoryTable = document.getElementById("category-table");
enableSorting(categoryTable, categories, function () { fillTable(categoryTable, categories); });
fillTable(categoryTable, categories);

// Reorder table: plain sort
const reorderTable = document.getElementById("reorder-table");
enableSorting(reorderTable, reorderItems, function () { fillTable(reorderTable, reorderItems); });
fillTable(reorderTable, reorderItems);
