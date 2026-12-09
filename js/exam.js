/* Eksāmens – pēc skolotāja testa (data/examN.js). Lieto window.App (js/app.js) un window.AnswerMatch (js/match.js). */
(function () {
  "use strict";

  const A = () => window.App;
  const M = () => window.AnswerMatch;
  const EX = (stage) => (window.EXAMS || {})[stage];
  const runKey = (stage) => `stage${stage}.examrun.v1`;
  const histKey = (stage) => `stage${stage}.exams.v1`;
  const SETTINGS = "stage3.examsettings.v1";

  let run = null;        // the exam in progress
  let recog = null;      // active speech recognizer (task 3)

  const norm = (s) => String(s || "").replace(/[‘’`´]/g, "'").replace(/\s+/g, " ").trim().toLowerCase();
  const task = (id) => EX(run.stage).tasks.find((t) => t.id === id);
  const saveRun = () => { if (run) A().save(runKey(run.stage), run); };
  const settings = () => Object.assign({ showText: false }, A().load(SETTINGS, {}));

  /* ---------- building an exam ---------- */
  // Task 1: factual Yes/No questions from the book (no personal or classroom questions).
  const PERSONAL = /\b(you|your|yours|I|my|me|we|our|us|this|here|she|he|her|his|him|lesson|lessons|now|yet|that|there|those|these|think|today|they|them|their|it|class|teacher|area|window|Mr)\b/i;
  function yesNoPool(stage) {
    const out = [];
    const data = (window.STAGES || {})[stage];
    if (!data) return out;
    data.groups.forEach((g) => (g.qa || []).forEach((p) => {
      if (p.a.length !== 1 || !/^(Yes|No),/.test(p.a[0])) return;
      if (PERSONAL.test(p.q) || /, but|…|\.\.\./.test(p.a[0]) || /\bmaybe\b/i.test(p.a[0])) return;
      out.push({ q: p.q, full: p.a[0], key: p.a[0].startsWith("Yes") ? "yes" : "no", word: g.words.map((w) => w.word).join(" · ") });
    }));
    return out;
  }
  const splitSentences = (text) => text.match(/[^.!?]+[.!?]+/g).map((s) => s.trim());

  function build(stage, only) {
    const ex = EX(stage);
    const tasks = ex.tasks.filter((t) => !only || t.id === only).map((t) => t.id);
    const r = { stage, tasks, ti: 0, only: only || null, started: Date.now(), data: {} };
    tasks.forEach((id) => {
      const t = ex.tasks.find((x) => x.id === id);
      if (id === "yesno") r.data.yesno = { items: A().shuffle(yesNoPool(stage)).slice(0, t.count), i: 0, ans: [] };
      if (id === "dictation") {
        const nums = Object.keys(t.texts);
        const n = nums[Math.floor(Math.random() * nums.length)];
        r.data.dictation = { n, sentences: splitSentences(t.texts[n]), ans: [] };
      }
      if (id === "full") r.data.full = { ans: [] };
      if (id === "vocab" || id === "grammar") r.data[id] = { ans: [] };
      if (id === "wrong") r.data.wrong = { ans: t.items.map((x) => x.s) };
    });
    return r;
  }

  /* ---------- scoring (also gives the English explanation for the review) ---------- */
  function errorsIn(ops) { return ops.filter((o) => o.op !== "ok" && o.op !== "wild").length; }

  function score(id) {
    const t = task(id), d = run.data[id];
    const items = [];
    let pts = 0;
    if (id === "yesno") {
      d.items.forEach((it, i) => {
        const a = d.ans[i];
        const p = a == null ? 0 : a === it.key ? 1 : -1;
        pts += p;
        items.push({ ok: p === 1, skip: a == null, pts: p, q: it.q, given: a == null ? "—" : a === "yes" ? "Yes" : "No", correct: it.full,
          why: a == null ? "No answer – 0 points." : p === 1 ? "" : `The correct answer is “${it.key === "yes" ? "Yes" : "No"}”: ${it.full}` });
      });
      pts = Math.max(0, pts);
    }
    if (id === "dictation") {
      let errs = 0;
      d.sentences.forEach((s, i) => {
        const given = (d.ans[i] || "").trim();
        const r = given ? M().check([s], [given]) : null;
        const e = r ? errorsIn(r.ops) : M().tokens(s).length;
        errs += e;
        items.push({ ok: e === 0, pts: -e, q: `${i + 1}.`, given: given || "—", correct: s, ops: r ? r.ops : null,
          why: e === 0 ? "" : given ? `${e} mistake${e > 1 ? "s" : ""}: green = correct word you missed or misspelt, red crossed out = your wrong or extra word.` : "Not written – every word counts as a mistake." });
      });
      pts = Math.max(0, t.points - errs);
    }
    if (id === "full") {
      t.items.forEach((it, i) => {
        const given = (d.ans[i] || "").trim();
        const r = given ? M().check(it.a, [given]) : null;
        const p = !r ? 0 : r.ok ? 2 : (r.score >= 0.6 && !r.meaningFlip) ? 1 : 0;
        pts += p;
        let why = "";
        if (!given) why = "No answer – 0 points.";
        else if (p === 1) why = "Almost right (1 of 2 points). Compare your sentence with the model answer – a word is missing, extra or in the wrong form.";
        else if (p === 0 && r.meaningFlip) why = "Your answer says the opposite (yes ↔ no / not). The verb part must agree with Yes or No.";
        else if (p === 0) why = "This is not a full answer. Answer with a full sentence that repeats the words of the question: e.g. “Where are you from?” – “I’m from Latvia.”, not just “Latvia.”";
        items.push({ ok: p === 2, pts: p, q: it.q, given: given || "—", correct: it.a.join("  /  "), ops: r && p === 1 ? r.ops : null, why });
      });
    }
    if (id === "vocab" || id === "grammar") {
      t.items.forEach((it, i) => {
        const given = d.ans[i] || "";
        const ok = norm(given) === norm(it.a);
        if (ok) pts++;
        items.push({ ok, pts: ok ? 1 : 0, q: it.s, given: given || "—", correct: it.s.replace("___", it.s.startsWith("___") ? cap(it.a) : it.a),
          why: ok ? "" : it.why });
      });
    }
    if (id === "wrong") {
      t.items.forEach((it, i) => {
        const given = (d.ans[i] || "").trim();
        const g = M().tokens(given).join(" ");
        const ok = it.a.some((x) => M().tokens(x).join(" ") === g);
        const unchanged = M().tokens(it.s).join(" ") === g;
        if (ok) pts++;
        items.push({ ok, pts: ok ? 1 : 0, q: it.s, given: given || "—", correct: it.a[0],
          why: ok ? "" : (unchanged ? "You didn’t change the sentence. " : "") + it.why });
      });
    }
    return { id, title: t.title, pts, max: t.points, items };
  }
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  /* ---------- views ---------- */
  function viewHome(stage) {
    const { app, esc, setHeader } = A();
    const ex = EX(stage);
    setHeader("Eksāmens", true);
    const saved = A().load(runKey(stage), null);
    const hist = A().load(histKey(stage), []);
    const best = hist.length ? Math.max(...hist.map((h) => h.total)) : null;
    app.innerHTML = `
      <p class="lead">${esc(A().stageTitle())} tests – 6 uzdevumi, kopā <b>100 punkti</b>, tāpat kā skolotāja testā. Kļūdu skaidrojumi pēc testa – angliski.</p>
      ${saved && saved.ti < saved.tasks.length ? `<button class="btn" id="resume">Turpināt iesākto${saved.only ? ` (${esc(ex.tasks.find((t) => t.id === saved.only).title)})` : " eksāmenu"}</button>` : ""}
      <button class="btn ${saved && saved.ti < saved.tasks.length ? "secondary" : ""}" id="startAll">Sākt pilnu eksāmenu</button>
      ${hist.length ? `<div class="card stats">
        <div class="stat"><b>${hist.length}</b><span>kārtoti</span></div>
        <div class="stat"><b>${hist[0].total}</b><span>pēdējais</span></div>
        <div class="stat"><b>${best}</b><span>labākais</span></div></div>` : ""}
      <p class="section-label">Vai trenē vienu uzdevumu</p>
      <div class="word-list">${ex.tasks.map((t, i) => `<button class="word-row" data-task="${t.id}">
          <span class="ex-num">${i + 1}</span>
          <span class="wr-main"><strong>${esc(t.title)}</strong><span class="sub-line">${esc(t.lv)}</span></span>
          <span class="wr-pct">${t.points} p.</span></button>`).join("")}</div>
      ${hist.length ? `<p class="section-label">Vēsture</p><table class="day-table"><thead><tr><th>Datums</th><th>Uzdevums</th><th>Punkti</th></tr></thead><tbody>
        ${hist.slice(0, 15).map((h) => `<tr><td>${esc(new Date(h.date).toLocaleDateString("lv-LV"))}</td><td>${esc(h.only ? ex.tasks.find((t) => t.id === h.only).title : "Viss tests")}</td><td><b>${h.total}</b>/${h.max}</td></tr>`).join("")}</tbody></table>` : ""}`;
    const start = (only) => { run = build(stage, only); saveRun(); location.hash = "#/exam/run"; };
    app.querySelector("#startAll").addEventListener("click", () => start(null));
    const res = app.querySelector("#resume");
    if (res) res.addEventListener("click", () => { run = saved; location.hash = "#/exam/run"; });
    app.querySelectorAll("[data-task]").forEach((b) => b.addEventListener("click", () => start(b.dataset.task)));
  }

  function header(t) {
    const { esc } = A();
    const n = run.ti + 1, of = run.tasks.length;
    const idx = EX(run.stage).tasks.findIndex((x) => x.id === t.id) + 1;
    return `${of > 1 ? `<div class="progress"><span>Uzdevums ${n}/${of}</span><span class="bar"><i style="width:${Math.round((run.ti / of) * 100)}%"></i></span><span>${t.points} p.</span></div>` : ""}
      <div class="card"><p class="qtype">Task ${idx} · ${t.points} points</p><h2 class="ex-title">${esc(t.title)}</h2>
      <p class="ex-instr">${esc(t.instruction)}</p><p class="lv">${esc(t.lv)}</p></div>`;
  }
  const nextBtn = (label) => `<button class="btn" id="exNext">${label || (run.ti + 1 >= run.tasks.length ? "Pabeigt un skatīt rezultātu" : "Nākamais uzdevums →")}</button>`;
  function wireNext(beforeNext) {
    A().app.querySelector("#exNext").addEventListener("click", () => {
      if (beforeNext && beforeNext() === false) return;
      run.ti++; saveRun();
      if (run.ti >= run.tasks.length) finish(); else { viewRun(); window.scrollTo(0, 0); }
    });
  }

  function viewRun() {
    if (!run) { const s = A().load(runKey(A().stage()), null); if (s && s.ti < s.tasks.length) run = s; }
    if (!run) { location.replace("#/exam"); return; }
    const t = task(run.tasks[run.ti]);
    A().setHeader(run.only ? t.title : "Eksāmens", true);
    ({ yesno: viewYesNo, dictation: viewDictation, full: viewFull, vocab: viewBank, grammar: viewBank, wrong: viewWrong })[t.id](t);
  }

  // Task 1 – one question per screen; the question is read aloud (like the teacher does).
  function viewYesNo(t) {
    const { app, esc, speak } = A();
    const d = run.data.yesno, it = d.items[d.i];
    const show = settings().showText || !("speechSynthesis" in window);
    app.innerHTML = `${header(t)}
      <div class="card yn-card">
        <p class="qtype">Question ${d.i + 1} / ${d.items.length}</p>
        <button class="btn secondary yn-listen" id="ynSay">🔊 Klausīties jautājumu</button>
        <p class="prompt" id="ynText" ${show ? "" : "hidden"}>${esc(it.q)}</p>
        <label class="toggle"><input type="checkbox" id="ynShow" ${show ? "checked" : ""}> Rādīt jautājuma tekstu</label>
      </div>
      <div class="yn-row">
        <button class="opt yn ${d.ans[d.i] === "yes" ? "picked" : ""}" data-yn="yes">Yes</button>
        <button class="opt yn ${d.ans[d.i] === "no" ? "picked" : ""}" data-yn="no">No</button>
      </div>
      <div class="yn-nav">
        <button class="linkbtn" id="ynPrev" ${d.i ? "" : "disabled"}>← Iepriekšējais</button>
        <button class="linkbtn" id="ynSkip">${d.ans[d.i] ? "Tālāk →" : "Izlaist (0 p.) →"}</button>
      </div>
      <p class="hint">Atbildēti: ${d.ans.filter(Boolean).length}/${d.items.length}. Nepareiza atbilde −1 p. – ja nezini, labāk izlaid.</p>
      ${d.i === d.items.length - 1 ? nextBtn() : ""}`;
    const go = (i) => { d.i = Math.max(0, Math.min(d.items.length - 1, i)); saveRun(); viewYesNo(t); };
    app.querySelector("#ynSay").addEventListener("click", () => speak(it.q));
    app.querySelector("#ynShow").addEventListener("change", (e) => {
      const s = settings(); s.showText = e.target.checked; A().save(SETTINGS, s);
      app.querySelector("#ynText").hidden = !e.target.checked;
    });
    app.querySelectorAll("[data-yn]").forEach((b) => b.addEventListener("click", () => {
      d.ans[d.i] = b.dataset.yn; saveRun();
      if (d.i < d.items.length - 1) { go(d.i + 1); setTimeout(() => speak(d.items[d.i].q), 150); } else viewYesNo(t);
    }));
    app.querySelector("#ynPrev").addEventListener("click", () => go(d.i - 1));
    app.querySelector("#ynSkip").addEventListener("click", () => { if (d.i < d.items.length - 1) { go(d.i + 1); setTimeout(() => speak(d.items[d.i].q), 150); } else app.querySelector("#exNext").focus(); });
    if (d.i === d.items.length - 1) wireNext();
  }

  // Task 2 – dictation, sentence by sentence.
  function viewDictation(t) {
    const { app, speak } = A();
    const d = run.data.dictation;
    app.innerHTML = `${header(t)}
      <p class="hint">Diktāts Nr. ${d.n}. Nospied 🔊, klausies un raksti. Vari klausīties vairākas reizes.</p>
      ${d.sentences.map((s, i) => `<div class="ex-item">
          <div class="ex-q"><button class="btn secondary small" data-say="${i}">🔊 ${i + 1}. teikums</button></div>
          <textarea class="ex-in" rows="2" data-i="${i}" autocomplete="off" autocapitalize="sentences" spellcheck="false" placeholder="Raksti šeit…"></textarea>
        </div>`).join("")}
      ${nextBtn()}`;
    app.querySelectorAll("[data-say]").forEach((b) => b.addEventListener("click", () => speak(d.sentences[Number(b.dataset.say)])));
    wireInputs(d);
    wireNext();
  }

  function wireInputs(d) {
    A().app.querySelectorAll(".ex-in").forEach((el) => {
      const i = Number(el.dataset.i);
      if (d.ans[i] != null && el.tagName !== "SELECT") el.value = d.ans[i];
      if (el.tagName === "SELECT") el.value = d.ans[i] || "";
      el.addEventListener(el.tagName === "SELECT" ? "change" : "input", () => { d.ans[i] = el.value; saveRun(); });
    });
  }

  // Task 3 – full answers, typed or spoken.
  function viewFull(t) {
    const { app, esc, speakBtn, recognizer } = A();
    const d = run.data.full;
    const SR = recognizer();
    app.innerHTML = `${header(t)}
      ${t.items.map((it, i) => `<div class="ex-item">
          <p class="ex-q"><b>${i + 1}.</b> ${esc(it.q)} ${speakBtn(it.q)}</p>
          <div class="ex-ans">
            <textarea class="ex-in" rows="2" data-i="${i}" autocomplete="off" autocapitalize="sentences" placeholder="Pilna atbilde…"></textarea>
            ${SR ? `<button class="mic small" data-mic="${i}" aria-label="Runāt"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button>` : ""}
          </div>
        </div>`).join("")}
      ${nextBtn()}`;
    wireInputs(d);
    app.querySelectorAll("[data-mic]").forEach((b) => b.addEventListener("click", () => listenInto(b, d)));
    wireNext(() => { stopRecog(); });
  }

  function stopRecog() { if (recog) { try { recog.abort(); } catch (e) { /* ignore */ } recog = null; } A().app.querySelectorAll(".mic.on").forEach((m) => m.classList.remove("on")); }
  function listenInto(btn, d) {
    const SR = A().recognizer();
    if (recog) { const same = btn.classList.contains("on"); recog.stop(); if (same) return; }
    const i = Number(btn.dataset.mic);
    const box = A().app.querySelector(`.ex-in[data-i="${i}"]`);
    try { recog = new SR(); } catch (e) { box.focus(); return; }
    const r = recog;
    r.lang = "en-GB"; r.interimResults = true; r.maxAlternatives = 1; r.continuous = false;
    r.onstart = () => btn.classList.add("on");
    r.onresult = (e) => {
      let text = "";
      for (let k = 0; k < e.results.length; k++) text += e.results[k][0].transcript;
      text = text.trim();
      if (text) { box.value = cap(text) + (/[.?!]$/.test(text) ? "" : "."); d.ans[i] = box.value; saveRun(); }
    };
    r.onerror = (e) => { if (e.error === "not-allowed" || e.error === "service-not-allowed") alert("Runas atpazīšana nav atļauta – ieraksti atbildi (vai izmanto tastatūras 🎤)."); };
    r.onend = () => { btn.classList.remove("on"); if (recog === r) recog = null; };
    try { r.start(); } catch (e) { recog = null; box.focus(); }
  }

  // Tasks 4 and 5 – choose a word from the bank for each sentence.
  function viewBank(t) {
    const { app, esc } = A();
    const d = run.data[t.id];
    const opts = `<option value="">— izvēlies —</option>` + t.bank.map((w) => `<option value="${esc(w)}">${esc(w)}</option>`).join("");
    app.innerHTML = `${header(t)}
      <div class="bank">${t.bank.map((w) => `<span class="bank-w" data-w="${esc(w)}">${esc(w)}</span>`).join("")}</div>
      ${t.items.map((it, i) => {
        const [a, b] = it.s.split("___");
        return `<div class="ex-item"><p class="ex-q"><b>${i + 1}.</b> ${esc(a)}<select class="ex-in sel" data-i="${i}">${opts}</select>${esc(b)}</p></div>`;
      }).join("")}
      ${nextBtn()}`;
    wireInputs(d);
    const mark = () => app.querySelectorAll(".bank-w").forEach((s) => s.classList.toggle("used", d.ans.includes(s.dataset.w)));
    app.querySelectorAll("select.ex-in").forEach((s) => s.addEventListener("change", mark));
    mark();
    wireNext();
  }

  // Task 6 – correct the sentence.
  function viewWrong(t) {
    const { app, esc } = A();
    const d = run.data.wrong;
    app.innerHTML = `${header(t)}
      ${t.items.map((it, i) => `<div class="ex-item">
          <p class="ex-q"><b>${i + 1}.</b> <span class="muted">${esc(it.s)}</span></p>
          <textarea class="ex-in" rows="2" data-i="${i}" autocomplete="off" autocapitalize="sentences" spellcheck="false"></textarea>
          <button class="linkbtn small" data-reset="${i}">Atjaunot sākotnējo teikumu</button>
        </div>`).join("")}
      ${nextBtn()}`;
    wireInputs(d);
    app.querySelectorAll("[data-reset]").forEach((b) => b.addEventListener("click", () => {
      const i = Number(b.dataset.reset); d.ans[i] = t.items[i].s; app.querySelector(`.ex-in[data-i="${i}"]`).value = d.ans[i]; saveRun();
    }));
    wireNext();
  }

  /* ---------- results ---------- */
  let lastResult = null;
  function finish() {
    const results = run.tasks.map(score);
    const total = results.reduce((s, r) => s + r.pts, 0), max = results.reduce((s, r) => s + r.max, 0);
    const hist = A().load(histKey(run.stage), []);
    hist.unshift({ date: Date.now(), only: run.only, total, max, parts: results.map((r) => ({ id: r.id, pts: r.pts })) });
    A().save(histKey(run.stage), hist.slice(0, 50));
    // Count the answers in the daily statistics.
    const rec = A().dayRec();
    results.forEach((r) => r.items.forEach((it) => { rec.answers++; if (it.ok) rec.correct++; }));
    A().saveActivity();
    try { localStorage.removeItem(runKey(run.stage)); } catch (e) { /* ignore */ }
    lastResult = { stage: run.stage, only: run.only, results, total, max };
    run = null;
    location.hash = "#/exam/result";
  }

  function renderOps(ops) {
    const { esc } = A();
    return ops.map((o) => {
      if (o.op === "ok") return `<span class="w">${esc(o.exp)}</span>`;
      if (o.op === "near") return `<span class="w got">${esc(o.got)}</span><span class="w miss">${esc(o.exp)}</span>`;
      if (o.op === "wild") return `<span class="w own">${o.got.length ? esc(o.got.join(" ")) : "…"}</span>`;
      if (o.op === "miss") return `<span class="w miss">${esc(o.exp)}</span>`;
      if (o.op === "sub") return `<span class="w got">${esc(o.got)}</span><span class="w miss">${esc(o.exp)}</span>`;
      if (o.op === "extra") return `<span class="w got">${esc(o.got)}</span>`;
      return "";
    }).join(" ");
  }

  function viewResult() {
    const { app, esc, setHeader } = A();
    if (!lastResult) { location.replace("#/exam"); return; }
    const R = lastResult;
    setHeader("Rezultāts", true);
    const pct = Math.round((R.total / R.max) * 100);
    const msg = pct >= 90 ? "Excellent!" : pct >= 75 ? "Very good!" : pct >= 50 ? "Good effort – review the mistakes below." : "Keep practising – review the mistakes below.";
    app.innerHTML = `
      <div class="card score"><p class="big">${R.total} / ${R.max}</p><p>${pct}% · ${msg}</p></div>
      ${R.results.length > 1 ? `<table class="day-table ex-sum"><thead><tr><th>Uzdevums</th><th>Punkti</th></tr></thead><tbody>
        ${R.results.map((r) => `<tr><td>${esc(r.title)}</td><td><b>${r.pts}</b>/${r.max}</td></tr>`).join("")}
        <tr class="tot"><td>TOTAL</td><td><b>${R.total}</b>/${R.max}</td></tr></tbody></table>` : ""}
      <p class="section-label">Pārskats – kļūdas ar skaidrojumu (angliski)</p>
      ${R.results.map((r) => {
        const bad = r.items.filter((it) => !it.ok);
        return `<details class="card ex-review" ${bad.length ? "open" : ""}><summary><strong>${esc(r.title)}</strong> <span class="muted">${r.pts}/${r.max} · ${bad.length ? `${bad.length} kļūdas` : "viss pareizi"}</span></summary>
          ${bad.length ? bad.map((it) => `<div class="ex-rev ${it.skip ? "skip" : ""}">
              <p class="ex-q">${esc(it.q)}</p>
              ${it.ops ? `<p class="diff">${renderOps(it.ops)}</p>` : `<p><span class="label">Your answer:</span> <span class="bad-t">${esc(it.given)}</span></p>`}
              <p><span class="label">Correct:</span> <strong>${esc(it.correct)}</strong></p>
              ${it.why ? `<p class="why">${esc(it.why)}</p>` : ""}
            </div>`).join("") : `<p class="ok-t">Well done – no mistakes.</p>`}
        </details>`;
      }).join("")}
      <button class="btn" data-go="#/exam">Uz eksāmena sākumu</button>`;
  }

  /* ---------- public API used by app.js ---------- */
  window.Exam = {
    has: (stage) => !!EX(stage),
    subtitle: (stage) => {
      const h = A().load(histKey(stage), []).find((x) => !x.only);
      return h ? `Pēdējais: ${h.total}/${h.max} p.` : "Tests · 100 punkti";
    },
    route(hash, stage) {
      if (!EX(stage)) { location.replace("#/home"); return; }
      if (hash.startsWith("#/exam/run")) viewRun();
      else if (hash.startsWith("#/exam/result")) viewResult();
      else viewHome(stage);
    },
    back(hash) {
      if (hash.startsWith("#/exam/run")) {
        stopRecog();
        if (confirm("Pārtraukt eksāmenu? Atbildes tiek saglabātas – vari turpināt vēlāk.")) { run = null; location.hash = "#/exam"; }
      } else if (hash.startsWith("#/exam/result")) location.hash = "#/exam";
      else location.hash = "#/home";
    },
    leave(hash) {
      if (!hash.startsWith("#/exam/run")) {
        stopRecog();
        try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) { /* ignore */ }
      }
    },
  };
})();
