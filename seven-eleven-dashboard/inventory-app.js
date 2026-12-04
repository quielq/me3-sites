// Draws the full inventory table from inventory.js, with search, filters, and sorting.
(function () {
  const tbody = document.querySelector("#inv-table tbody");
  const search = document.getElementById("inv-search");
  const catSel = document.getElementById("inv-category");
  const statSel = document.getElementById("inv-status");
  const count = document.getElementById("inv-count");

  function uniq(key) {
    return Array.from(new Set(INVENTORY.map(function (r) { return r[key]; })))
      .filter(function (v) { return v; }).sort();
  }
  uniq("category").forEach(function (c) {
    const o = document.createElement("option"); o.value = c; o.textContent = c; catSel.appendChild(o);
  });
  uniq("item_status").forEach(function (s) {
    const o = document.createElement("option"); o.value = s; o.textContent = s; statSel.appendChild(o);
  });

  const cols = [
    "sku", "product_name", "category", "brand", "supplier_name",
    "unit_price_php", "total_qty", "reorder_point", "stock_value_php",
    "units_sold_30d", "item_status"
  ];

  function fmt(v) {
    return typeof v === "number" ? v.toLocaleString("en-PH", { maximumFractionDigits: 2 }) : (v == null ? "" : v);
  }

  let sortKey = null;
  let ascending = true;

  function render() {
    const q = search.value.trim().toLowerCase();
    const cat = catSel.value;
    const st = statSel.value;
    let rows = INVENTORY.filter(function (r) {
      if (cat && r.category !== cat) return false;
      if (st && r.item_status !== st) return false;
      if (q && cols.map(function (c) { return String(r[c] == null ? "" : r[c]); }).join(" ").toLowerCase().indexOf(q) === -1) return false;
      return true;
    });
    if (sortKey) {
      const key = cols[sortKey];
      rows = rows.slice().sort(function (a, b) {
        const x = a[key], y = b[key];
        if (typeof x === "number" && typeof y === "number") return ascending ? x - y : y - x;
        return ascending ? String(x == null ? "" : x).localeCompare(String(y == null ? "" : y))
                         : String(y == null ? "" : y).localeCompare(String(x == null ? "" : x));
      });
    }
    tbody.innerHTML = "";
    const frag = document.createDocumentFragment();
    rows.forEach(function (r) {
      const tr = document.createElement("tr");
      cols.forEach(function (c) {
        const td = document.createElement("td");
        td.textContent = fmt(r[c]);
        tr.appendChild(td);
      });
      frag.appendChild(tr);
    });
    tbody.appendChild(frag);
    count.textContent = "Showing " + rows.length.toLocaleString("en-PH") + " of " + INVENTORY.length.toLocaleString("en-PH") + " items.";
  }

  document.querySelectorAll("#inv-table th").forEach(function (th) {
    th.style.cursor = "pointer";
    th.addEventListener("click", function () {
      const k = Number(th.dataset.key);
      ascending = sortKey === k ? !ascending : true;
      sortKey = k;
      render();
    });
  });

  search.addEventListener("input", render);
  catSel.addEventListener("change", render);
  statSel.addEventListener("change", render);
  render();
})();
