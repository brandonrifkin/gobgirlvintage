(function () {
  var links = window.GGV_LINKS || {};
  var finds = window.GGV_FINDS || [];
  var names = { depop: "Depop", poshmark: "Poshmark" };

  // Shop links
  document.querySelectorAll("[data-link]").forEach(function (a) {
    var url = links[a.getAttribute("data-link")];
    if (url) a.href = url; else a.style.display = "none";
  });

  // Gallery
  var gallery = document.getElementById("gallery");
  var ratios = ["4 / 5", "1 / 1", "3 / 4", "4 / 5", "2 / 3", "1 / 1", "3 / 4", "5 / 6"];

  function esc(s) {
    return String(s || "").replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  gallery.innerHTML = finds.map(function (item, i) {
    var platform = (item.platform || "").toLowerCase();
    var shop = names[platform] || "the shop";
    var media = item.image
      ? '<img class="photo" src="' + esc(item.image) + '" alt="' + esc(item.title) + '" loading="lazy" ' +
        'onerror="this.outerHTML=\'<div class=&quot;card-placeholder&quot; style=&quot;aspect-ratio:4 / 5&quot;><img src=&quot;images/bow.svg&quot; alt=&quot;&quot;></div>\'">'
      : '<div class="card-placeholder" style="aspect-ratio:' + ratios[i % ratios.length] + '"><img src="images/bow.svg" alt=""></div>';
    return (
      '<a class="card" data-platform="' + esc(platform) + '" href="' + esc(item.url) + '" target="_blank" rel="noopener">' +
        '<div class="card-media">' + media +
          (names[platform] ? '<span class="badge">' + shop + "</span>" : "") +
        "</div>" +
        '<div class="card-body"><span class="card-title">' + esc(item.title) + "</span>" +
          (item.price ? '<span class="card-price">' + esc(item.price) + "</span>" : "") +
        "</div>" +
        '<span class="card-cta">Shop on ' + shop + " &rarr;</span>" +
      "</a>"
    );
  }).join("");

  // Filters
  var chips = document.querySelectorAll(".chip");
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var f = chip.getAttribute("data-filter");
      chips.forEach(function (c) { c.classList.toggle("is-active", c === chip); });
      gallery.querySelectorAll(".card").forEach(function (card) {
        card.classList.toggle("is-hidden", f !== "all" && card.getAttribute("data-platform") !== f);
      });
    });
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
