// =========================================================================
// Reel.gg download. Empty url = "coming soon" everywhere on the site.
// To release: fill in all three values. Nothing else has to change.
// =========================================================================
const REEL_DOWNLOAD = {
  url: "",      // full https address of the installer
  version: "",  // for example "1.1.1"
  size: "",     // for example "72 MB"
};

if (/^https:\/\//.test(REEL_DOWNLOAD.url)) {
  document.querySelectorAll("[data-reel]").forEach((el) => { el.hidden = el.dataset.reel !== "live"; });
  document.querySelectorAll("[data-reel-link]").forEach((el) => { el.href = REEL_DOWNLOAD.url; });
  document.querySelectorAll("[data-reel-meta]").forEach((el) => {
    el.textContent = `Version ${REEL_DOWNLOAD.version}, ${REEL_DOWNLOAD.size}. No account and no watermark. Clips stay on your PC.`;
  });
}

// =========================================================================
// Easy-to-edit fundraising & store configuration
// =========================================================================
const CODE_SIGNING_GOAL = {
  raised: 0,
  target: 150,
  currency: "€",
  kofiUrl: "https://ko-fi.com/moodidepth",
};

// Replace this with your direct Ko-fi Shop / Gumroad / Payhip item link once live.
const PACK_CHECKOUT_URL = "https://ko-fi.com/moodidepth/shop";

// Hydrate Windows Code-Signing Goal bars & checkout links across index.html / packs.html.
(() => {
  const pct = Math.max(0, Math.min(100, Math.round((CODE_SIGNING_GOAL.raised / Math.max(1, CODE_SIGNING_GOAL.target)) * 100)));
  const label = `${CODE_SIGNING_GOAL.currency}${CODE_SIGNING_GOAL.raised} / ${CODE_SIGNING_GOAL.currency}${CODE_SIGNING_GOAL.target} raised`;
  document.querySelectorAll("[data-goal-fill]").forEach((el) => {
    el.style.width = `${Math.max(4, pct)}%`;
  });
  document.querySelectorAll("[data-goal-track]").forEach((el) => {
    el.setAttribute("aria-valuenow", String(CODE_SIGNING_GOAL.raised));
    el.setAttribute("aria-valuemax", String(CODE_SIGNING_GOAL.target));
  });
  document.querySelectorAll("[data-goal-label]").forEach((el) => {
    el.textContent = label;
  });
  document.querySelectorAll("[data-kofi-url]").forEach((el) => {
    el.href = CODE_SIGNING_GOAL.kofiUrl;
  });
  document.querySelectorAll("[data-pack-checkout]").forEach((el) => {
    el.href = PACK_CHECKOUT_URL;
  });
})();

// Post-download drawer/modal wiring (never blocks the actual download navigation).
const thanksModal = document.getElementById("thanks-modal");
function openThanksModal() {
  if (thanksModal && !thanksModal.open) {
    thanksModal.showModal();
  }
}
if (thanksModal) {
  thanksModal.addEventListener("click", (e) => {
    if (e.target === thanksModal) thanksModal.close();
  });
}

// Point the download button at the newest release's installer. The
// /releases/latest API skips pre-releases, so list releases instead. Without
// JS or on any error the button keeps linking to the releases page.
(async () => {
  const btn = document.getElementById("dl-btn");
  const meta = document.getElementById("dl-meta");
  if (!btn || !meta) return;
  btn.addEventListener("click", openThanksModal);
  try {
    const r = await fetch("https://api.github.com/repos/moodidepth/depthcut/releases?per_page=10", {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!r.ok) return;
    const rel = (await r.json()).find((x) => !x.draft);
    if (!rel) return;
    const setup = rel.assets.find((a) => /-win64-setup\.exe$/i.test(a.name));
    const zip = rel.assets.find((a) => /-win64-portable\.zip$/i.test(a.name));
    if (!setup) return;
    btn.href = setup.browser_download_url;
    const mb = (n) => `${Math.round(n / 1048576)} MB`;
    meta.textContent = "";
    meta.append(`Version ${rel.tag_name}, installer ${mb(setup.size)}`);
    if (zip) {
      const a = document.createElement("a");
      a.href = zip.browser_download_url;
      a.textContent = `portable zip ${mb(zip.size)}`;
      a.addEventListener("click", openThanksModal);
      meta.append(" or ", a);
    }
    const notes = document.createElement("a");
    notes.href = rel.html_url;
    notes.textContent = "release notes";
    meta.append(". See the ", notes);
  } catch {
    /* keep the static fallback */
  }
})();

// Screenshot lightbox.
const viewer = document.getElementById("viewer");
if (viewer) {
  document.querySelectorAll(".zoom").forEach((b) =>
    b.addEventListener("click", () => {
      const img = viewer.querySelector("img");
      img.src = b.dataset.full;
      img.alt = b.querySelector("img").alt;
      viewer.showModal();
    }),
  );
  viewer.addEventListener("click", (e) => {
    if (e.target === viewer) viewer.close();
  });
}

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Light and dark. The first look follows Windows, the button is remembered.
const root = document.documentElement;
function applyTheme() {
  const theme = root.dataset.theme;
  document.querySelectorAll("img[data-dark]").forEach((img) => {
    if (img.getAttribute("src") !== img.dataset[theme]) img.src = img.dataset[theme];
  });
  document.querySelector('meta[name="theme-color"]').content = theme === "light" ? "#cfcbe9" : "#4a4576";
}
applyTheme();
document.querySelector(".theme").addEventListener("click", () => {
  const next = root.dataset.theme === "light" ? "dark" : "light";
  const change = () => { root.dataset.theme = next; applyTheme(); };
  if (document.startViewTransition && !calm) document.startViewTransition(change);
  else change();
  try { localStorage.setItem("theme", next); } catch { /* private window */ }
});

// Notch: shows which part of the page you are in, and opens as a menu.
const notch = document.querySelector(".notch");
if (notch) {
  const links = [...notch.querySelectorAll("nav a")];
  const dots = [...notch.querySelectorAll(".dots i")];
  const parts = links.map((a) => document.getElementById(a.hash.slice(1)));
  const where = notch.querySelector(".where");
  const update = () => {
    let now = 0;
    parts.forEach((p, i) => { if (p.getBoundingClientRect().top < innerHeight * 0.4) now = i; });
    if (scrollY + innerHeight > root.scrollHeight - 4) now = parts.length - 1;
    dots.forEach((d, i) => d.classList.toggle("on", i === now));
    links.forEach((a, i) => a.classList.toggle("on", i === now));
    where.textContent = links[now].textContent;
  };
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  update();
  notch.addEventListener("click", (e) => { if (e.target.closest("nav a")) notch.open = false; });
  document.addEventListener("click", (e) => { if (!notch.contains(e.target)) notch.open = false; });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && notch.open) { notch.open = false; notch.querySelector("summary").focus(); }
  });
}

// Dock: steps aside while you read on, comes back when you scroll up or point at the edge.
const dock = document.querySelector(".dock");
if (dock) {
  let last = scrollY;
  addEventListener("scroll", () => {
    const end = scrollY + innerHeight > root.scrollHeight - 160;
    if (scrollY < 160 || end || scrollY < last - 4) dock.classList.remove("away");
    else if (scrollY > last + 4) dock.classList.add("away");
    last = scrollY;
  }, { passive: true });
  addEventListener("pointermove", (e) => {
    if (e.pointerType === "mouse" && e.clientY > innerHeight - 24) dock.classList.remove("away");
  }, { passive: true });

  if (matchMedia("(hover: hover) and (min-width: 621px)").matches && !calm) {
    const icons = [...dock.querySelectorAll("a")];
    dock.addEventListener("pointermove", (e) => icons.forEach((a) => {
      const r = a.getBoundingClientRect();
      const near = Math.max(0, 1 - Math.abs(e.clientX - r.left - r.width / 2) / 130);
      a.style.setProperty("--s", (1 + 0.42 * near * near * (3 - 2 * near)).toFixed(3));
    }));
    dock.addEventListener("pointerleave", () => icons.forEach((a) => a.style.removeProperty("--s")));
  }
}

// The montage only loads and plays while it is on screen.
if (!calm && "IntersectionObserver" in window) {
  const seen = new IntersectionObserver((list) => list.forEach(({ target, isIntersecting }) => {
    if (isIntersecting) target.play().catch(() => {});
    else target.pause();
  }), { threshold: 0.35 });
  document.querySelectorAll("video[loop]").forEach((v) => seen.observe(v));
}
