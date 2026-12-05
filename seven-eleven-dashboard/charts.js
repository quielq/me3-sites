// Draws simple bar charts (SVG) from CATEGORY_METRICS in category-metrics.js.

function drawBars(container, rows, key, color, unitLabel) {
  const sorted = rows.slice().sort(function (a, b) { return b[key] - a[key]; });
  const max = Math.max.apply(null, sorted.map(function (r) { return r[key]; })) || 1;
  const rowH = 26, labelW = 130, barMax = 220, valueW = 110;
  const height = sorted.length * rowH + 4;
  const width = labelW + barMax + valueW;
  let svg = '<svg viewBox="0 0 ' + width + ' ' + height + '" width="100%" role="img" aria-label="Bar chart">';
  sorted.forEach(function (r, i) {
    const y = i * rowH + 4;
    const w = Math.max(2, (r[key] / max) * barMax);
    svg += '<text x="0" y="' + (y + 16) + '" font-size="13" fill="#222">' + escapeXml(r.category) + '</text>';
    svg += '<rect x="' + labelW + '" y="' + (y + 4) + '" width="' + w.toFixed(1) + '" height="16" fill="' + color + '" rx="3"/>';
    svg += '<text x="' + (labelW + w + 6) + '" y="' + (y + 17) + '" font-size="12" fill="#444">' +
      fmt(r[key]) + ' ' + unitLabel + '</text>';
  });
  svg += '</svg>';
  container.innerHTML = svg;
}

function escapeXml(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

drawBars(document.getElementById("chart-stock"), CATEGORY_METRICS, "stock_value_php", "#e4002b", "PHP");
drawBars(document.getElementById("chart-sold"), CATEGORY_METRICS, "units_sold_30d", "#00703c", "units");
