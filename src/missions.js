import { POLYFORK } from "./polyfork.js";

export const DIRS = [
  { name: "kanan", dr: 0, dc: 1, arrow: "➡️" },
  { name: "bawah", dr: 1, dc: 0, arrow: "⬇️" },
  { name: "kiri", dr: 0, dc: -1, arrow: "⬅️" },
  { name: "atas", dr: -1, dc: 0, arrow: "⬆️" },
];

export const ITEM_CATALOG = {
  B: { name: "Tas sekolah", img: POLYFORK.backpack.img, defaultPrice: 6000 },
  K: { name: "Buku cerita", img: POLYFORK.book.img, defaultPrice: 5000 },
  R: { name: "Roket mainan", img: POLYFORK.rocket.img, defaultPrice: 7000 },
};

const rp = (n) => "Rp" + n.toLocaleString("id-ID");

export const MISSIONS = [
  {
    id: 1, tema: "Hello, Junior Coder FINCODE Reguler!",
    konsep: "Urutan & event mulai: blok arah menggerakkan Schoolkid di peta.",
    keuangan: "Mengenal lembaran rupiah simulasi Rp1.000–Rp20.000 sepanjang semester.",
    desc: "Susun blok Maju agar Schoolkid sampai ke kios toko di kanan. Kumpulkan 2 koin emas di sepanjang jalanmu!",
    grid: ["........", "S.C..C.G", "........", "........"],
    budget: 0, winType: "goal",
  },
  {
    id: 2, tema: "Rute Belanja Beranggaran",
    konsep: "Urutan rute multi-titik: belanja sesuai urutan daftar.",
    keuangan: "Daftar belanja 3 barang dengan batas anggaran Rp15.000 — jumlahkan dulu sebelum berjalan.",
    desc: "Beli tas, buku, lalu roket mainan sesuai urutan. Totalnya harus tetap dalam anggaran Rp15.000.",
    grid: ["........", "........", "S.B.K.RG", "........"],
    budget: 15000, prices: { B: 5000, K: 4000, R: 3000 }, winType: "goalItems",
  },
  {
    id: 3, tema: "Jika…Maka… Pilih Rute!",
    konsep: "Kondisi sederhana: jalan lurus terhalang pohon, pilih rute atas atau bawah.",
    keuangan: "Kebutuhan vs keinginan dalam anggaran Rp10.000: buku Rp8.000 atau roket Rp5.000?",
    desc: "Ada pohon besar di tengah jalan! Belok ke atas untuk buku kebutuhan, atau ke bawah untuk roket keinginan. Keduanya boleh — asal uangmu cukup.",
    grid: ["...B...G", "........", "S..#....", "........", "...R...."],
    budget: 10000, prices: { B: 8000, R: 5000 }, winType: "goalAnyItem",
  },
  {
    id: 4, tema: "Detektif Harga & Total",
    konsep: "Membaca hasil misi toko dan mencocokkannya dengan catatan kertas.",
    keuangan: "Membaca label harga, menjumlah 2–3 harga, dan membandingkan barang termurah.",
    desc: "Tiga barang menunggu di jalan. Kumpulkan semuanya dan periksa: apakah total belanjamu sama dengan hitungan di lembar budget?",
    grid: ["........", "S.K.B.RG", "........", "........"],
    budget: 20000, prices: { K: 3000, B: 5000, R: 4000 }, winType: "goalItems",
  },
  {
    id: 5, tema: "Loop Menabung",
    konsep: "Pengulangan: blok Ulangi menjalankan langkah yang sama berkali-kali.",
    keuangan: "Menabung rutin Rp2.000 per putaran menuju target Rp10.000.",
    desc: "Celengan tabungan ada di ujung jalan. Setiap kali kamu masuk ke celengan, tabunganmu bertambah Rp2.000. Gunakan blok Ulangi untuk bolak-balik dengan hemat blok!",
    grid: ["........", "........", "S....C.T", "........"],
    budget: 0, winType: "piggy", piggyTarget: 10000, piggyPerCoin: 2000, piggyPerEntry: 2000,
  },
  {
    id: 6, tema: "Kasir Pintar: Diskon & Kembalian",
    konsep: "Kondisi bersyarat pada anggaran: diskon hanya berlaku bila syarat belanja terpenuhi.",
    keuangan: "Belanja Rp20.000 atau lebih mendapat potongan Rp2.000. Hitung kembalianmu dari Rp25.000.",
    desc: "Beli semua barang, lalu sampailah ke kasir robot. Belanja Rp20.000 ke atas mendapat diskon Rp2.000. Berapa kembalianmu?",
    grid: ["........", "SB.K.R.G", "........", "........"],
    budget: 25000, prices: { B: 12000, K: 5000, R: 4000 }, winType: "goalItems",
    discount: { min: 20000, amount: 2000 },
  },
  {
    id: 7, tema: "Oops! Saatnya Debug di Peta",
    konsep: "Strategi debug: jalankan, bandingkan dengan tujuan, tunjuk blok penyebab, ubah satu hal, uji ulang.",
    keuangan: "Audit belanja: periksa total yang salah rancangan pada rute teman.",
    desc: "Jalan lurus ke kanan ternyata terhalang pohon! Rute pertamamu pasti salah — itu namanya bug. Cari penyebabnya, perbaiki urutan blokmu, lalu uji ulang.",
    grid: ["S...#...", "........", "....#...", "........", "...B...G"],
    budget: 10000, prices: { B: 6000 }, winType: "goalItems",
  },
  {
    id: 8, tema: "Misi Toko Mini Terpadu",
    konsep: "Menggabungkan urutan, belok, rintangan, dan pengumpulan barang dalam satu misi utuh.",
    keuangan: "Aturan ekonomi misi konsisten: harga tertulis dan anggaran ditaati sampai selesai.",
    desc: "Rancang rutenya di kepala dulu: ambil buku, tas, lalu roket, dan hindari pohon. Pekerjaan pilotmu: selesaikan misi toko ini sampai ke kios!",
    grid: ["S..K....", "........", "...B..#.", "......R.", "......G."],
    budget: 16000, prices: { K: 5000, B: 4000, R: 6000 }, winType: "goalItems",
  },
  {
    id: 9, tema: "Target Tabunganku",
    konsep: "Memantau progres tabungan terhadap target; kondisi “target tercapai”.",
    keuangan: "Target proyek Rp25.000 simulasi dibagi menjadi setoran kecil yang berulang.",
    desc: "Koin memberimu Rp2.000 dan celengan Rp5.000 setiap kali kamu masuk. Capai target tabungan Rp25.000 dengan bolak-balik yang cerdik!",
    grid: ["........", "........", "S...C.CT", "........"],
    budget: 0, winType: "piggy", piggyTarget: 25000, piggyPerCoin: 2000, piggyPerEntry: 5000,
  },
  {
    id: 10, tema: "Rantai Misi Pasar Junior",
    konsep: "Misi multi-tahap: peta → toko → kasir robot → tabungan → selesai.",
    keuangan: "Alur belanja lengkap lintas tahap dengan anggaran Rp12.000.",
    desc: "Selesaikan rantai misinya: ambil tas dan buku, sapa kasir robot, isi celengan, lalu berakhirlah di kios pasar!",
    grid: ["S..B....", "........", "...K..*.", ".......T", ".......G"],
    budget: 12000, prices: { B: 5000, K: 4000 }, winType: "goalItemsPiggy", piggyTarget: 2000, piggyPerEntry: 2000,
  },
  {
    id: 11, tema: "Proyek Akhir: Pasarku di FINCODE Reguler",
    konsep: "Integrasi mandiri tanpa didikte langkah demi langkah — rancanganmu sendiri.",
    keuangan: "Pasar rancanganmu: barang, harga konsisten, anggaran pemain, dan target menabung.",
    desc: "Ini proyekmu! Pilih minimal 2 barang untuk dibeli dalam anggaran Rp20.000, lewati pohon-pohonnya, dan sampailah ke kios pasar di ujung kanan bawah.",
    grid: ["S...B....", "..#......", "....#..K.", ".R....#..", ".....B...", "*.......G"],
    budget: 20000, prices: { B: 8000, K: 6000, R: 7000 }, winType: "goalMinItems", minItems: 2,
  },
  {
    id: 12, tema: "Junior Coder FINCODE Reguler Showcase",
    konsep: "Finalisasi dan uji publik: portofolio misi terbaikmu dibagikan ke pengunjung.",
    keuangan: "Ceritakan keputusan harga, diskon, anggaran, dan target menabung dalam proyekmu.",
    desc: "Pamerkan kemampuanmu! Kumpulkan semua 3 koin emas, boleh juga membeli roket mainan, lalu akhiri perjalananmu di kios pasar. Siap untuk presentasi showcase!",
    grid: ["S.C.....", "....#...", "..C...C.", "....R...", ".......G"],
    budget: 10000, prices: { R: 7000 }, winType: "goalCoins", minCoins: 3,
  },
];

export function parseMission(m) {
  const cells = [];
  let start = { r: 0, c: 0, dir: 0 };
  m.grid.forEach((row, r) => {
    [...row].forEach((ch, c) => {
      if (ch === "S") start = { r, c, dir: m.dir ?? 0 };
      cells.push({ r, c, ch });
    });
  });
  const itemCells = cells.filter((x) => ITEM_CATALOG[x.ch]);
  return { cells, start, itemCells, rows: m.grid.length, cols: m.grid[0].length };
}

export function priceOf(m, ch) {
  return (m.prices && m.prices[ch]) ?? ITEM_CATALOG[ch].defaultPrice;
}

/**
 * Simulasi program blok pada satu misi.
 * Program = array node: {id,type:'move'|'left'|'right'|'ifBlocked'} | {id,type:'repeat',count,children}
 * Mengembalikan { trace, win, message, state, receipt }
 */
export function simulate(m, program) {
  const { cells, start, itemCells } = parseMission(m);
  const byPos = new Map(cells.map((x) => [`${x.r},${x.c}`, x.ch]));
  const st = {
    r: start.r, c: start.c, dir: start.dir,
    wallet: m.budget, totalBelanja: 0, tabungan: 0, coins: 0,
    items: [], coinsTaken: [], discountApplied: false, discount: 0, capped: false,
  };
  const trace = [];
  const messages = [];
  const say = (msg) => { if (msg && !messages.includes(msg)) messages.push(msg); };
  const atGoal = () => byPos.get(`${st.r},${st.c}`) === "G";

  function snapshot(blockId, label, msg) {
    trace.push({
      blockId, label, r: st.r, c: st.c, dir: st.dir,
      wallet: st.wallet, totalBelanja: st.totalBelanja, tabungan: st.tabungan, coins: st.coins,
      items: [...st.items], coinsTaken: [...st.coinsTaken], discount: st.discount, msg,
    });
    if (trace.length > 400) st.capped = true;
  }
  function enterCellEvents(blockId, label) {
    const key = `${st.r},${st.c}`;
    const ch = byPos.get(key);
    let msg = label;
    if (ch === "C" && !st.coinsTaken.includes(key)) {
      st.coinsTaken.push(key); st.coins += 1;
      st.tabungan += m.piggyPerCoin || 0;
      msg = `Koin emas! +1 koin${m.piggyPerCoin ? `, tabungan +${rp(m.piggyPerCoin)}` : ""}`;
    } else if (ITEM_CATALOG[ch]) {
      if (!st.items.includes(key)) {
        const price = priceOf(m, ch);
        if (st.wallet >= price) {
          st.wallet -= price; st.totalBelanja += price; st.items.push(key);
          msg = `${ITEM_CATALOG[ch].name} dibeli seharga ${rp(price)}. Sisa uangmu ${rp(st.wallet)}.`;
        } else {
          msg = `Uangmu belum cukup untuk ${ITEM_CATALOG[ch].name} (${rp(price)}).`;
        }
      } else msg = label;
    } else if (ch === "T") {
      const gain = m.piggyPerEntry || 2000;
      st.tabungan += gain;
      msg = `Masuk celengan! Tabungan +${rp(gain)} → ${rp(st.tabungan)}`;
    } else if (ch === "*") {
      msg = "Halo! Aku Kasir Robot. Teruslah ke kios pasarnya ya.";
    } else if (ch === "G") {
      msg = "Sampai di kios pasar!";
      if (m.discount && !st.discountApplied && st.totalBelanja >= m.discount.min) {
        st.discountApplied = true; st.discount = m.discount.amount; st.wallet += m.discount.amount;
        msg = `Promo! Belanja ${rp(st.totalBelanja)} mendapat diskon ${rp(m.discount.amount)}. Kembalianmu ${rp(st.wallet)}.`;
      }
    }
    say(msg);
    snapshot(blockId, label, msg);
  }
  function blockedAhead() {
    const d = DIRS[st.dir];
    const nr = st.r + d.dr, nc = st.c + d.dc;
    const ch = byPos.get(`${nr},${nc}`);
    return ch === undefined || ch === "#";
  }
  function walk(nodes) {
    for (const node of nodes) {
      if (st.capped) return;
      if (node.type === "move") {
        if (blockedAhead()) { snapshot(node.id, "Maju", "Ada rintangan di depan! Berhenti. Coba blok belok."); }
        else { const d = DIRS[st.dir]; st.r += d.dr; st.c += d.dc; enterCellEvents(node.id, "Maju"); }
      } else if (node.type === "left") {
        st.dir = (st.dir + 3) % 4; snapshot(node.id, "Belok kiri", `Sekarang menghadap ${DIRS[st.dir].name}.`);
      } else if (node.type === "right") {
        st.dir = (st.dir + 1) % 4; snapshot(node.id, "Belok kanan", `Sekarang menghadap ${DIRS[st.dir].name}.`);
      } else if (node.type === "ifBlocked") {
        if (blockedAhead()) {
          st.dir = (st.dir + 1) % 4;
          snapshot(node.id, "Jika ada rintangan, belok kanan", `Di depan ada rintangan — belok kanan, sekarang menghadap ${DIRS[st.dir].name}.`);
        } else {
          snapshot(node.id, "Jika ada rintangan, belok kanan", "Di depan aman, tidak perlu belok. Lanjut!");
        }
      } else if (node.type === "repeat") {
        for (let i = 0; i < (node.count || 1) && !st.capped; i++) walk(node.children || []);
      }
    }
  }
  walk(program || []);

  let win = false;
  if (m.winType === "goal") win = atGoal();
  else if (m.winType === "goalItems") win = atGoal() && st.items.length >= itemCells.length && itemCells.length > 0;
  else if (m.winType === "goalAnyItem") win = atGoal() && st.items.length >= 1;
  else if (m.winType === "goalMinItems") win = atGoal() && st.items.length >= (m.minItems || 1);
  else if (m.winType === "goalCoins") win = atGoal() && st.coins >= (m.minCoins || 1);
  else if (m.winType === "piggy") win = st.tabungan >= (m.piggyTarget || 0);
  else if (m.winType === "goalItemsPiggy") win = atGoal() && st.items.length >= itemCells.length && st.tabungan >= (m.piggyTarget || 0);

  return {
    trace, win, messages, state: st,
    receipt: {
      items: st.items.map((key) => {
        const [r, c] = key.split(",").map(Number);
        const ch = byPos.get(key);
        return { name: ITEM_CATALOG[ch].name, ch, price: priceOf(m, ch) };
      }),
      total: st.totalBelanja, discount: st.discount, kembalian: st.wallet,
    },
  };
}
