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
    meta.append(`${rel.tag_name} · installer, ${mb(setup.size)}`);
    if (zip) {
      const a = document.createElement("a");
      a.href = zip.browser_download_url;
      a.textContent = `portable zip (${mb(zip.size)})`;
      a.addEventListener("click", openThanksModal);
      meta.append(" · or ", a);
    }
    const notes = document.createElement("a");
    notes.href = rel.html_url;
    notes.textContent = "release notes";
    meta.append(" · ", notes);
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

// Preview loop: no autoplay for people who asked for reduced motion.
if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll("video[autoplay]").forEach((v) => {
    v.removeAttribute("autoplay");
    v.pause();
    v.controls = true;
  });
}
