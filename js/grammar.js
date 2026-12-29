/* Gramatika – skaidrojums un vingrinājumi (data/grammar.js). Lieto window.App (js/app.js). */
(function () {
  "use strict";

  const A = () => window.App;
  const KEY = "grammar.v1";              // progress, kopīgs visiem līmeņiem
  const topics = () => (window.GRAMMAR || { topics: [] }).topics;
  const topic = (id) => topics().find((t) => t.id === id);
  let stats = null;                       // stats[topicId|index] = { c, w, last }
  let ses = null;                         // current exercise session
  const st = () => (stats || (stats = A().load(KEY, {})));
  const k = (t, i) => `${t.id}|${i}`;

  function progress(t) {
    const s = st();
    let ok = 0, wrong = 0, seen = 0;
    t.items.forEach((_, i) => { const x = s[k(t, i)]; if (x) { seen++; if (x.last) ok++; else wrong++; } });
    return { ok, wrong, seen, pct: Math.round((ok / t.items.length) * 100) };
  }
  const mistakes = (t) => t.items.map((_, i) => i).filter((i) => { const x = st()[k(t, i)]; return x && x.last === false; });

  /* ---------- views ---------- */
  function viewList() {
    const { app, esc, setHeader } = A();
    setHeader("Gramatika", true);
    app.innerHTML = `
      <p class="lead">Izvēlies tēmu. Vispirms izlasi noteikumus, tad pildi vingrinājumus. Kļūdu skaidrojumi – angliski.</p>
      <div class="word-list">${topics().map((t) => {
        const p = progress(t);
        const status = p.wrong ? "bad" : p.pct === 100 ? "ok" : p.seen ? "mid" : "";
        return `<button class="word-row" data-go="#/grammar/${esc(t.id)}">
          <span class="dot ${status}" aria-hidden="true"></span>
          <span class="wr-main"><strong>${esc(t.title)}</strong><span class="sub-line">${esc(t.sub)} · ${t.items.length} teikumi</span><span class="bar"><i style="width:${p.pct}%"></i></span></span>
          <span class="wr-pct">${p.wrong ? `<span class="err">${p.wrong} ✗</span>` : `${p.pct}%`}</span></button>`;
      }).join("")}</div>
      <p class="hint">Vairāk tēmu tiks pievienots vēlāk.</p>`;
  }

  function pyramid(t) {
    const { esc } = A();
    const n = t.pyramid.length;
    const poly = (i) => {
      const a = 50 * i / n, b = 50 * (i + 1) / n;
      return `polygon(${50 - a}% 0, ${50 + a}% 0, ${50 + b}% 100%, ${50 - b}% 100%)`;
    };
    return `<div class="pyr" role="img" aria-label="AT – exact time and specific place; ON – day and street or floor; IN – month, year, season and city, country, continent">
      <div class="pyr-head"><span>Time ⏰</span><span></span><span>Place 📍</span></div>
      ${t.pyramid.map((r, i) => `<div class="pyr-row">
          <span class="pyr-l">${esc(r.time)}</span>
          <span class="pyr-band b${i}" style="clip-path:${poly(i)}"><b>${esc(r.word)}</b></span>
          <span class="pyr-r">${esc(r.place)}</span>
        </div>`).join("")}
      <div class="pyr-foot"><span>small, exact</span><span>↓</span><span>big, general</span></div>
    </div>`;
  }

  function viewTopic(id) {
    const { app, esc, setHeader, speakBtn } = A();
    const t = topic(id);
    if (!t) { location.replace("#/grammar"); return; }
    setHeader(t.title, true);
    const p = progress(t), m = mistakes(t);
    const kinds = [...new Set(t.rules.map((r) => r.kind))];
    app.innerHTML = `
      <div class="card">
        <p class="qtype">${esc(t.sub)}</p>
        <p class="g-intro">${esc(t.intro)}</p>
        <p class="lv">${esc(t.lv)}</p>
        ${t.pyramid ? pyramid(t) : ""}
      </div>
      <div class="card stats">
        <div class="stat"><b>${p.pct}%</b><span>pareizi</span></div>
        <div class="stat"><b>${p.seen}/${t.items.length}</b><span>pildīti</span></div>
        <div class="stat ${m.length ? "bad" : ""}"><b>${m.length}</b><span>kļūdas</span></div>
        <span class="bar wide"><i style="width:${p.pct}%"></i></span>
      </div>
      <button class="btn" id="gStart">Vingrinājumi (10)</button>
      <button class="btn secondary" id="gAll">Visi teikumi (${t.items.length})</button>
      <button class="btn danger" id="gReview" ${m.length ? "" : "disabled"}>Atkārtot kļūdas (${m.length})</button>
      ${kinds.map((kind) => `<p class="section-label">${esc(kind)} – ${kind === "Time" ? "laiks" : "vieta"}</p>
        ${t.rules.filter((r) => r.kind === kind).map((r) => `<div class="card g-rule">
          <p class="g-rule-h"><span class="g-word w-${esc(r.word)}">${esc(r.word.toUpperCase())}</span> ${esc(r.title)}</p>
          <p>${esc(r.text)}</p>
          <ul class="g-ex">${r.ex.map((e) => `<li>${esc(e)} ${speakBtn(e.replace(/\s*\(.*\)$/, ""))}</li>`).join("")}</ul>
        </div>`).join("")}`).join("")}`;
    const all = t.items.map((_, i) => i);
    // Mixed: mistakes and new sentences first.
    app.querySelector("#gStart").addEventListener("click", () => {
      const pr = all.map((i) => { const x = st()[k(t, i)]; return { i, p: (x && x.last === false ? 3 : !x ? 2 : 0) + Math.random() }; });
      pr.sort((a, b) => b.p - a.p);
      start(t, A().shuffle(pr.slice(0, 10).map((x) => x.i)), "Vingrinājumi");
    });
    app.querySelector("#gAll").addEventListener("click", () => start(t, A().shuffle(all), "Visi teikumi"));
    app.querySelector("#gReview").addEventListener("click", () => start(t, A().shuffle(m), "Kļūdu atkārtošana"));
  }

  function start(t, idx, title) {
    if (!idx.length) return;
    ses = { tid: t.id, queue: idx.map((i) => ({ i })), pos: 0, first: 0, uniq: idx.length, wrong: [], retried: new Set(), title };
    if (location.hash === "#/grammar/q") viewQ(); else location.hash = "#/grammar/q";
  }

  function viewQ() {
    const { app, esc, setHeader } = A();
    if (!ses) { location.replace("#/grammar"); return; }
    const t = topic(ses.tid);
    if (ses.pos >= ses.queue.length) { viewResults(); return; }
    setHeader(ses.title, true);
    const q = ses.queue[ses.pos], it = t.items[q.i];
    const pct = Math.round((ses.pos / ses.queue.length) * 100);
    const [a, b] = it.s.split("___");
    app.innerHTML = `
      <div class="progress"><span>Atlikuši: ${ses.queue.length - ses.pos}</span><span class="bar"><i style="width:${pct}%"></i></span><span>✓ ${ses.first}/${ses.uniq}</span></div>
      ${q.retry ? `<p class="retry-tag">Atkārtojums – iepriekš atbildēji nepareizi</p>` : ""}
      <div class="card">
        <p class="qtype">Choose ${t.options.map((o) => o.toUpperCase()).join(", ")}</p>
        <p class="prompt">${esc(a)}<span class="gap" id="gap">&nbsp;</span>${esc(b)}</p>
      </div>
      <div class="g-opts">${t.options.map((o, n) => `<button class="opt g-opt" data-o="${esc(o)}"><span class="key">${n + 1}</span><span>${esc(o)}</span></button>`).join("")}</div>
      <div id="fb"></div>`;
    app.querySelectorAll(".g-opt").forEach((btn) => btn.addEventListener("click", () => answer(btn.dataset.o)));
  }

  function ruleHtml(r) {
    const { esc } = A();
    return `<p><span class="g-word w-${esc(r.word)}">${esc(r.word.toUpperCase())}</span> <strong>${esc(r.title)}</strong> – ${esc(r.text)}</p>
      <p class="muted">e.g. ${r.ex.slice(0, 4).map(esc).join(", ")}</p>`;
  }

  function answer(o) {
    const { app, esc, speak } = A();
    const t = topic(ses.tid), q = ses.queue[ses.pos], it = t.items[q.i];
    if (q.done) return;
    q.done = true;
    const ok = o === it.a;
    const key = k(t, q.i);
    const s = st()[key] || { c: 0, w: 0 };
    if (ok) s.c++; else s.w++;
    s.last = ok;
    st()[key] = s; A().save(KEY, st());
    const rec = A().dayRec(); rec.answers++; if (ok) rec.correct++; A().saveActivity();

    if (!q.retry && !ses.retried.has(key) && ok) ses.first++;
    if (!ok) {
      if (!ses.retried.has(key)) ses.wrong.push(q.i);
      ses.retried.add(key);
      ses.queue.splice(Math.min(ses.queue.length, ses.pos + 3), 0, { i: q.i, retry: true });
    }

    app.querySelectorAll(".g-opt").forEach((b) => {
      b.disabled = true;
      if (b.dataset.o === it.a) b.classList.add("correct");
      else if (b.dataset.o === o) b.classList.add("wrong");
      else b.classList.add("dim");
    });
    const gap = document.getElementById("gap");
    gap.textContent = it.a; gap.classList.add(ok ? "ok" : "bad");
    const full = it.s.replace("___", it.a);
    const rule = t.rules.find((r) => r.id === it.r);
    const kind = rule ? rule.kind : null;
    const chosenRule = t.rules.find((r) => r.word === o && r.kind === kind);
    let h;
    if (ok) {
      h = `<h3>Correct!</h3><p>${esc(full)}</p><p class="muted">${esc(it.why)}</p>`;
    } else {
      h = `<h3>Not quite.</h3>
        <p><span class="label">Correct:</span> <strong>${esc(full)}</strong></p>
        <p>${esc(it.why)}</p>
        ${rule ? `<p class="label" style="margin-top:10px">Rule:</p>${ruleHtml(rule)}` : ""}
        ${chosenRule ? `<hr><p><span class="label">Why not “${esc(o)}”?</span> We use ${esc(o.toUpperCase())} for ${esc(chosenRule.title.toLowerCase())}: ${chosenRule.ex.slice(0, 3).map(esc).join(", ")}.</p>` : ""}
        <p class="lv">Šis teikums tiks uzdots vēlreiz.</p>`;
    }
    const last = ses.pos + 1 >= ses.queue.length;
    const fb = document.getElementById("fb");
    fb.innerHTML = `<div class="feedback ${ok ? "ok" : "bad"}">${h}
        <button class="linkbtn" id="gSay">🔊 Klausīties teikumu</button></div>
      <button class="btn" id="next">${last ? "Rezultāti" : "Tālāk"}</button>`;
    document.getElementById("gSay").addEventListener("click", () => speak(full));
    document.getElementById("next").addEventListener("click", () => { ses.pos++; viewQ(); window.scrollTo(0, 0); });
    if (!ok) fb.scrollIntoView({ behavior: "smooth", block: "start" });
    else document.getElementById("next").focus({ preventScroll: true });
  }

  function viewResults() {
    const { app, esc, setHeader } = A();
    const t = topic(ses.tid);
    setHeader("Rezultāti", true);
    const pct = Math.round((ses.first / ses.uniq) * 100);
    const msg = pct === 100 ? "Excellent! Viss pareizi ar pirmo reizi." : pct >= 80 ? "Great job!" : pct >= 50 ? "Good effort – keep practising." : "Keep going – read the rules again and try once more.";
    const list = ses.wrong.map((i) => `<div class="mistake">${esc(t.items[i].s.replace("___", t.items[i].a))}<span class="muted" style="display:block">${esc(t.items[i].why)}</span></div>`).join("");
    app.innerHTML = `
      <div class="card score"><p class="big">${ses.first} / ${ses.uniq}</p><p>pareizi ar pirmo reizi · ${pct}%</p><p>${msg}</p></div>
      ${list ? `<p class="section-label">Kļūdas – tās paliek pogā “Atkārtot kļūdas”, līdz atbildēsi pareizi</p><div class="mistakes">${list}</div>` : ""}
      <button class="btn" id="gAgain">Vēl 10 teikumi</button>
      <button class="btn secondary" data-go="#/grammar/${esc(t.id)}">Uz noteikumiem</button>`;
    document.getElementById("gAgain").addEventListener("click", () => {
      const tid = t.id; ses = null; location.hash = "#/grammar/" + tid;
      setTimeout(() => { const b = document.getElementById("gStart"); if (b) b.click(); }, 0);
    });
  }

  document.addEventListener("keydown", (e) => {
    if (location.hash !== "#/grammar/q" || !ses) return;
    const nx = document.getElementById("next");
    if ((e.key === "Enter" || e.key === " ") && nx) { e.preventDefault(); nx.click(); return; }
    const b = A().app.querySelectorAll(".g-opt")[Number(e.key) - 1];
    if (b && !b.disabled) b.click();
  });

  /* ---------- public API used by app.js ---------- */
  window.Grammar = {
    subtitle() {
      const ts = topics();
      const pct = ts.length ? Math.round(ts.reduce((s, t) => s + progress(t).pct, 0) / ts.length) : 0;
      return `Grammar · ${ts.length} ${ts.length === 1 ? "tēma" : "tēmas"} · ${pct}%`;
    },
    route(h) {
      let m;
      if (h === "#/grammar/q") viewQ();
      else if ((m = h.match(/^#\/grammar\/([\w-]+)/))) viewTopic(m[1]);
      else viewList();
    },
    back(h) {
      if (h === "#/grammar/q") {
        const finished = !ses || ses.pos >= ses.queue.length;
        if (finished || confirm("Pārtraukt?")) { const tid = ses ? ses.tid : ""; ses = null; location.hash = tid ? "#/grammar/" + tid : "#/grammar"; }
      } else if (/^#\/grammar\/[\w-]+/.test(h)) location.hash = topics().length > 1 ? "#/grammar" : "#/home";
      else location.hash = "#/home";
    },
    // With only one topic the section opens it directly.
    entry: () => (topics().length === 1 ? "#/grammar/" + topics()[0].id : "#/grammar"),
  };
})();
