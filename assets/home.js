// Message path: tabs, pager and the server / DM switch.
(() => {
  const list = document.querySelector(".steps");
  if (!list) return;
  const tabs = [...list.querySelectorAll("button")];
  const panels = tabs.map((t) => document.getElementById(t.getAttribute("aria-controls")));
  const prev = document.getElementById("prev");
  const next = document.getElementById("next");
  let current = 0;

  list.setAttribute("role", "tablist");
  list.querySelectorAll("li").forEach((li) => li.setAttribute("role", "presentation"));
  tabs.forEach((t) => t.setAttribute("role", "tab"));
  panels.forEach((p, i) => { p.setAttribute("role", "tabpanel"); p.setAttribute("aria-labelledby", tabs[i].id); p.tabIndex = 0; });

  const select = (i, animate = true) => {
    current = i;
    tabs.forEach((t, n) => {
      const on = n === i;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      panels[n].hidden = !on;
      panels[n].classList.toggle("enter", on && animate);
    });
    prev.disabled = i === 0;
    next.disabled = i === tabs.length - 1;
  };

  tabs.forEach((t, i) => t.addEventListener("click", () => select(i)));
  list.addEventListener("keydown", (e) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    let i = null;
    if (step) i = (current + step + tabs.length) % tabs.length;
    if (e.key === "Home") i = 0;
    if (e.key === "End") i = tabs.length - 1;
    if (i === null) return;
    e.preventDefault();
    select(i);
    tabs[i].focus();
  });
  prev.addEventListener("click", () => select(current - 1));
  next.addEventListener("click", () => select(current + 1));

  const where = [...document.querySelectorAll('input[name="where"]')];
  const apply = () => {
    const value = where.find((r) => r.checked).value;
    document.querySelectorAll("[data-where]").forEach((el) => { el.hidden = el.dataset.where !== value; });
  };
  where.forEach((r) => r.addEventListener("change", apply));
  apply();
  select(0, false);
})();

// Copy command buttons.
(() => {
  const status = document.getElementById("copy-status");
  const fallback = (text) => {
    const area = document.createElement("textarea");
    area.value = text;
    area.style.cssText = "position:fixed;opacity:0";
    document.body.append(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  };
  document.querySelectorAll(".cmd").forEach((button) => {
    const label = button.querySelector("small");
    let timer;
    button.addEventListener("click", async () => {
      const text = button.querySelector("code").textContent;
      let ok = false;
      try { await navigator.clipboard.writeText(text); ok = true; }
      catch { ok = fallback(text); }
      button.focus();
      clearTimeout(timer);
      button.classList.toggle("done", ok);
      label.textContent = ok ? "Copied" : "Copy";
      status.textContent = "";
      if (ok) {
        status.style.color = "var(--ink-soft)";
        status.textContent = `${text} copied. Paste it into Discord.`;
      } else {
        status.style.color = "";
        status.textContent = `Your browser blocked copying. Select ${text} and copy it yourself.`;
      }
      timer = setTimeout(() => { button.classList.remove("done"); label.textContent = "Copy"; }, 2000);
    });
  });
})();

// Home page examples: pressed buttons choose which sample is visible.
(() => {
  const press = (buttons, chosen) => buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === chosen)));
  const chips = [...document.querySelectorAll("[data-demo]")];
  chips.forEach((chip) => chip.addEventListener("click", () => {
    press(chips, chip);
    document.querySelectorAll("[data-turn]").forEach((turn) => {
      const on = turn.dataset.turn === chip.dataset.demo;
      turn.hidden = !on;
      turn.classList.toggle("enter", on);
    });
  }));
  const triggers = [...document.querySelectorAll("[data-trigger]")];
  triggers.forEach((t) => t.addEventListener("click", () => {
    press(triggers, t);
    document.querySelectorAll("[data-shows]").forEach((el) => { el.hidden = el.dataset.shows !== t.dataset.trigger; });
  }));
})();

// Docs contents list: collapsed on small screens.
(() => {
  const toc = document.querySelector(".toc");
  if (!toc) return;
  const narrow = matchMedia("(max-width: 900px)");
  const fit = () => { toc.open = !narrow.matches; };
  narrow.addEventListener("change", fit);
  fit();
})();
