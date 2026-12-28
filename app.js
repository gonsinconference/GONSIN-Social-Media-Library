"use strict";

const view = window.gonsinView;
const { t, catalog, isIpHub } = view;
const { forItem: extractKeywords, normalize } = window.gonsinKeywords;
const isMainLibrary = view.section === "english";
const isLocalFile = window.location.protocol === "file:";
const appRelease = new URL(document.currentScript?.src || document.baseURI).searchParams.get("v");
const assetPath = name => window.gonsinAssets?.[name] || "assets/" + name + (appRelease ? "?v=" + appRelease : "");
const itemsById = new Map(catalog.items.map(item => [item.id, item]));
const iseHighlight = isIpHub ? null : catalog.featured?.find(feature => feature.title === "GONSIN at ISE 2027");
const categories = new Set(["all", ...catalog.items.map(item => item.category)]);
const platforms = Object.fromEntries(Object.entries(view.platformNames).filter(([key]) =>
  isMainLibrary ? !["x", "pinterest", "instagram", "tiktok"].includes(key) : catalog.items.some(item => item.links[key])));
const newDateFormat = () => new Intl.DateTimeFormat(view.locale, {
  year: "numeric", month: "short", day: "numeric", timeZone: "UTC",
});
let dateFormat = newDateFormat();
const dateLabel = iso => dateFormat.format(new Date(iso + "T00:00:00Z"));
const pageSize = 12;

const form = document.querySelector("#filters");
const search = document.querySelector("#search");
const period = document.querySelector("#year");
const periodParam = isIpHub ? "month" : "year";
const platform = document.querySelector("#platform");
const sort = document.querySelector("#sort");
const categoryButtons = [...form.querySelectorAll("[data-category]")];
const grid = document.querySelector("#resources-grid");
const resultCount = document.querySelector("#result-count");
const clear = document.querySelector("#reset-filters");
const empty = document.querySelector("#empty-state");
const loadRow = document.querySelector("#load-row");
const loadMore = document.querySelector("#load-more");
const resourceTemplate = document.querySelector("#resource-template");
const resourceDialog = document.querySelector("#resource-dialog");
const shareDialog = document.querySelector("#share-dialog");
const shareInput = document.querySelector("#share-url");
const detailShare = document.querySelector("#detail-share");
const detailFeedback = document.querySelector("#detail-feedback");
const toast = document.querySelector("#toast");
const detailImage = document.querySelector("#detail-image");
const library = document.querySelector("#library");
const libraryTitle = document.querySelector("#library-title");

let selectedCategory = "all";
let shown = 0;
let results = [];
let returnFocus = null;
let toastTimer;

// Creator posts can reuse the product model when the official catalog has the same dated title.
const datedTitle = item => item.date + "|" + normalize(item.title);
const officialModels = new Map(isIpHub ? window.gonsinCatalog.items.filter(item => item.model)
  .map(item => [datedTitle(item), item.model]) : []);
const keywordIndex = new Map((view.isGuide ? [] : catalog.items).map(item => {
  const tags = extractKeywords(item, officialModels.get(datedTitle(item)));
  const terms = tags.flatMap(tag => [...Object.values(tag.labels), ...tag.aliases]);
  const text = normalize([item.title, item.model, item.type, item.description, ...terms].filter(Boolean).join(" "));
  return [item.id, { tags, text: " " + text + " " }];
}));
const abbreviations = new Set(["ai", "ia", "av", "ir", "fs", "pc"]);
const periods = [...new Set(catalog.items.map(item => item.date.slice(0, isIpHub ? 7 : 4)))].sort().reverse();

function localizeMonths() {
  const monthFormat = new Intl.DateTimeFormat(view.locale, { year: "numeric", month: "long", timeZone: "UTC" });
  for (const option of period.options) {
    if (option.value) option.textContent = monthFormat.format(new Date(option.value + "-01T00:00:00Z"));
  }
}

function shareUrl(id) {
  if (isLocalFile && id) {
    const item = itemsById.get(id);
    if (item.category === "videos" && item.links.youtube) return item.links.youtube;
    return ["website", "linkedin", "facebook", "youtube", "x", "instagram", "pinterest", "tiktok", "drive", "canva"]
      .map(key => item.links[key]).find(Boolean);
  }
  return view.url({ hash: id || "" });
}

function mediaImage(item) {
  if (item.image) return assetPath(item.image.src);
  if (item.youtubeThumbnail) return "https://i.ytimg.com/vi/" + item.youtubeThumbnail + "/hqdefault.jpg";
}

function platformLinks(item) {
  const fragment = document.createDocumentFragment();
  for (const [key, label] of Object.entries(platforms)) {
    if (!item.links[key]) continue;
    const anchor = document.createElement("a");
    anchor.className = "platform-link";
    anchor.href = item.links[key];
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    anchor.textContent = label;
    anchor.setAttribute("aria-label", t("openOn", label));
    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";
    anchor.append(arrow);
    fragment.append(anchor);
  }
  return fragment;
}

function renderArchive() {
  const resources = catalog.items.filter(item => item.category !== "articles");
  document.querySelector("#post-count").textContent = resources.length;
  document.querySelector("#article-count").textContent = catalog.items.length - resources.length;

  const dates = resources.map(item => item.date).sort();
  if (!dates.length) return;
  const archive = document.querySelector("#archive-dates");
  const month = new Intl.DateTimeFormat(view.locale, { month: "short", year: "numeric", timeZone: "UTC" });
  const formatMonth = iso => month.format(new Date(iso + "T00:00:00Z"));
  const start = formatMonth(dates[0]);
  const end = formatMonth(dates.at(-1));
  archive.textContent = start === end ? start : start + " – " + end;
  archive.hidden = false;
}

function iseRegistrationLink() {
  const link = document.querySelector("#ise-registration-template").content.firstElementChild.cloneNode(true);
  link.textContent = t("iseRegister");
  return link;
}

function renderHighlights() {
  const template = document.querySelector("#highlight-template");
  const grid = document.querySelector(isIpHub ? "#ip-feature" : "#highlights-grid");
  grid.replaceChildren();
  for (const feature of catalog.featured ?? []) {
    const item = itemsById.get(feature.id);
    const cover = feature.image || item?.image;
    const source = cover ? assetPath(cover.src) : item && mediaImage(item);
    if (!item && !feature.category) continue;
    const isIse = feature === iseHighlight;
    const tile = document.createElement(isIse ? "article" : "a");
    tile.className = isIse ? "highlight ise-highlight" : "highlight";
    tile.append(template.content.cloneNode(true));
    const heading = tile.querySelector("h3");
    const link = isIse ? document.createElement("a") : tile;
    if (feature.category) {
      tile.href = view.url({ hash: "library", params: { category: feature.category } });
      tile.dataset.highlightCategory = feature.category;
    } else {
      link.href = "#" + item.id;
      link.dataset.resource = item.id;
    }
    if (source) {
      const image = tile.querySelector("img");
      image.src = source;
      image.alt = cover?.alt || "";
      image.addEventListener("error", () => { image.parentElement.hidden = true; }, { once: true });
      if (feature.category && feature.image) tile.classList.add("highlight-cover");
      if (cover?.focus === "upper") tile.classList.add("highlight-focus-upper");
    } else {
      tile.querySelector(".highlight-media").hidden = true;
    }
    if (isIse) {
      link.textContent = t("ise");
      heading.append(link);
      const caption = tile.querySelector(".highlight-caption");
      caption.append(iseRegistrationLink());
      caption.hidden = false;
    } else {
      const titleKey = { Newsletter: "newsletter", "Case Studies": "caseStudies" }[feature.title];
      heading.textContent = titleKey ? t(titleKey) : feature.title;
      if (!titleKey && item) heading.lang = view.contentLanguage;
    }
    const label = tile.querySelector(".highlight-type");
    const labelKey = { "Exhibition preview": "exhibitionPreview", "Conference solution": "conferenceSolution",
      "Project archive": "projectArchive", "Featured post": "ipFeatured" }[feature.label];
    label.textContent = labelKey ? t(labelKey) : feature.label || "";
    label.hidden = !label.textContent;
    if (feature.category && item) {
      const caption = tile.querySelector(".highlight-caption");
      const [topic, subtitle] = item.title.split(/\s+\|\s+/, 2);
      caption.textContent = feature.caption || (topic === "GONSIN" && subtitle ? subtitle : topic);
      caption.lang = view.contentLanguage;
      caption.hidden = false;
    }
    grid.append(tile);
  }
  document.querySelector("#highlights").hidden = isIpHub || !grid.childElementCount;
  if (isIpHub) grid.hidden = !grid.childElementCount;
  document.querySelector('[data-nav="highlights"]').hidden = !grid.childElementCount;
}

function renderIpProfiles() {
  const profiles = document.querySelector("#ip-profiles");
  for (const link of profiles.querySelectorAll("[data-profile]")) {
    const key = link.dataset.profile;
    const url = catalog.profiles?.[key];
    link.hidden = !url;
    if (url) {
      link.href = url;
      link.setAttribute("aria-label", t("ipProfile", view.platformNames[key]));
    }
  }
  profiles.hidden = !profiles.querySelector("a:not([hidden])");
}

function renderKeywords(list, item) {
  const language = view.locale.split("-")[0];
  list.setAttribute("aria-label", t("keywords"));
  list.replaceChildren(...keywordIndex.get(item.id).tags.map(tag => {
    const label = tag.labels[language] || tag.labels.en;
    const row = document.createElement("li");
    const button = document.createElement("button");
    button.className = "keyword";
    button.type = "button";
    button.dataset.keyword = label;
    button.setAttribute("aria-label", t("searchKeyword", label));
    button.textContent = label;
    row.append(button);
    return row;
  }));
}

function renderCard(item) {
  const card = resourceTemplate.content.firstElementChild.cloneNode(true);
  const title = card.querySelector(".resource-title");
  title.textContent = item.title;
  title.lang = view.contentLanguage;
  title.href = "#" + item.id;
  title.dataset.resource = item.id;
  const time = card.querySelector("time");
  time.dateTime = item.date;
  time.textContent = dateLabel(item.date);
  card.querySelector(".resource-type").textContent = view.type(item.type);

  if (item.model) {
    const model = card.querySelector(".resource-model");
    model.textContent = item.model;
    model.hidden = false;
  }

  renderKeywords(card.querySelector(".resource-keywords"), item);
  card.querySelector(".platform-links").append(platformLinks(item));
  const copy = card.querySelector("[data-copy]");
  copy.dataset.copy = item.id;
  copy.title = t(isLocalFile ? "copyOriginal" : "copyResource");
  copy.setAttribute("aria-label", t(isLocalFile ? "copyOriginalFor" : "copyFor", item.title));
  return card;
}

function appendPage(focusNext = false) {
  const next = results.slice(shown, shown + pageSize);
  const cards = next.map(renderCard);
  grid.append(...cards);
  shown += next.length;
  resultCount.textContent = t("resultCount", shown, results.length);
  loadRow.hidden = shown >= results.length;
  if (focusNext && cards.length) {
    cards[0].querySelector(".resource-title").focus();
  }
}

function renderResults() {
  const terms = normalize(search.value).split(" ").filter(Boolean)
    .map(term => abbreviations.has(term) ? " " + term + " " : term);
  results = catalog.items.filter(item => {
    const inCategory = selectedCategory === "all" || item.category === selectedCategory;
    return inCategory
      && (!period.value || item.date.startsWith(period.value))
      && (!platform.value || item.links[platform.value])
      && terms.every(term => keywordIndex.get(item.id).text.includes(term));
  });
  if (sort.value === "oldest") results.reverse();
  grid.replaceChildren();
  shown = 0;
  clear.hidden = !search.value.trim() && !period.value && !platform.value && sort.value === "newest" && selectedCategory === "all";
  empty.hidden = results.length > 0;
  appendPage();
}

function selectCategory(value) {
  selectedCategory = categories.has(value) ? value : "all";
  for (const button of categoryButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.category === selectedCategory));
  }
}

function initializeFilters() {
  for (const value of periods) period.add(new Option(value, value));
  for (const [key, label] of Object.entries(platforms)) platform.add(new Option(label, key));
  for (const button of categoryButtons) button.hidden = !categories.has(button.dataset.category);
  const params = new URLSearchParams(window.location.search);
  search.value = (params.get("q") || "").slice(0, 250);
  period.value = periods.includes(params.get(periodParam)) ? params.get(periodParam) : "";
  platform.value = Object.hasOwn(platforms, params.get("platform")) ? params.get("platform") : "";
  sort.value = params.get("sort") === "oldest" ? "oldest" : "newest";
  selectCategory(params.get("category"));
}

function saveFilters() {
  if (isLocalFile) return;
  const url = new URL(window.location.href);
  const values = {
    q: search.value.trim(),
    [periodParam]: period.value,
    platform: platform.value,
    sort: sort.value === "oldest" ? "oldest" : "",
    category: selectedCategory === "all" ? "" : selectedCategory,
  };
  for (const [key, value] of Object.entries(values)) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  history.replaceState(history.state, "", url);
}

function updateFilters() {
  saveFilters();
  renderResults();
}

function focusLibrary() {
  if (window.location.hash !== "#library") history.pushState(null, "", "#library");
  libraryTitle.focus({ preventScroll: true });
  library.scrollIntoView({ block: "start" });
}

function showResource(item, trigger = null) {
  returnFocus = trigger;
  const source = mediaImage(item);
  detailImage.hidden = !source;
  if (source) {
    detailImage.src = source;
    detailImage.alt = item.image?.alt || "";
  } else {
    detailImage.removeAttribute("src");
    detailImage.alt = "";
  }

  document.querySelector("#detail-meta").textContent = view.type(item.type) + " · " + dateLabel(item.date);
  document.querySelector("#detail-title").textContent = item.title;
  document.querySelector("#detail-title").lang = view.contentLanguage;
  const model = document.querySelector("#detail-model");
  model.textContent = item.model || "";
  model.hidden = !item.model;
  const description = document.querySelector("#detail-description");
  description.textContent = item.description || "";
  description.hidden = !item.description;

  renderKeywords(document.querySelector("#detail-keywords"), item);
  const links = document.querySelector("#detail-links");
  links.replaceChildren(platformLinks(item));
  if (item.id === iseHighlight?.id) {
    const registration = iseRegistrationLink();
    registration.classList.add("platform-link");
    links.prepend(registration);
  }
  detailShare.dataset.copy = item.id;
  detailFeedback.textContent = "";
  if (!resourceDialog.open) resourceDialog.showModal();
}

function followHash() {
  const item = itemsById.get(window.location.hash.slice(1));
  if (item) {
    if (!resourceDialog.open || detailShare.dataset.copy !== item.id) showResource(item);
  } else if (resourceDialog.open) {
    resourceDialog.close();
  }
}

function openResource(link) {
  const id = link.dataset.resource;
  const hash = "#" + id;
  if (window.location.hash !== hash) {
    history.pushState({ resource: id, previousHash: window.location.hash }, "", hash);
  }
  showResource(itemsById.get(id), link);
}

function closeResource() {
  const focusTarget = returnFocus;
  if (itemsById.has(window.location.hash.slice(1))) {
    const previousHash = history.state?.previousHash || "#library";
    history.replaceState(null, "", previousHash);
  }
  if (focusTarget?.isConnected) {
    focusTarget.focus({ preventScroll: true });
  } else if (!focusTarget && !itemsById.has(window.location.hash.slice(1))) {
    libraryTitle.focus();
  }
  returnFocus = null;
}

function notifyCopy(id) {
  if (resourceDialog.open) {
    detailFeedback.textContent = t("copied");
    return;
  }
  const pageCopyMessage = view.isGuide ? "guideCopied" : isIpHub ? "ipCopied" : "libraryCopied";
  toast.textContent = t(isLocalFile ? "originalCopied" : id ? "resourceCopied" : pageCopyMessage);
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => { toast.textContent = ""; }, 3000);
}

async function copyLink(id) {
  const url = shareUrl(id);
  try {
    await navigator.clipboard.writeText(url);
    notifyCopy(id);
  } catch {
    shareInput.value = url;
    shareDialog.showModal();
    shareInput.focus();
    shareInput.select();
  }
}

form.addEventListener("submit", event => event.preventDefault());
search.addEventListener("input", updateFilters);
form.addEventListener("change", event => {
  if (event.target.matches("select")) updateFilters();
});
form.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  selectCategory(button.dataset.category);
  updateFilters();
});
clear.addEventListener("click", () => {
  form.reset();
  selectCategory("all");
  updateFilters();
  search.focus();
});
loadMore.addEventListener("click", () => appendPage(true));

document.addEventListener("click", event => {
  const resourceLink = event.target.closest("[data-resource]");
  const highlightLink = event.target.closest("[data-highlight-category]");
  const keywordButton = event.target.closest("[data-keyword]");
  const unmodified = !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey;
  if (keywordButton) {
    if (resourceDialog.open) {
      returnFocus = libraryTitle;
      resourceDialog.close();
    }
    search.value = keywordButton.dataset.keyword;
    updateFilters();
    focusLibrary();
    return;
  }
  if (highlightLink && unmodified) {
    event.preventDefault();
    form.reset();
    selectCategory(highlightLink.dataset.highlightCategory);
    updateFilters();
    focusLibrary();
    return;
  }
  if (resourceLink && unmodified) {
    event.preventDefault();
    openResource(resourceLink);
    return;
  }
  const copy = event.target.closest("[data-copy]");
  if (copy) copyLink(copy.dataset.copy);
  const close = event.target.closest("[data-close]");
  if (close) close.closest("dialog").close();
});
for (const dialog of [resourceDialog, shareDialog]) {
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
}
resourceDialog.addEventListener("close", closeResource);
detailImage.addEventListener("error", () => { detailImage.hidden = true; });
if (!view.isGuide) window.addEventListener("hashchange", followHash);

if ("IntersectionObserver" in window) {
  const contactShortcut = document.querySelector(".contact-shortcut");
  const contactVisibility = new IntersectionObserver(([entry]) => {
    contactShortcut.hidden = entry.isIntersecting;
  });
  contactVisibility.observe(document.querySelector(".footer-details"));
}

if (isLocalFile) {
  document.querySelector(".header-share").hidden = true;
  document.querySelector("#detail-copy-label").textContent = t("copyOriginal");
}

function renderLibrary() {
  if (isMainLibrary) renderArchive();
  if (isIpHub) {
    localizeMonths();
    renderIpProfiles();
  }
  renderHighlights();
  renderResults();
}

document.addEventListener("gonsinlocalechange", () => {
  if (view.isGuide) return;
  dateFormat = newDateFormat();
  if (isLocalFile) document.querySelector("#detail-copy-label").textContent = t("copyOriginal");
  renderLibrary();
});

if (!view.isGuide) {
  initializeFilters();
  renderLibrary();
  followHash();
}
