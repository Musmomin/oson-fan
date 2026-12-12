// Interaktiv modellar. mount() HTML ni root ga chizadi va tozalash funksiyasini qaytaradi.
const EL = ["", ["Vodorod", "H"], ["Geliy", "He"], ["Litiy", "Li"], ["Berilliy", "Be"], ["Bor", "B"],
  ["Uglerod", "C"], ["Azot", "N"], ["Kislorod", "O"], ["Ftor", "F"], ["Neon", "Ne"]];
const fmt = x => (+x.toFixed(2)).toString().replace(".", ",");

export function mount(type, root) {
  const $ = s => root.querySelector(s);
  if (type === "ohm") {
    root.innerHTML = `<svg viewBox="0 0 400 220" role="img" aria-label="Batareya, rezistor va lampochkadan iborat elektr zanjiri">
      <rect x="40" y="40" width="320" height="140" rx="14" fill="none" stroke="currentColor" stroke-width="4"/>
      <rect x="20" y="85" width="40" height="50" rx="6" fill="var(--c)"/>
      <text x="40" y="116" text-anchor="middle" fill="var(--on-c)" font-size="14" font-weight="700">U</text>
      <rect x="160" y="168" width="80" height="24" rx="4" fill="var(--surface)" stroke="currentColor" stroke-width="3"/>
      <path d="M168 180h8l4-8 8 16 8-16 8 16 8-16 4 8h8" fill="none" stroke="currentColor" stroke-width="2.5"/>
      <text x="200" y="212" text-anchor="middle" font-size="14" fill="currentColor">R</text>
      <circle id="glow" cx="200" cy="40" r="34" fill="var(--glow)" opacity=".5"/>
      <circle cx="200" cy="40" r="18" fill="var(--surface)" stroke="currentColor" stroke-width="3"/>
      <path d="M192 44q8-14 16 0" fill="none" stroke="currentColor" stroke-width="2"/></svg>
      <div class="ctl">
        <label>Kuchlanish U<input type="range" id="u" min="1" max="24" value="12"><output id="uo"></output></label>
        <label>Qarshilik R<input type="range" id="r" min="1" max="20" value="4"><output id="ro"></output></label>
      </div><p class="read" id="ohmr" aria-live="polite"></p>`;
    const f = () => {
      const U = +$("#u").value, R = +$("#r").value, I = U / R;
      $("#uo").textContent = U + " V"; $("#ro").textContent = R + " Ω";
      $("#ohmr").innerHTML = `Tok kuchi: <strong>I = ${U} / ${R} = ${fmt(I)} A</strong>. Kuchlanishni oshirsangiz, lampa yorqinroq yonadi.`;
      $("#glow").setAttribute("r", 14 + Math.min(I, 12) * 4);
      $("#glow").setAttribute("opacity", Math.min(.15 + I / 10, .9));
    };
    $("#u").oninput = $("#r").oninput = f; f();
    return () => {};
  }

  if (type === "ind") {
    root.innerHTML = `<svg viewBox="0 0 400 230" role="img" aria-label="G'altak, magnit va galvanometr">
      <g fill="none" stroke="var(--c)" stroke-width="6">${[0, 1, 2, 3, 4, 5].map(k => `<ellipse cx="${210 + k * 18}" cy="110" rx="9" ry="46"/>`).join("")}</g>
      <path d="M300 150v40h-60M210 150v40h-20" fill="none" stroke="currentColor" stroke-width="3"/>
      <g transform="translate(215 196)"><path d="M-36 0a36 36 0 0 1 72 0z" fill="var(--bg)" stroke="currentColor" stroke-width="3"/>
      <line id="ndl" x1="0" y1="0" x2="0" y2="-30" stroke="var(--km)" stroke-width="3" stroke-linecap="round"/><circle r="4" fill="currentColor"/></g>
      <g id="mag"><rect x="0" y="94" width="50" height="32" rx="3" fill="var(--km)"/><rect x="50" y="94" width="50" height="32" rx="3" fill="var(--fz)"/>
      <text x="25" y="116" text-anchor="middle" fill="#fff" font-weight="700">N</text><text x="75" y="116" text-anchor="middle" fill="#fff" font-weight="700">S</text></g></svg>
      <div class="ctl"><label>Magnit joyi<input type="range" id="mp" min="0" max="100" value="10"><output id="mpo"></output></label></div>
      <div class="nav" style="margin-top:6px"><button class="btn line" id="auto" type="button">Avtomatik harakat</button></div>
      <p class="read" id="indr" aria-live="polite">Magnitni sekin, keyin tez suring va strelkaga qarang.</p>`;
    let last = +$("#mp").value, v = 0, auto = false, t0 = 0, raf = 0, prevMsg = "";
    const tick = ts => {
      if (auto) { t0 = t0 || ts; $("#mp").value = 50 + 45 * Math.sin((ts - t0) / 600); }
      const cur = +$("#mp").value;
      v = v * .85 + (cur - last) * .6; last = cur;
      $("#mag").setAttribute("transform", `translate(${cur * 2.2} 0)`);
      $("#mpo").textContent = Math.round(cur) + "%";
      const d = (50 + cur * 2.2 - 255) / 70;
      const ang = Math.max(-70, Math.min(70, v * 16 * Math.exp(-(d ** 2))));
      $("#ndl").setAttribute("transform", `rotate(${ang})`);
      const msg = Math.abs(ang) < 1
        ? "Magnit to'xtagan yoki g'altakdan uzoq: oqim o'zgarmayapti, <strong>tok yo'q</strong>."
        : `Oqim o'zgaryapti: <strong>${ang > 0 ? "o'ngga" : "chapga"} tok</strong>, kuchi ${Math.round(Math.abs(ang) / 70 * 10) * 10}%. Yo'nalishni almashtirsangiz, strelka ham teskari buriladi.`;
      if (msg !== prevMsg) { $("#indr").innerHTML = msg; prevMsg = msg; }
      raf = requestAnimationFrame(tick);
    };
    $("#auto").onclick = () => { auto = !auto; t0 = 0; $("#auto").textContent = auto ? "To'xtatish" : "Avtomatik harakat"; };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }

  if (type === "atom") {
    root.innerHTML = `<svg viewBox="0 0 400 260" role="img" aria-label="Atom modeli: yadro va elektron qobiqlari">
      <circle cx="200" cy="130" r="60" fill="none" stroke="var(--line)" stroke-width="2"/>
      <circle cx="200" cy="130" r="105" fill="none" stroke="var(--line)" stroke-width="2"/>
      <g id="nuc"></g><g id="els"></g></svg>
      <div class="ctl">
        <label>Protonlar<input type="range" id="pn" min="1" max="10" value="6"><output id="pno"></output></label>
        <label>Neytronlar<input type="range" id="nn" min="0" max="12" value="6"><output id="nno"></output></label>
        <label>Elektronlar<input type="range" id="en" min="0" max="10" value="6"><output id="eno"></output></label>
      </div><p class="read" id="atr" aria-live="polite"></p>`;
    const f = () => {
      const p = +$("#pn").value, n = +$("#nn").value, e = +$("#en").value;
      $("#pno").textContent = p; $("#nno").textContent = n; $("#eno").textContent = e;
      let nu = "";
      for (let j = 0; j < p + n; j++) {
        const a = j * 2.4, r = 4 + Math.sqrt(j) * 5.2;
        const proton = Math.floor((j + 1) * p / (p + n)) > Math.floor(j * p / (p + n));
        nu += `<circle cx="${200 + r * Math.cos(a)}" cy="${130 + r * Math.sin(a)}" r="7" fill="${proton ? "var(--km)" : "var(--mute)"}" stroke="var(--surface)" stroke-width="1.5"/>`;
      }
      $("#nuc").innerHTML = nu;
      let el = "";
      for (let j = 0; j < e; j++) {
        const outer = j >= 2, count = outer ? e - 2 : Math.min(e, 2), idx = outer ? j - 2 : j, R = outer ? 105 : 60;
        const a = idx / count * Math.PI * 2 - Math.PI / 2, x = 200 + R * Math.cos(a), y = 130 + R * Math.sin(a);
        el += `<circle cx="${x}" cy="${y}" r="8" fill="var(--fz)"/><text x="${x}" y="${y + 4}" text-anchor="middle" font-size="12" fill="#fff">−</text>`;
      }
      $("#els").innerHTML = el;
      const q = p - e, [nm, sy] = EL[p];
      $("#atr").innerHTML = `Bu <strong>${nm} (${sy})</strong>, tartib raqami ${p}, massasi ≈ ${p + n}. ${q === 0 ? "Atom neytral." : `Bu ion, zaryadi ${q > 0 ? "+" : "−"}${Math.abs(q)}.`} Qizil sharlar proton, kulranglar neytron, ko'klar elektron.`;
    };
    ["#pn", "#nn", "#en"].forEach(id => $(id).oninput = f); f();
    return () => {};
  }
  return () => {};
}
