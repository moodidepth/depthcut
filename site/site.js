// Motion. Windows' "animations off" keeps everything still. ?motion=on turns
// motion on in this browser anyway, ?motion=off takes that back.
const motionAsked = new URLSearchParams(location.search).get("motion");
let motionOn = motionAsked === "on";
try {
  if (motionAsked === "on") localStorage.setItem("motion", "on");
  else if (motionAsked === "off") localStorage.removeItem("motion");
  else motionOn = localStorage.getItem("motion") === "on";
} catch { /* private window */ }
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const calm = reduced.matches && !motionOn;
const showMotion = () => { document.documentElement.dataset.motion = reduced.matches && !motionOn ? "off" : "on"; };
showMotion();
reduced.addEventListener("change", showMotion);

// =========================================================================
// Reel.gg download. Empty version = "coming soon" everywhere on the site.
// New release: change version, size and sha256 here. Nothing else.
// =========================================================================
const REEL_DOWNLOAD = {
  version: "1.0.2",
  size: "55 MB",
  sha256: "578fd6ecc7b34066ee5ae3a3c11ba572ddb941ff99739969f61d11601fc1631f",  // of the installer
};

if (REEL_DOWNLOAD.version) {
  const { version, size, sha256 } = REEL_DOWNLOAD;
  const url = `https://api.depthcut.com/v1/reel/releases/Reel-v${version}-win64-setup.exe`;
  document.querySelectorAll("[data-reel]").forEach((el) => { el.hidden = el.dataset.reel !== "live"; });
  document.querySelectorAll("[data-reel-link]").forEach((el) => { el.href = url; });
  document.querySelectorAll("[data-reel-meta]").forEach((el) => {
    el.textContent = ["Version " + version, "Windows 10/11, 64-bit", size].filter(Boolean).join(" · ") + ". No account and no watermark.";
  });
  document.querySelectorAll("[data-reel-sha]").forEach((el) => { el.hidden = !sha256; });
  document.querySelectorAll("[data-reel-hash]").forEach((el) => { el.textContent = sha256; });
  document.querySelectorAll("[data-reel-file]").forEach((el) => { el.textContent = url.split("/").pop(); });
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
  document.querySelectorAll("video[loop]:not([data-clip])").forEach((v) => seen.observe(v));
}

// Smooth scrolling: the mouse wheel glides, and links to a section on this
// page ease there. Touch, touchpads and the keyboard stay as the browser does them.
(() => {
  const page = document.documentElement;
  const still = () => reduced.matches && !motionOn;
  page.dataset.glide = ""; // stops CSS scroll-behavior from fighting the script

  let frame = 0; // running animation frame, 0 while at rest
  let set = 0; // where the last step really left the page
  let target = 0; // where the wheel is heading
  let pos = 0;
  let padUntil = 0;

  const max = () => Math.max(0, page.scrollHeight - page.clientHeight);
  const clamp = (y) => Math.max(0, Math.min(max(), y));
  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };
  // Calls step(time) every frame until it returns false, or until something
  // else (scrollbar, keyboard) has moved the page.
  const run = (step) => {
    stop();
    set = scrollY;
    const tick = (time) => {
      if (Math.abs(scrollY - set) > 2) { frame = 0; return; }
      const [y, more] = step(time);
      scrollTo({ top: y, behavior: "instant" });
      set = scrollY;
      frame = more ? requestAnimationFrame(tick) : 0;
    };
    frame = requestAnimationFrame(tick);
  };

  let wheeling = false;
  const wheelTo = (delta) => {
    if (!frame || !wheeling || Math.abs(scrollY - set) > 2) {
      pos = target = scrollY;
    } else if (delta * (target - pos) < 0) {
      target = pos; // turned around: no leftover from the other direction
    }
    target = clamp(target + delta);
    if (frame && wheeling) return;
    wheeling = true;
    let before;
    run((time) => {
      const dt = before === undefined ? 16.7 : Math.min(64, time - before);
      before = time;
      target = clamp(target);
      pos += (target - pos) * (1 - Math.exp(-dt / 140));
      const more = Math.abs(target - pos) > 0.5;
      return [more ? pos : target, more];
    });
  };

  // Something under the pointer that scrolls by itself keeps the wheel.
  const scrollsItself = (node) => {
    for (let el = node instanceof Element ? node : null; el && el !== document.body && el !== page; el = el.parentElement) {
      if (el.scrollHeight > el.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(el).overflowY)) return true;
    }
    return false;
  };

  // A mouse wheel reports lines or pages, or whole notches: wheelDelta in
  // steps of 120 and a sizeable delta. Touchpads send small or uneven values.
  const fromMouse = (e, mode) => {
    if (mode !== 0) return true;
    const raw = Math.abs(e.wheelDeltaY || 0);
    return raw >= 120 && raw % 120 === 0 && Math.abs(e.deltaY) >= 50;
  };

  addEventListener("wheel", (e) => {
    const mode = e.deltaMode; // read first: Firefox then keeps its line units
    if (still() || e.defaultPrevented || !e.cancelable || e.ctrlKey || e.shiftKey || e.deltaX || !e.deltaY) return stop();
    const mouse = fromMouse(e, mode);
    // one touchpad-like event keeps the rest of that swipe native
    if (!mouse || (mode === 0 && e.timeStamp < padUntil)) {
      padUntil = e.timeStamp + 400;
      return stop();
    }
    if (document.querySelector("dialog[open]") || scrollsItself(e.target) ||
        getComputedStyle(document.body).overflowY === "hidden" || getComputedStyle(page).overflowY === "hidden") return stop();
    e.preventDefault();
    wheelTo(e.deltaY * (mode === 1 ? 40 : mode === 2 ? innerHeight * 0.9 : 1));
  }, { passive: false });

  ["keydown", "pointerdown", "touchstart"].forEach((type) => addEventListener(type, stop, { capture: true, passive: true }));

  // Where a section rests at the top. Uses the layout position, so the reveal
  // animation's offset doesn't count.
  const restingPlace = (el) => {
    let y = 0;
    for (let n = el; n; n = n.offsetParent) y += n.offsetTop;
    const px = (v) => parseFloat(v) || 0;
    return clamp(y - px(getComputedStyle(el).scrollMarginTop) - px(getComputedStyle(page).scrollPaddingTop));
  };
  const samePath = (p) => p.replace(/\/index\.html$/, "/");

  addEventListener("click", (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.shiftKey || e.metaKey || e.altKey || still()) return;
    const link = e.target.closest?.("a[href]");
    if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;
    const url = new URL(link.href);
    if (!url.hash || url.origin !== location.origin || url.search !== location.search || samePath(url.pathname) !== samePath(location.pathname)) return;
    const el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
    if (!el && url.hash !== "#top") return;
    e.preventDefault();
    // full path: a bare hash would be resolved against <base href="/">
    if (url.hash !== location.hash) history.pushState(null, "", location.pathname + location.search + url.hash);

    // focus moves to the section, as with a normal link
    const focus = el || document.body;
    if (!focus.hasAttribute("tabindex") && focus.tabIndex < 0) {
      focus.setAttribute("tabindex", "-1");
      focus.dataset.glideFocus = "";
      focus.addEventListener("blur", () => {
        focus.removeAttribute("tabindex");
        delete focus.dataset.glideFocus;
      }, { once: true });
    }
    focus.focus({ preventScroll: true });

    const from = scrollY;
    const to = () => (el ? restingPlace(el) : 0);
    const time = 800 + Math.min(400, Math.abs(to() - from) / 8);
    let start;
    wheeling = false;
    run((now) => {
      start ??= now - 16.7;
      const t = Math.min(1, (now - start) / time);
      const k = t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
      return [from + (to() - from) * k, t < 1];
    });
  });
})();

// A link to a question opens it.
const openQuestion = (hash) => {
  const el = hash.length > 1 && document.getElementById(hash.slice(1));
  if (el instanceof HTMLDetailsElement && el.closest(".faq")) el.open = true;
};
openQuestion(location.hash);
addEventListener("hashchange", () => openQuestion(location.hash));
addEventListener("click", (e) => {
  const link = e.target.closest?.("a[href*='#']");
  if (link) openQuestion(new URL(link.href).hash);
}, { capture: true });

// Silent clip: loads when it comes into view, plays only while visible, and
// waits for the button when motion is off.
document.querySelectorAll("video[data-clip]").forEach((video) => {
  const button = video.parentElement.querySelector("[data-clip-toggle]");
  let paused = calm; // the visitor's choice
  const load = () => { if (!video.src) video.src = video.dataset.clip; };
  const show = () => { button.textContent = video.paused ? "Play" : "Pause"; };
  const play = () => { load(); video.play().catch(show); };
  video.addEventListener("play", show);
  video.addEventListener("pause", show);
  button.addEventListener("click", () => {
    paused = !video.paused;
    if (paused) video.pause(); else play();
  });
  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) video.pause();
    else if (!paused) play();
  }, { threshold: 0.35 }).observe(video);
});
