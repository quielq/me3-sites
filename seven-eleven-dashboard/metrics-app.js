// Category metrics table: filter by category, sort by a metric.
(function () {
  const COLS = [
    "category", "sku_count", "total_units", "stock_value_php", "avg_price_php",
    "avg_margin", "units_sold_30d", "shared_skus", "exclusive_skus", "reorder_skus"
  ];
  const table = document.getElementById("metric-table");
  const catSel = document.getElementById("metric-category");
  const sortSel = document.getElementById("metric-sort");

  function fmtCell(key, v) {
    if (v === null || v === undefined) return "";
    if (key === "category") return v;
    if (key === "avg_margin") return (v * 100).toFixed(1) + "%";
    if (key === "stock_value_php" || key === "avg_price_php") {
      return "₱" + Number(v).toLocaleString("en-PH", { maximumFractionDigits: 2 });
    }
    return Number(v).toLocaleString("en-PH");
  }

  CATEGORY_METRICS.forEach(function (r) {
    const o = document.createElement("option");
    o.value = r.category;
    o.textContent = r.category;
    catSel.appendChild(o);
  });

  function render() {
    const cat = catSel.value;
    const key = sortSel.value;
    let rows = CATEGORY_METRICS.filter(function (r) {
      return !cat || r.category === cat;
    });
    rows = rows.slice().sort(function (a, b) {
      if (key === "category") return String(a.category).localeCompare(String(b.category));
      return (Number(b[key]) || 0) - (Number(a[key]) || 0);
    });
    const tbody = table.querySelector("tbody");
    tbody.innerHTML = "";
    rows.forEach(function (r) {
      const tr = document.createElement("tr");
      COLS.forEach(function (c) {
        const td = document.createElement("td");
        td.textContent = fmtCell(c, r[c]);
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
  }

  catSel.addEventListener("change", render);
  sortSel.addEventListener("change", render);
  render();
})();
