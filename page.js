{
  const $ = id => document.getElementById(id);
  const esc = t => String(t).replace(/[&<>"]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
  const CHECK = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9" fill="#00263a" stroke="#c9dbe3" stroke-width="1.5"/><path d="M5.8 10.3l2.8 2.8 5.6-6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  // Photos and word meanings are in words.js
  const KINDS = [["home", "Home studio", "A computer with an audio interface or a USB mic"], ["live", "Live sound", "A mixer and speakers for a church, a band or an event"]];
  let picks = [], topic = "", query = "", kind = "", from = [], saved = null, guessed = false;
  const T = id => TOPICS.find(t => t.id === id);
  // The place is kept in this tab, and in this browser for two weeks in case the page closes. Nothing leaves the device.
  const DAYS = 14 * 864e5, KEEPS = (() => { try { localStorage.setItem("guide-test", "1"); localStorage.removeItem("guide-test"); return true; } catch (e) { return false; } })();
  const keep = (k, v) => { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch (e) {} };
  const backTo = () => from.map(f => !!FLOWS[T(f[0]).go].setup).lastIndexOf(true); // the setup that they left to fix something
  const store = () => {
    try { sessionStorage.setItem("guide", JSON.stringify({ topic, picks, query, kind, from })); } catch (e) {}
    if (kind && !guessed) keep("guide-kind", kind);
    if (topic && (picks.length || from.length)) keep("guide-place", backTo() < 0 && (s => s.fixed || FLOWS[T(topic).go].learn && s.end)(replay(picks, T(topic).go).s) ? "" : JSON.stringify({ topic, picks, kind, from, t: Date.now() }));
  };
  const photo = p => p ? `<div${p[4] ? ' class="tall"' : ""}><img src="${p[0]}" alt="${esc(p[1])}">${p[2].map(b => `<i style="left:${b[0]}%;top:${b[1]}%;width:${b[2]}%;height:${b[3]}%"></i>`).join("")}</div><figcaption>${esc(p[3])}</figcaption>` : "";
  const rich = (t, used, home) => markWords(t, used, home).map(x => typeof x === "string" ? esc(x) : `<button type="button" class="w" data-w="${x[0]}">${esc(x[1])}</button>`).join("");
  const wrow = w => `<button type="button" data-w="${w.id}">${esc(w.n)}</button>`;

  const row = t => `<button type="button" data-t="${t.id}">${esc(t.name)}${!kind && t.at ? `<small>${KINDS.find(k => k[0] === t.at)[1]}</small>` : ""}</button>`;
  function search() {
    const has = query.trim().length > 1, r = has ? findTopics(query, kind) : [], other = has && kind && !r.length ? findTopics(query) : [];
    $("browse").hidden = has || !kind; $("kinds").hidden = has || !!kind; $("live").hidden = has || kind !== "live"; $("resume").hidden = has || !saved; $("change").hidden = !kind;
    $("hq").textContent = kind ? KINDS.find(k => k[0] === kind)[1] : has ? "What do you need help with?" : "What are you using?";
    $("wl").textContent = kind ? "Describe the problem, or choose one below" : has ? "Describe the problem" : "Or describe the problem in your own words";
    if (kind) { const mine = TOPICS.filter(t => !t.at || t.at === kind); $("sets").innerHTML = mine.filter(t => t.set).map(row).join(""); $("fixes").innerHTML = mine.filter(t => t.top && !t.set && !t.now).map(row).join(""); $("rest").lastChild.innerHTML = mine.filter(t => !t.top && !t.learn).map(row).join(""); $("learn").innerHTML = mine.filter(t => t.learn).map(row).join(""); $("gloss").lastElementChild.innerHTML = W.filter(w => !w.at || w.at === kind).sort((a, b) => a.n.localeCompare(b.n)).map(wrow).join(""); }
    const ws = has ? findWords(query, kind) : [], means = ws.length ? `<div class="means">${ws.map(w => `<button type="button" data-w="${w.id}">${esc(w.n)}<small>What it means</small></button>`).join("")}</div>` : "";
    $("found").innerHTML = means + (!has ? "" : means && !r.length ? "" : r.length ? `<div>${r.map(row).join("")}</div><p>If none of these fit, describe what you hear, like “buzz” or “no sound”.</p>` : other.length ? `<p>These are in ${kind === "home" ? "live sound" : "home studio"}:</p><div>${other.map(row).join("")}</div>` : "<p>Nothing matched that. Try fewer words, or describe what you hear, like “buzz” or “no sound”.</p>");
    if (saved) $("again").textContent = T(saved.topic).name;
  }
  function draw(move) {
    const t = T(topic);
    $("home").hidden = !!t; $("flow").hidden = !t; $("restart").hidden = !t;
    if (move) scrollTo(0, 0);
    if (!t) { $("words").value = query; search(); if (move) $("hq").focus({ preventScroll: true }); return; }
    const v = replay(picks, t.go), { s, c } = v, F = FLOWS[t.go], setup = F.setup, work = F.work;
    $("name").textContent = F.name;
    $("path").hidden = $("key").hidden = !!F.quick;
    $("path").innerHTML = v.path.map(([k, name]) => {
      const st = k === v.at ? "at" : v.out.has(k) ? "out" : "";
      const tip = (work ? { at: "working on this", out: "checked" } : setup ? { at: "you’re here", out: "working" } : { at: "checking this", out: "ruled out" })[st] || (setup || work ? "not checked yet" : "could be the problem");
      return `<li class="${st}">${st === "out" ? CHECK : ""}<span>${esc(name)}</span><span style="position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden">, ${tip}</span></li>`;
    }).join("");
    $("key").textContent = F.learn ? v.at ? "Green is the part to look at." : "" : s.fixed ? work ? "" : "Everything on the path is working." : s.r ? "Green is the part to look at." : work ? "Green is the part you’re working on. A check mark means you’ve tried it." : setup ? "Green is the part you’re on. A check mark means it’s working." : v.at ? "Green is the part you’re checking. White could still be the problem." : "White could still be the problem.";
    const hm = t.at === "home", used = new Set(), q = val(s.q, c);
    $("said").innerHTML = rich(v.said, used, hm);
    $("q").textContent = q;
    // A finished screen says what fixed it
    const tr = [...v.trail]; // steps that only check the fix are skipped
    while (tr.length > 1 && (/^(heard|a_up|a_meter|m_play|y_clicks)$/.test(tr[tr.length - 1].id) || tr[tr.length - 1].id === "m_track" && /^(m_input|r_)/.test(tr[tr.length - 2].id))) tr.pop();
    const last = tr[tr.length - 1];
    const was = s.fixed && last && !setup && !F.quick && !F.learn;
    const lq = was && last.r && /probably|^It could| was | were /.test(last.q) && !/^That/.test(last.q) ? last.q.replace(/^It’s probably |^It could (still )?be /, "It was probably ").replace(/^There’s/, "There was").replace(" is probably", " was probably").replace(" are probably", " were probably").replace("aren’t", "weren’t").replace(/(don|doesn)’t/, "didn’t").replace(", so test that first", "").replace("probably gets", "probably got").replace("the mic could need more", "the mic needed more").replace("how you’re listening", "how you were listening") : "";
    $("cause").innerHTML = lq ? `${esc(lq)}.` : was && last.list.length > 1 ? `<details><summary>One of the last steps fixed it</summary><ol>${last.list.map(t => `<li>${esc(t)}</li>`).join("")}</ol></details>` : "";
    $("lead").innerHTML = rich(val(s.lead, c) || "", used, hm);
    $("list").innerHTML = (val(s.list, c) || []).map(t => `<li>${rich(t, used, hm)}</li>`).join("");
    $("pic").innerHTML = photo(PHOTOS[s.img || s.pic]);
    $("help").hidden = !s.help; $("help").open = false;
    if (s.help) { $("help").children[0].textContent = s.help[0]; $("help").children[1].innerHTML = rich(s.help[1], used, hm); }
    $("foot").innerHTML = rich(footOf(s, c, hm).replace(KEEPS ? "" : "This page keeps your place, so you can close it and come back.", ""), used, hm);
    $("answers").innerHTML = s.a.map((a, i) => `<button type="button" data-i="${i}">${esc(a[0])}</button>`).join("");
    if (s.fixed && !setup && backTo() >= 0) $("answers").innerHTML = '<button type="button" data-back>Go back to setting up</button>';
    else if (/^(spareok|showok)$/.test(v.id) && backTo() >= 0) $("answers").innerHTML += '<button type="button" data-back>Go back to setting up</button>';
    const two = s.a.length === 2 && s.a.every(a => a[0].length < 27);
    $("answers").className = two ? "two stick" : "";
    // Words that are only in the question or on a button get their own row
    const extra = new Set(used); markWords(q, extra, hm); s.a.forEach(a => markWords(a[0], extra, hm));
    $("terms").innerHTML = [...extra].filter(x => !used.has(x)).slice(0, 3).map(x => `<button type="button" class="w" data-w="${x}">What does “${esc(W.find(w => w.id === x).n)}” mean?</button>`).join("");
    const link = val(s.link, c);
    $("link").innerHTML = link ? `<p>${F.quick ? "When you have time:" : "These steps can help:"}</p><button type="button" data-t="${link[1]}">${esc(link[0])}</button>` : "";
    $("back").hidden = false;
    const seen = v.trail.filter(x => x.said || x.r);
    $("trail").innerHTML = (s.r || s.fixed) && seen.length ? `<h3>${setup ? "What’s working" : "How you found it"}</h3><ol>${seen.map(x => `<li><b>${esc(x.q)}</b> ${esc(x.r ? "" : x.a + ".")}${x.said ? `<span>${esc(x.said)}</span>` : ""}</li>`).join("")}</ol>` : "";
    const stuck = /^x_/.test(v.id), can = (s.r || s.end) && v.trail.length && !setup && !F.learn || stuck;
    $("share").hidden = !can; $("share").open = stuck; $("copied").textContent = "";
    if (can) $("text").value = report(v);
    if (move) $("q").focus({ preventScroll: true });
  }
  // The text that people can copy: every question they answered, in order
  function report(v) {
    const part = (id, w, last) => `${T(id).name}\n${w.trail.map((x, i) => `${i + 1}. ${x.q}${/[?.]$/.test(x.q) ? "" : "."} ${x.a}${x.list.length && (x.r ? !/^That fixed it/.test(x.a) : /\b(now|still)\b/.test(x.q) || /^(li_auto|q_type|y_armed)$/.test(x.id)) ? `\n   The steps on that screen: ${x.list.join(" ")}` : ""}`).join("\n")}${last ? `\n${w.trail.length + 1}. ${last}` : ""}`;
    return [`My gear: `, ...from.map(f => part(f[0], replay(f[1], T(f[0]).go), f[2])), part(topic, v), ...(/^x_/.test(v.id) ? [] : [`${v.s.fixed ? "Result" : "Now at"}: ${val(v.s.q, v.c)}`]), "From the Audio Troubleshooter by Audio University"].join("\n\n");
  }
  $("copy").addEventListener("click", () => {
    const t = $("text"), ok = () => { $("copied").textContent = "Copied. Paste it into a message."; }, no = () => { t.focus(); t.setSelectionRange(0, t.value.length); let did = false; try { did = document.execCommand("copy"); } catch (e) {} if (did) return ok(); $("copied").textContent = "Your browser didn’t let the page copy it. The text is selected, so copy it from there."; };
    try { navigator.clipboard.writeText(t.value).then(ok, no); } catch (e) { no(); }
  });
  function openWord(id) {
    const w = W.find(x => x.id === id); if (!w) return;
    $("wname").textContent = w.n; $("wtext").textContent = w.t; $("wpic").innerHTML = photo(PHOTOS[w.pic]);
    const d = $("word"); d.showModal ? d.showModal() : d.setAttribute("open", ""); d.scrollTop = 0;
  }
  const shut = () => { const d = $("word"); d.close ? d.close() : d.removeAttribute("open"); };
  document.addEventListener("click", e => { const b = e.target.closest("[data-w]"); if (b) openWord(b.dataset.w); });
  $("wclose").addEventListener("click", shut);
  $("word").addEventListener("click", e => { const d = $("word"), r = d.getBoundingClientRect(); if (e.target === d && (e.clientY < r.top || e.clientY > r.bottom || e.clientX < r.left || e.clientX > r.right)) shut(); });
  const go = next => { picks = next; store(); draw(true); };
  $("answers").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return;
    if (b.hasAttribute("data-back")) { const f = from[backTo()]; from = from.slice(0, backTo()); topic = f[0]; return go(f[1]); }
    const v = replay(picks, T(topic).go), next = val(v.s.a[+b.dataset.i][1], v.c);
    if (next[0] === "@") jump(next.slice(1), `${val(v.s.q, v.c)} ${v.s.a[+b.dataset.i][0]}`); else go([...picks, +b.dataset.i]); });
  const jump = (id, said) => { // open another problem, and let Back return to this one
    const home = FLOWS[T(topic).go].home || T(topic).at === "home";
    from = [...from, [topic, picks, said]]; topic = openId(id, home); go([]); };
  const home = () => { if (guessed) kind = ""; guessed = false; topic = ""; from = []; go([]); };
  $("back").addEventListener("click", () => { if (picks.length) return go(picks.slice(0, -1)); const was = from.pop(); if (!was) return home(); topic = was[0]; go(was[1]); });
  const fresh = () => { query = kind = ""; saved = null; keep("guide-place", ""); keep("guide-kind", ""); home(); };
  $("restart").addEventListener("click", fresh);
  $("change").addEventListener("click", () => { query = kind = ""; keep("guide-kind", ""); home(); });
  $("again").addEventListener("click", () => { const s = saved; saved = null; kind = s.kind; topic = s.topic; from = s.from; go(s.picks); });
  $("live").innerHTML = `<button type="button" data-t="now">${esc(T("now").name)}<small>The quickest way to solve a problem while people are waiting</small></button>`;
  $("kinds").innerHTML = KINDS.map(k => `<button type="button" data-k="${k[0]}">${k[1]}<small>${k[2]}</small></button>`).join("");
  $("kinds").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { kind = b.dataset.k; home(); } });
  $("home").addEventListener("click", e => { const b = e.target.closest("button[data-t]"); if (b) { if (!kind && T(b.dataset.t).at) { kind = T(b.dataset.t).at; guessed = true; } topic = b.dataset.t; saved = null; go([]); } });
  $("link").addEventListener("click", e => { const b = e.target.closest("button[data-t]"); if (b) jump(b.dataset.t); });
  $("words").addEventListener("input", () => { query = $("words").value; store(); search(); });
  $("find").addEventListener("submit", e => { e.preventDefault(); $("words").blur(); });

  const good = o => { // a saved place that still fits the steps
    const t = o && T(o.topic); if (!t || !Array.isArray(o.picks)) return null;
    try { if (!replay(o.picks, t.go).s) return null; } catch (e) { return null; }
    return { topic: t.id, picks: o.picks, kind: KINDS.some(k => k[0] === o.kind) ? o.kind : "", from: (Array.isArray(o.from) ? o.from : []).filter(f => { try { return !!replay(f[1], T(f[0]).go).s; } catch (e) { return false; } }) };
  };
  const start = d => {
    let old = d && typeof d.topic === "string" ? d : null, back = null;
    if (!old) try { old = JSON.parse(sessionStorage.getItem("guide")); } catch (e) {}
    const g = good(old);
    if (g) ({ topic, picks, kind, from } = g);
    else if (old) { kind = KINDS.some(k => k[0] === old.kind) ? old.kind : ""; query = String(old.query || "").slice(0, 200); }
    if (old && g) query = String(old.query || "").slice(0, 200);
    if (!g) { // no problem is open in this tab
      try { back = JSON.parse(localStorage.getItem("guide-place")); } catch (e) {}
      if (back && Date.now() - back.t < DAYS) saved = good(back);
      if (!old) try { const k = localStorage.getItem("guide-kind"); if (KINDS.some(x => x[0] === k)) kind = k; } catch (e) {}
    }
    draw(false);
  };
  start();
}
