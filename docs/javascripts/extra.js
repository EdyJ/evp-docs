(function () {
  var logo = document.querySelector(".md-header__button.md-logo");
  var title = document.querySelector(".md-header__topic:first-child .md-ellipsis");
  if (!logo || !title) return;
  var link = document.createElement("a");
  link.href = logo.href;
  link.textContent = title.textContent.trim();
  title.replaceChildren(link);
})();
