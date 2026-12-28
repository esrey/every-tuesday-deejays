"use strict";
const list = document.getElementById("mix-list");
const groups = Array.isArray(window.ETD_SOUNDCLOUD) ? window.ETD_SOUNDCLOUD : [];
function safeURL(raw) {
  try {
    const u = new URL(raw);
    return u.protocol === "https:" && !u.username && !u.password ? u : null;
  } catch { return null; }
}
function publicURL(raw) {
  const u = safeURL(raw);
  // Public profile, track, playlist or share link. No downloading audio.
  if (!u) return null;
  if (["on.soundcloud.com", "soundcloud.app.goo.gl"].includes(u.hostname)) return u;
  if (["soundcloud.com", "www.soundcloud.com"].includes(u.hostname) &&
      u.pathname.split("/").filter(Boolean).length >= 1) return u;
  return null;
}
function playerURL(mix) {
  const direct = safeURL(mix.embedUrl);
  if (direct && direct.hostname === "w.soundcloud.com" && direct.pathname === "/player/") {
    direct.searchParams.set("auto_play", "false");
    return direct;
  }
  const publicLink = publicURL(mix.url);
  if (!publicLink) return null;
  const player = new URL("https://w.soundcloud.com/player/");
  player.search = new URLSearchParams({
    url: publicLink.href, color: "#a064ff", auto_play: "false",
    hide_related: "true", show_comments: "false", show_user: "true",
    show_reposts: "false", show_teaser: "true", visual: "true"
  });
  return player;
}
// Ask the public oEmbed service for the canonical profile widget URL.
// Only the verified iframe src is used; returned HTML is never injected.
async function resolveProfile(mix, frame) {
  const link = publicURL(mix.url);
  if (!link) return;
  const endpoint = new URL("https://soundcloud.com/oembed");
  endpoint.search = new URLSearchParams({
    url: link.href, format: "json", maxheight: "450", color: "a064ff",
    auto_play: "false", show_comments: "false"
  });
  try {
    const response = await fetch(endpoint, {credentials: "omit"});
    if (!response.ok) return;
    const result = await response.json();
    if (typeof result.html !== "string") return;
    const parsed = new DOMParser().parseFromString(result.html, "text/html");
    const source = safeURL(parsed.querySelector("iframe")?.getAttribute("src"));
    if (!source || source.hostname !== "w.soundcloud.com" || source.pathname !== "/player/") return;
    source.searchParams.set("auto_play", "false");
    frame.src = source.href;
  } catch { /* Keep the direct widget and public profile fallback link. */ }
}
function make(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}
for (const group of groups) {
  const section = make("section", "mix-group");
  section.id = group.id;
  const heading = make("h2", "", group.name);
  section.append(heading);
  const grid = make("div", "mix-grid");
  for (const mix of Array.isArray(group.mixes) ? group.mixes : []) {
    const src = playerURL(mix);
    if (!src) continue;
    const card = make("article", "mix-card");
    const title = make("h3", "", mix.title || group.name + " mix");
    const frame = document.createElement("iframe");
    frame.title = title.textContent + " — SoundCloud player";
    frame.width = "100%";
    frame.height = mix.profile ? "450" : "300";
    frame.loading = "lazy";
    frame.allow = "autoplay";
    frame.src = src.href;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    card.append(title, frame);
    if (mix.profile) { card.classList.add("featured-mix"); resolveProfile(mix, frame); }
    const link = publicURL(mix.url);
    if (link) {
      const a = make("a", "mix-link", "Open on SoundCloud ↗");
      a.href = link.href; a.target = "_blank"; a.rel = "noopener noreferrer";
      card.append(a);
    }
    grid.append(card);
  }
  if (grid.childElementCount) section.append(grid);
  else continue;
  list.append(section);
}
if (!list.childElementCount) list.append(make("p", "mix-empty", "Mixes coming soon."));
