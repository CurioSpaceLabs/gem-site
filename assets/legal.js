// Language switching, contents highlighting and print for the legal pages.
(() => {
  const root = document.documentElement;
  const titles = JSON.parse(document.getElementById("titles").textContent);
  const articles = { en: document.querySelector('article[data-doc="en"]'), id: document.querySelector('article[data-doc="id"]') };
  const switches = [...document.querySelectorAll(".lang a")];
  const toTop = document.querySelector(".to-top");
  const narrow = matchMedia("(max-width: 900px)");

  const tocs = [...document.querySelectorAll(".toc")];
  const fitToc = () => tocs.forEach((t) => { t.open = !narrow.matches; });
  narrow.addEventListener("change", fitToc);
  fitToc();
  tocs.forEach((t) => t.addEventListener("click", (e) => {
    const link = e.target.closest("a");
    if (!link || !narrow.matches) return;
    // Close first, then jump, so the collapsing list does not shift the target.
    e.preventDefault();
    t.open = false;
    const id = link.hash.slice(1);
    history.pushState(null, "", link.hash);
    document.getElementById(id).scrollIntoView();
  }));

  const show = (lang, remember) => {
    root.dataset.lang = lang;
    document.title = titles[lang];
    switches.forEach((a) => a.setAttribute("aria-current", String(a.dataset.set === lang)));
    document.querySelectorAll("[data-alt-hash]").forEach((a) => {
      a.hash = lang === "id" ? "bahasa-indonesia" : "";
    });
    if (remember) { try { localStorage.setItem("gem-lang", lang); } catch {} }
    spy();
  };

  const langOfHash = () => {
    const el = location.hash && document.getElementById(location.hash.slice(1));
    const holder = el && el.closest("[data-doc]");
    return holder ? holder.dataset.doc : null;
  };

  const spy = () => {
    const lang = root.dataset.lang;
    const headings = [...articles[lang].querySelectorAll("h2")];
    let active = headings[0];
    for (const h of headings) if (h.getBoundingClientRect().top <= 140) active = h;
    if (innerHeight + scrollY >= document.body.scrollHeight - 4) active = headings.at(-1);
    document.querySelectorAll(`.toc[data-doc="${lang}"] a`).forEach((a) => {
      a.setAttribute("aria-current", String(a.hash === "#" + active.id));
    });
    toTop.hidden = scrollY < 900;
  };

  let queued = false;
  addEventListener("scroll", () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; spy(); });
  }, { passive: true });

  switches.forEach((a) => a.addEventListener("click", (e) => {
    e.preventDefault();
    const lang = a.dataset.set;
    history.pushState(null, "", a.hash);
    show(lang, true);
    scrollTo({ top: 0 });
  }));

  const follow = () => {
    const lang = langOfHash();
    if (!lang) return;
    show(lang, false);
    const id = location.hash.slice(1);
    if (id !== "english" && id !== "bahasa-indonesia") document.getElementById(id).scrollIntoView();
  };
  addEventListener("hashchange", follow);
  addEventListener("popstate", () => { follow(); if (!location.hash) show("en", false); });

  document.querySelector(".print").addEventListener("click", () => print());

  show(langOfHash() || root.dataset.lang, false);
  if (langOfHash()) requestAnimationFrame(follow);
})();
