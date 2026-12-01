(function () {
  var wrap = document.getElementById("blog-posts");
  if (!wrap) return;

  var entries = Array.prototype.slice.call(wrap.querySelectorAll(".blog-entry"));
  var search = document.getElementById("blog-search");
  var sortSel = document.getElementById("blog-sort");
  var tagBtns = Array.prototype.slice.call(document.querySelectorAll(".blog-tag"));
  var count = document.getElementById("blog-count");
  var empty = document.getElementById("blog-empty");
  var activeTag = null;

  function sortEntries(mode) {
    entries.sort(function (a, b) {
      if (mode === "title-asc") return a.dataset.title.localeCompare(b.dataset.title);
      if (mode === "title-desc") return b.dataset.title.localeCompare(a.dataset.title);
      var d = a.dataset.date.localeCompare(b.dataset.date);
      return mode === "date-asc" ? d : -d;
    });
    entries.forEach(function (el) { wrap.appendChild(el); });
  }

  function apply() {
    var q = search.value.trim().toLowerCase();
    var shown = 0;
    entries.forEach(function (el) {
      var tags = el.dataset.tags ? el.dataset.tags.split("|") : [];
      var okTag = !activeTag || tags.indexOf(activeTag) !== -1;
      var hay = el.dataset.title + " " + tags.join(" ") + " " + el.dataset.text;
      var okText = !q || hay.indexOf(q) !== -1;
      el.hidden = !(okTag && okText);
      if (!el.hidden) shown++;
    });
    count.textContent = shown + (shown === 1 ? " post" : " posts");
    empty.hidden = shown !== 0;
  }

  function setTag(tag) {
    activeTag = tag;
    tagBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.tag === tag)); });
    apply();
  }

  tagBtns.forEach(function (b) {
    b.addEventListener("click", function () { setTag(activeTag === b.dataset.tag ? null : b.dataset.tag); });
  });
  search.addEventListener("input", apply);
  sortSel.addEventListener("change", function () { sortEntries(sortSel.value); });

  // Supports links like /blog/?tag=research
  var fromUrl = new URLSearchParams(window.location.search).get("tag");
  sortEntries("date-desc");
  setTag(fromUrl ? fromUrl.toLowerCase() : null);
})();
