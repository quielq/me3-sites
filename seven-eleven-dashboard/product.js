// Shows one reorder product, chosen by the id in the page address.
(function () {
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id"));
  const detail = document.getElementById("detail");
  const item = reorderItems[id];

  if (!item) {
    detail.textContent = "Product not found. Go back to the dashboard and pick a product.";
    return;
  }

  const labels = [
    "SKU", "Product", "Category", "Supplier", "Total Qty",
    "Reorder Point", "Suggested Qty", "Est. Cost (PHP)", "Status"
  ];

  detail.innerHTML = "";

  if (productPhotos[item[1]]) {
    const img = document.createElement("img");
    img.className = "product-photo";
    img.src = productPhotos[item[1]];
    img.alt = item[1];
    detail.appendChild(img);
  } else {
    const photo = document.createElement("div");
    photo.className = "product-photo";
    photo.textContent = "Product photo";
    detail.appendChild(photo);
  }

  const h = document.createElement("h2");
  h.textContent = item[1];
  detail.appendChild(h);

  const desc = document.createElement("p");
  desc.className = "product-desc";
  desc.textContent = item[1] + " is in the " + item[2] + " category, supplied by " + item[3] +
    ". Current quantity is " + item[4] + " against a reorder point of " + item[5] + ".";
  detail.appendChild(desc);

  const table = document.createElement("table");
  item.forEach(function (value, i) {
    const tr = document.createElement("tr");
    const th = document.createElement("th");
    th.textContent = labels[i];
    const td = document.createElement("td");
    td.textContent = typeof value === "number" ? value.toLocaleString("en-PH", { maximumFractionDigits: 2 }) : value;
    tr.appendChild(th);
    tr.appendChild(td);
    table.appendChild(tr);
  });
  detail.appendChild(table);
})();
