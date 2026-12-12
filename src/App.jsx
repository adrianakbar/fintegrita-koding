import { Suspense, lazy, useEffect, useMemo, useRef, useState } from "react";
const PolyforkScene = lazy(() => import("./PolyforkScene.jsx"));
import { POLYFORK, POLYFORK_CREDITS } from "./polyfork.js";
import { MISSIONS, ITEM_CATALOG, DIRS, parseMission, priceOf, simulate } from "./missions.js";

const rp = (n) => "Rp" + Number(n).toLocaleString("id-ID");
const SHORT_TITLES = ["", "Hello Junior Coder", "Rute Belanja", "Pilih Rute!", "Detektif Harga", "Loop Menabung", "Kasir Pintar", "Debug di Peta", "Misi Toko Mini", "Target Tabunganku", "Rantai Misi", "Pasarku", "Showcase"];

function loadProfile() {
  try { return JSON.parse(localStorage.getItem("koding-reguler-profile") || "{}"); } catch { return {}; }
}
function loadProgress(name) {
  try { return JSON.parse(localStorage.getItem(`koding-reguler-progress:${name || "tamu"}`) || "[]"); } catch { return []; }
}

export default function App() {
  const [profile, setProfile] = useState(loadProfile);
  const [draftName, setDraftName] = useState(profile.name || "");
  const [completed, setCompleted] = useState(() => loadProgress(loadProfile().name));
  const [missionId, setMissionId] = useState(1);
  const [program, setProgram] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [run, setRun] = useState(null); // {trace, result, idx, done}
  const idRef = useRef(1);
  const timerRef = useRef(null);
  const mission = MISSIONS.find((m) => m.id === missionId);
  const parsed = useMemo(() => parseMission(mission), [mission]);

  useEffect(() => () => clearInterval(timerRef.current), []);
  useEffect(() => { setProgram([]); setSelectedId(null); setRun(null); clearInterval(timerRef.current); }, [missionId]);

  const saveProfile = () => {
    const name = draftName.trim().slice(0, 24);
    const next = { name, role: profile.role || "Siswa" };
    setProfile(next);
    localStorage.setItem("koding-reguler-profile", JSON.stringify(next));
    setCompleted(loadProgress(name));
  };
  const setRole = (role) => {
    const next = { ...profile, role };
    setProfile(next);
    localStorage.setItem("koding-reguler-profile", JSON.stringify(next));
  };
  const markComplete = (id) => {
    setCompleted((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id].sort((a, b) => a - b);
      localStorage.setItem(`koding-reguler-progress:${profile.name || "tamu"}`, JSON.stringify(next));
      return next;
    });
  };

  // ---------- editor blok ----------
  const newNode = (type) => {
    const node = { id: idRef.current++, type };
    if (type === "repeat") { node.count = 3; node.children = []; }
    return node;
  };
  function listFor(nodes, targetId) {
    if (!targetId) return nodes;
    for (const n of nodes) {
      if (n.id === targetId && n.type === "repeat") return n.children;
      if (n.children) { const found = listFor(n.children, targetId); if (found) return found; }
    }
    return null;
  }
  function addBlock(type) {
    const node = newNode(type);
    setProgram((prev) => {
      const target = listFor(prev, selectedId) || prev;
      target.push(node);
      return [...prev];
    });
    if (type === "repeat") setSelectedId(node.id);
    setRun(null);
  }
  function deleteNode(nodes, targetId) {
    return nodes.filter((n) => n.id !== targetId).map((n) => (n.children ? { ...n, children: deleteNode(n.children, targetId) } : n));
  }
  function changeCount(nodes, targetId, delta) {
    return nodes.map((n) => {
      if (n.id === targetId) return { ...n, count: Math.min(9, Math.max(1, (n.count || 1) + delta)) };
      if (n.children) return { ...n, children: changeCount(n.children, targetId, delta) };
      return n;
    });
  }
  const BLOCK_META = {
    move: { label: "Maju", icon: "➡️", cls: "b-move" },
    left: { label: "Belok kiri", icon: "↩️", cls: "b-left" },
    right: { label: "Belok kanan", icon: "↪️", cls: "b-right" },
    ifBlocked: { label: "Jika rintangan di depan → belok kanan", icon: "🧱", cls: "b-if" },
    repeat: { label: "Ulangi", icon: "🔁", cls: "b-repeat" },
  };
  function renderNodes(nodes, depth = 0) {
    return nodes.map((n) => {
      const meta = BLOCK_META[n.type];
      const isContainer = n.type === "repeat";
      const selected = selectedId === n.id;
      return (
        <div key={n.id} className={`block-row ${meta.cls} ${selected ? "selected" : ""} ${run && run.currentBlockId === n.id ? "running" : ""}`}>
          <button type="button" className="block-main" style={{ marginLeft: depth * 18 }}
            onClick={() => { if (isContainer) setSelectedId(selected ? null : n.id); }}>
            <span aria-hidden>{meta.icon}</span> {meta.label}
            {isContainer && <strong>× {n.count}</strong>}
          </button>
          {isContainer && (
            <span className="block-tools">
              <button type="button" onClick={() => setProgram((p) => changeCount(p, n.id, -1))} aria-label="Kurangi ulangan">−</button>
              <button type="button" onClick={() => setProgram((p) => changeCount(p, n.id, 1))} aria-label="Tambah ulangan">+</button>
            </span>
          )}
          <button type="button" className="block-del" onClick={() => { setProgram((p) => deleteNode(p, n.id)); if (selectedId === n.id) setSelectedId(null); }} aria-label={`Hapus blok ${meta.label}`}>×</button>
          {isContainer && <div className="block-children">{renderNodes(n.children || [], depth + 1)}</div>}
        </div>
      );
    });
  }

  // ---------- jalankan ----------
  function startRun() {
    if (!program.length) return;
    clearInterval(timerRef.current);
    const result = simulate(mission, program);
    setRun({ trace: result.trace, result, idx: -1, done: false, currentBlockId: null });
    timerRef.current = setInterval(() => {
      setRun((prev) => {
        if (!prev) return prev;
        const nextIdx = prev.idx + 1;
        if (nextIdx >= prev.trace.length) {
          clearInterval(timerRef.current);
          if (prev.result.win) markComplete(missionId);
          return { ...prev, idx: prev.trace.length - 1, done: true, currentBlockId: null };
        }
        return { ...prev, idx: nextIdx, currentBlockId: prev.trace[nextIdx]?.blockId ?? null };
      });
    }, 620);
  }
  function stopRun() { clearInterval(timerRef.current); setRun(null); }

  const snap = run && run.trace.length ? run.trace[Math.max(0, run.idx)] : null;
  const playerPos = snap ? { r: snap.r, c: snap.c } : { r: parsed.start.r, c: parsed.start.c };
  const playerDir = snap ? snap.dir : parsed.start.dir;
  const wallet = snap ? snap.wallet : mission.budget;
  const tabungan = snap ? snap.tabungan : 0;
  const coins = snap ? snap.coins : 0;
  const liveItems = snap ? snap.items : [];
  const liveCoins = snap ? snap.coinsTaken : [];

  const cellImg = (ch) => {
    if (ch === "#") return POLYFORK.tree.img;
    if (ch === "G") return POLYFORK.marketStall.img;
    if (ch === "T") return POLYFORK.coinStack.img;
    if (ch === "*") return POLYFORK.robot.img;
    if (ITEM_CATALOG[ch]) return ITEM_CATALOG[ch].img;
    return null;
  };

  return (
    <div className="page">
      <header className="site-header">
        <a className="brand" href="#atas">
          <span className="brand-blocks" aria-hidden><i className="bb1" /><i className="bb2" /><i className="bb3" /></span>
          <span>FINCODE <strong>Reguler</strong><small>koding.fintegrita.com</small></span>
        </a>
        <nav>
          <a href="#misi">Misi</a><a href="#kurikulum">Kurikulum</a><a href="#guru">Untuk Guru &amp; Orang Tua</a>
          <a className="nav-cta" href="#misi">Mulai Misi 1</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="atas">
          <div className="hero-copy">
            <p className="pill">Kelas Koding Reguler • Usia 7–9 tahun • 12 pertemuan × 60 menit</p>
            <h1>Bikin program pertamamu di FINCODE Reguler.</h1>
            <p className="lead">
              Susun blok visual, gerakkan Schoolkid melintasi peta, kumpulkan koin, belanja di pasar simulasi,
              dan capai target tabunganmu — sambil belajar urutan, pengulangan, kondisi, dan debugging.
            </p>
            <div className="hero-actions">
              <a className="btn primary" href="#misi">▶ Mainkan Misi 1</a>
              <a className="btn ghost" href="#kurikulum">Lihat 12 Pertemuan</a>
            </div>
            <p className="note-box">
              Platform baru khusus <strong>kelas reguler</strong>. Situs <a href="https://coder.fintegrita.com" target="_blank" rel="noreferrer">coder.fintegrita.com</a> tetap
              dipakai untuk Coding Kids 5–6 tahun dan tidak diubah.
            </p>
          </div>
          <div className="hero-3d card">
            <Suspense fallback={<div className="scene-fallback" style={{ height: 320 }}><img src={POLYFORK.schoolkid.img} alt="Schoolkid — model 3D Polyfork" /></div>}>
              <PolyforkScene height={320} />
            </Suspense>
            <p className="scene-caption">Schoolkid 3D dari Polyfork — seret untuk memutar. Model dimuat langsung dari CDN Polyfork (CC BY 4.0).</p>
            <div className="hero-strip">
              <figure><img src={POLYFORK.marketStall.img} alt="Kios pasar Polyfork" loading="lazy" /><figcaption>Kios Pasar</figcaption></figure>
              <figure><img src={POLYFORK.robot.img} alt="Kasir robot Polyfork" loading="lazy" /><figcaption>Kasir Robot</figcaption></figure>
              <figure><img src={POLYFORK.coinStack.img} alt="Tumpukan koin emas Polyfork" loading="lazy" /><figcaption>Celengan</figcaption></figure>
              <figure><img src={POLYFORK.rocket.img} alt="Roket mainan Polyfork" loading="lazy" /><figcaption>Hadiah</figcaption></figure>
            </div>
          </div>
        </section>

        <section className="lab card" id="misi">
          <div className="lab-head">
            <div>
              <p className="eyebrow">Laboratorium Misi</p>
              <h2>Misi {mission.id}: {mission.tema}</h2>
              <p className="mission-desc">{mission.desc}</p>
              <p className="mission-meta"><strong>Konsep coding:</strong> {mission.konsep}</p>
              <p className="mission-meta"><strong>Uang &amp; tabungan:</strong> {mission.keuangan}</p>
            </div>
            <div className="profile-box">
              <label>Nama siswa
                <input value={draftName} onChange={(e) => setDraftName(e.target.value)} onBlur={saveProfile} onKeyDown={(e) => e.key === "Enter" && saveProfile()} placeholder="Nama panggilan" maxLength={24} />
              </label>
              <label>Peran
                <select value={profile.role || "Siswa"} onChange={(e) => setRole(e.target.value)}>
                  <option>Siswa</option><option>Guru</option><option>Orang Tua</option>
                </select>
              </label>
              <p className="progress-text">Misi selesai: <strong>{completed.length}/12</strong></p>
              <div className="progress-bar"><span style={{ width: `${(completed.length / 12) * 100}%` }} /></div>
              <p className="tiny">Profil &amp; progres tersimpan di perangkat ini (mode demo lokal). Akun server untuk kelas menyusul pada tahap produksi.</p>
            </div>
          </div>

          <div className="mission-picker" role="tablist" aria-label="Pilih misi pertemuan">
            {MISSIONS.map((m) => (
              <button key={m.id} type="button" role="tab" aria-selected={missionId === m.id}
                className={`mp-btn ${missionId === m.id ? "active" : ""} ${completed.includes(m.id) ? "done" : ""}`}
                onClick={() => setMissionId(m.id)}>
                <span>{completed.includes(m.id) ? "✓" : m.id}</span>{SHORT_TITLES[m.id]}
              </button>
            ))}
          </div>

          <div className="lab-grid">
            <div className="board-wrap">
              <div className="board" style={{ gridTemplateColumns: `repeat(${parsed.cols}, 1fr)` }} role="img" aria-label={`Papan misi ${mission.id}`}>
                {parsed.cells.map(({ r, c, ch }) => {
                  const key = `${r},${c}`;
                  const isPlayer = playerPos.r === r && playerPos.c === c;
                  const itemTaken = ITEM_CATALOG[ch] && liveItems.includes(key);
                  const coinTaken = ch === "C" && liveCoins.includes(key);
                  const img = coinTaken || itemTaken ? null : cellImg(ch);
                  return (
                    <div key={key} className={`cell ${ch === "#" ? "tree" : ""} ${ch === "G" ? "goal" : ""} ${(r + c) % 2 ? "alt" : ""}`}>
                      {ch === "S" && <span className="cell-label">MULAI</span>}
                      {img && <img src={img} alt="" loading="lazy" draggable="false" className={ch === "C" ? "coin-img" : ""} />}
                      {ch === "C" && !coinTaken && null}
                      {ch === "T" && <span className="cell-label">CELENGAN{mission.piggyTarget ? ` / ${rp(mission.piggyTarget)}` : ""}</span>}
                      {ch === "G" && <span className="cell-label">{mission.discount ? "KASIR" : "KIOS"}</span>}
                      {ITEM_CATALOG[ch] && !itemTaken && <span className="price-chip">{rp(priceOf(mission, ch))}</span>}
                      {itemTaken && <span className="taken">✓</span>}
                      {isPlayer && (
                        <span className="player" title="Schoolkid">
                          <img src={POLYFORK.schoolkid.img} alt="Schoolkid" draggable="false" />
                          <b style={{ transform: `rotate(${playerDir * 90}deg)` }}>▶</b>
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
              <div className="wallet-bar">
                <span>💰 Uang simulasi: <strong>{rp(wallet)}</strong>{mission.discount ? "" : ""}</span>
                <span>🪙 Koin misi: <strong>{coins}</strong></span>
                <span>🏺 Tabungan: <strong>{rp(tabungan)}</strong>{mission.piggyTarget ? ` / ${rp(mission.piggyTarget)}` : ""}</span>
                <span>🛒 Total belanja: <strong>{rp(snap ? snap.totalBelanja : 0)}</strong></span>
              </div>
              <p className="run-msg" aria-live="polite">
                {snap ? snap.msg : "Susun blokmu di panel kanan, lalu tekan Jalankan Program."}
                {run?.done && (run.result.win
                  ? <strong className="win"> 🎉 Misi selesai! Kerja bagus, Junior Coder!</strong>
                  : <strong className="lose"> Belum sampai tujuan — saatnya debug: periksa blok mana yang perlu diubah.</strong>)}
              </p>
              {run?.result && (
                <div className="receipt">
                  <h3>Struk belanja simulasi</h3>
                  {run.result.receipt.items.length === 0 ? <p>Belum ada barang yang dibeli.</p> : (
                    <ul>{run.result.receipt.items.map((it, i) => <li key={i}><span>{it.name}</span><span>{rp(it.price)}</span></li>)}</ul>
                  )}
                  <p className="r-row"><span>Subtotal</span><span>{rp(run.result.receipt.total)}</span></p>
                  {run.result.receipt.discount > 0 && <p className="r-row"><span>Diskon promo</span><span>−{rp(run.result.receipt.discount)}</span></p>}
                  <p className="r-row total"><span>Kembalian dari uangmu</span><span>{rp(run.result.receipt.kembalian)}</span></p>
                </div>
              )}
            </div>

            <div className="editor">
              <h3>1) Tambah blok</h3>
              <div className="palette">
                <button type="button" className="pal b-move" onClick={() => addBlock("move")}>➡️ Maju</button>
                <button type="button" className="pal b-left" onClick={() => addBlock("left")}>↩️ Belok kiri</button>
                <button type="button" className="pal b-right" onClick={() => addBlock("right")}>↪️ Belok kanan</button>
                <button type="button" className="pal b-repeat" onClick={() => addBlock("repeat")}>🔁 Ulangi (isi di dalamnya)</button>
                <button type="button" className="pal b-if" onClick={() => addBlock("ifBlocked")}>🧱 Jika rintangan → belok kanan</button>
              </div>
              {selectedId && <p className="sel-banner">Blok berikutnya masuk ke dalam <strong>Ulangi</strong> yang dipilih. <button type="button" onClick={() => setSelectedId(null)}>Selesai mengisi → blok utama</button></p>}
              <h3>2) Programku</h3>
              <div className="program">
                {program.length === 0 ? <p className="empty">Belum ada blok. Klik tombol blok di atas untuk mulai menyusun.</p> : renderNodes(program)}
                {selectedId && <p className="tiny">Klik lagi kepala blok Ulangi untuk berhenti mengisi di dalamnya.</p>}
              </div>
              <div className="run-actions">
                {!run || !run.done ? (
                  <button type="button" className="btn primary" onClick={startRun} disabled={!program.length}>▶ Jalankan Program</button>
                ) : (
                  <button type="button" className="btn primary" onClick={startRun} disabled={!program.length}>↻ Jalankan Lagi</button>
                )}
                {run && !run.done && <button type="button" className="btn ghost" onClick={stopRun}>⏹ Berhenti</button>}
                <button type="button" className="btn ghost" onClick={() => { setProgram([]); setSelectedId(null); stopRun(); }}>🗑 Hapus Semua</button>
              </div>
              <p className="tiny">Berpasangan itu seru: satu anak menyusun blok (driver), satu anak memeriksa rute dan harga (navigator). Tukar peran di tengah jalan!</p>
            </div>
          </div>
        </section>

        <section className="section" id="kurikulum">
          <p className="eyebrow">Kurikulum 12 Pertemuan</p>
          <h2>Satu semester, satu alur proyek: toko dan tabungan digital</h2>
          <p className="section-lead">Setiap pertemuan memakai misi FINCODE Reguler di atas, dipasangkan dengan lembar budget dan catatan debugging. Pukul 60 menit: pemantik konkret 8 menit, demo 7 menit, praktik berpasangan 25 menit, uji/debug 10 menit.</p>
          <div className="cards">
            {MISSIONS.map((m) => (
              <article key={m.id} className="card mini">
                <p className="mini-no">Pertemuan {m.id} {completed.includes(m.id) && <span className="done-tag">✓ selesai</span>}</p>
                <h3>{m.tema}</h3>
                <p><strong>Coding:</strong> {m.konsep}</p>
                <p><strong>Keuangan:</strong> {m.keuangan}</p>
                <button type="button" className="btn small" onClick={() => { setMissionId(m.id); document.getElementById("misi")?.scrollIntoView({ behavior: "smooth" }); }}>Buka Misi {m.id}</button>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="guru">
          <p className="eyebrow">Untuk Guru &amp; Orang Tua</p>
          <h2>Dirancang untuk kelas reguler, aman untuk anak</h2>
          <div className="cards three">
            <article className="card mini">
              <img className="mini-img" src={POLYFORK.laptop.img} alt="Laptop 3D Polyfork" loading="lazy" />
              <h3>Cara kelas berjalan</h3>
              <p>Satu perangkat untuk dua anak. Peran driver–navigator berganti di tengah sesi agar semua anak menyentuh blok, harga, dan debugging.</p>
            </article>
            <article className="card mini">
              <img className="mini-img" src={POLYFORK.robot.img} alt="Kasir robot Polyfork" loading="lazy" />
              <h3>Aman &amp; tanpa uang asli</h3>
              <p>Seluruh nominal adalah rupiah simulasi. Tidak ada pembelian, profil publik, atau permintaan data keuangan keluarga.</p>
            </article>
            <article className="card mini">
              <img className="mini-img" src={POLYFORK.cornerShop.img} alt="Bangunan toko Polyfork" loading="lazy" />
              <h3>Terpisah dari FINCODE Kids</h3>
              <p><a href="https://coder.fintegrita.com" target="_blank" rel="noreferrer">coder.fintegrita.com</a> tetap untuk Coding Kids 5–6 tahun. Platform ini khusus kelas reguler 7–9 tahun di domainnya sendiri.</p>
            </article>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p><strong>FINCODE Reguler</strong> — Kelas Koding Reguler Fintegrita Academy (7–9 tahun) • koding.fintegrita.com</p>
        <p className="credits-title">Aset 3D: Polyfork (polyfork.dev), dimuat dari CDN Polyfork — lisensi CC BY 4.0 untuk model GLB:</p>
        <ul className="credits">
          {POLYFORK_CREDITS.map((c) => <li key={c}>{c}</li>)}
        </ul>
        <p className="tiny">© Fintegrita Academy. Model 3D adalah karya Polyfork; aplikasi pembelajaran ini terpisah dari coder.fintegrita.com (FINCODE Coding Kids).</p>
      </footer>
    </div>
  );
}
