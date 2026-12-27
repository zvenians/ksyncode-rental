const $ = (id) => document.getElementById(id);
const paths = {
  ticket: "M3 5h18v5a2 2 0 0 0 0 4v5H3v-5a2 2 0 0 0 0-4z M15 5v3m0 3v2m0 3v3",
  pin: "M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0 M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  wheel:
    "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M2 11q10-5 20 0M3 13q7 0 7 8m4 0q0-8 7-8M12 12v1",
  date: "M4 5h16v16H4zM8 3v4m8-4v4M4 10h16M8 14h2m4 0h2M8 17h2",
  find: "M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0 M16 16l5 5",
  left: "M20 12H4m7-7-7 7 7 7",
  right: "M4 12h16m-7-7 7 7-7 7",
  open: "M5 19 19 5M6 5h13v13",
  bars: "M2 8h20M2 16h20",
  filter: "M3 7h4m4 0h10M3 17h10m4 0h4M7 5h4v4H7zM13 15h4v4h-4z",
  heart: "M12 21 3 12C-2 5 7 0 12 7c5-7 14-2 9 5z",
  swap: "M3 8h17l-5-5M21 16H4l5 5",
};
const icon = (k) =>
  '<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="' +
  paths[k] +
  '"/></svg>';
document
  .querySelectorAll("i")
  .forEach((i) => (i.innerHTML = icon(i.dataset.i)));
$("menu").onclick = () =>
  $("menu").setAttribute("aria-expanded", $("nav").classList.toggle("show"));
document.addEventListener("click", (e) => {
  if (!e.target.closest("#menu")) {
    $("nav").classList.remove("show");
    $("menu").setAttribute("aria-expanded", false);
  }
});
const cars = [
  [
    "Toyota Fortuner",
    "SUV",
    850,
    7,
    3,
    "Diesel",
    "Posisi duduk tinggi dan kabin lega untuk perjalanan jauh.",
  ],
  [
    "Innova Zenix",
    "MPV",
    650,
    7,
    3,
    "Hybrid",
    "Kursi terpisah di baris kedua memudahkan akses ke belakang.",
  ],
  [
    "Toyota Avanza",
    "MPV",
    350,
    7,
    2,
    "Bensin",
    "Bawa lebih banyak koper dengan melipat kursi baris ketiga.",
  ],
  [
    "Honda Brio",
    "City car",
    275,
    5,
    1,
    "Bensin",
    "Bodi ringkas untuk parkir di pusat kota dan perjalanan berdua.",
  ],
  [
    "Toyota Alphard",
    "Premium",
    1800,
    7,
    4,
    "Bensin",
    "Pintu geser dan kursi tengah yang bisa direbahkan untuk perjalanan bisnis.",
  ],
  [
    "Honda HR-V",
    "SUV",
    550,
    5,
    2,
    "Bensin",
    "Lima kursi dengan bagasi terpisah untuk perjalanan akhir pekan.",
  ],
].map(([name, type, price, seats, bags, fuel, desc], id) => ({
  name,
  type,
  price,
  seats,
  bags,
  fuel,
  desc,
  id,
}));
const slides = [
  ["coast", 0],
  ["plain", 3],
  ["terminal", 4],
];
let current = 0;
function slide(step) {
  current = (current + step + 3) % 3;
  const [img, id] = slides[current],
    scene = $("scene");
  $("roof").src = scene.src = img + ".webp";
  scene.alt = cars[id].name;
  $("awal").dataset.model = img;
  $("model").textContent = cars[id].name.split(" ").pop().toUpperCase();
  $("specs").textContent =
    cars[id].seats + " kursi   /   Matic   /   " + cars[id].fuel;
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    $("model").animate(
      [
        { opacity: 0, translate: step * 45 + "px 0" },
        { opacity: 1, translate: "0 0" },
      ],
      { duration: 420 },
    );
  }
  featuredRate();
  $("featured").innerHTML = cars[id].name + "<i>" + icon("open") + "</i>";
  $("num").textContent = "0" + (current + 1);
}
function featuredRate() {
  $("rateLabel").textContent = svc.value;
  $("rate").textContent = money(
    cars[slides[current][1]].price + driver() * 200,
  );
}
let finger;
$("awal").addEventListener("touchstart", (e) => (finger = e.touches[0]), {
  passive: true,
});
$("awal").addEventListener(
  "touchend",
  (e) => {
    const t = e.changedTouches[0];
    if (
      finger &&
      Math.abs(t.clientX - finger.clientX) > 55 &&
      Math.abs(t.clientY - finger.clientY) < 45
    )
      slide(t.clientX < finger.clientX ? 1 : -1);
  },
  { passive: true },
);
let active = 0;
function focusCar(id) {
  active = id;
  render();
  const el = $("list").querySelector(".selected");
  el?.focus({ preventScroll: true });
  el?.scrollIntoView({ block: "nearest", inline: "nearest" });
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
    $("display")
      .querySelector(".photo")
      ?.animate(
        [
          { opacity: 0, translate: "30px 0" },
          { opacity: 1, translate: "0 0" },
        ],
        { duration: 370, easing: "ease-out" },
      );
}
const places = [
  "Balikpapan",
  "Bandara SAMS",
  "Pelabuhan Semayang",
  "Samarinda",
  "Sepaku (IKN)",
];
const fees = [0, 75, 50, 450, 350];
const opt = (a, v) =>
  a
    .map(
      (x, i) =>
        `<option value="${i}" ${i == v ? "selected" : ""}>${x}</option>`,
    )
    .join("");
$("place").innerHTML = opt(places, 0);
const money = (x) =>
  (x < 0 ? "−Rp" : "Rp") +
  Math.round(Math.abs(x) * 1000).toLocaleString("id-ID");
const day = 86400000,
  now = () => new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 16);
const later = (x, n) =>
  new Date(Date.parse(x + "Z") + n * day).toISOString().slice(0, 16);
const fmt = (x) =>
  new Date(x + "Z").toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  }) +
  ", " +
  x.slice(11);
const a = $("start"),
  b = $("end"),
  svc = $("service"),
  loc = $("place");
a.min = now();
a.value = later(now(), 1).slice(0, 11) + "09:00";
b.value = later(a.value, 2);
const read = (k) => JSON.parse(localStorage.getItem("ks-" + k) || "[]");
const save = (k, v) => localStorage.setItem("ks-" + k, JSON.stringify(v));
let orders = read("orders"),
  fav = read("fav"),
  comp = [],
  cat = "Semua",
  sort = 0,
  seats = 0,
  q = "",
  max = 0,
  code = "",
  editing = "",
  searched = false;
const driver = () => svc.selectedIndex;
const days = () =>
  Math.ceil((Date.parse(b.value + "Z") - Date.parse(a.value + "Z")) / day);
const busy = (id) =>
  orders.some(
    (o) =>
      o.id === id &&
      !o.cancel &&
      o.ref !== editing &&
      o.a < b.value &&
      o.b > a.value,
  );
const valid = () => a.value > now() && b.value > a.value && days() <= 365;
function update() {
  a.min = now();
  b.min = a.value;
  $("fromText").textContent = a.value ? fmt(a.value) : "Pilih tanggal";
  $("toText").textContent = b.value ? fmt(b.value) : "Pilih tanggal";
  render();
}
a.onchange = () => {
  if (a.value && b.value <= a.value) b.value = later(a.value, 1);
  update();
};
b.onchange = loc.onchange = svc.onchange = update;
for (const input of [a, b])
  input.onclick = () => {
    try {
      input.showPicker();
    } catch {}
  };
$("search").onsubmit = (e) => {
  e.preventDefault();
  if (!valid()) return dates();
  searched = true;
  update();
  $("armada").scrollIntoView();
};
function dates() {
  show(
    "Cek jadwal",
    '<p>Pilih waktu mulai setelah sekarang dan waktu selesai setelah mulai. Maksimal 365 hari. Semua jam menggunakan WITA.</p><button class="btn" onclick="changeDate()">Ubah jadwal</button>',
  );
}
function changeDate() {
  panel.close();
  $("search").scrollIntoView({ block: "center" });
  a.focus({ preventScroll: true });
}
const photo = (id) =>
  `<div role="img" aria-label="${cars[id].name}" class="photo" style="--pos:${(id % 2) * 100}% ${Math.floor(id / 2) * 50}%"></div>`;
const toggle = (ar, id) =>
  ar.includes(id) ? ar.filter((i) => i !== id) : ar.concat(id);
function like(id) {
  fav = toggle(fav, id);
  save("fav", fav);
  render();
}
function pick(id) {
  if (comp.length === 3 && !comp.includes(id)) return compareView();
  comp = toggle(comp, id);
  render();
}
function render() {
  featuredRate();
  $("compare").hidden = !comp.length;
  $("compare").textContent = "Bandingkan (" + comp.length + "/3)";
  $("tabs").innerHTML = [
    "Semua",
    "City car",
    "MPV",
    "SUV",
    "Premium",
    "Favorit",
  ]
    .map(
      (x) =>
        `<button class="${cat === x ? "active" : ""}" aria-pressed="${cat === x}" onclick="cat='${x}';render()">${x}</button>`,
    )
    .join("");
  const result = cars.filter(
    (c) =>
      (cat === "Semua" ||
        c.type === cat ||
        (cat === "Favorit" && fav.includes(c.id))) &&
      c.name.toLowerCase().includes(q) &&
      c.seats - driver() >= seats &&
      (!max || c.price + driver() * 200 <= max) &&
      (!searched || !busy(c.id)),
  );
  if (sort)
    result.sort((x, y) => (sort === 1 ? x.price - y.price : y.price - x.price));
  $("status").textContent = valid()
    ? result.length +
      " mobil · " +
      days() +
      " hari · " +
      svc.value +
      " · WITA" +
      (editing ? " · Ubah pesanan " + editing : "")
    : "Periksa kembali tanggal dan jam sewa (WITA).";
  if (editing)
    $("status").innerHTML +=
      " <button onclick=\"editing='';render()\">Batal ubah</button>";
  const selected = result.find((c) => c.id === active) || result[0];
  $("list").innerHTML =
    result
      .map(
        (c, index) =>
          `<button class="car ${c === selected ? "selected" : ""}" aria-pressed="${c === selected}" onclick="focusCar(${c.id})"><small>0${index + 1}</small><span class="title">${c.name}</span>${icon("right")}</button>`,
      )
      .join("") ||
    '<div><p>Belum ada mobil yang cocok. Coba kategori atau tanggal lain.</p><br><button class="outline" onclick="resetFilters()">Tampilkan semua mobil</button></div>';
  const display = $("display");
  display.innerHTML = "";
  if (!selected) return;
  const c = selected,
    id = c.id;
  display.innerHTML = `<button class="preview" aria-label="Detail ${c.name}" onclick="detail(${id})">${photo(id)}</button>
  <div class="heading"><h3>${c.name}</h3><strong>${money(c.price + driver() * 200)} / hari</strong></div>
  <p>${c.seats} kursi · ${c.bags} koper · Matic · ${c.fuel}</p>
  <small>${c.desc}</small>
  <div class="actions"><button title="Favorit" aria-label="Favorit ${c.name}" aria-pressed="${fav.includes(id)}" class="${fav.includes(id) ? "fav" : ""}" onclick="like(${id})">${icon("heart")}</button>
  <button title="Bandingkan" aria-label="Bandingkan ${c.name}" aria-pressed="${comp.includes(id)}" class="${comp.includes(id) ? "picked" : ""}" onclick="pick(${id})">${icon("swap")}</button>
  <button class="btn" onclick="detail(${id})">${busy(id) ? "Jadwal terisi" : "Detail sewa"} ${icon("open")}</button></div>`;
}
const panel = $("panel");
function show(title, body) {
  $("content").innerHTML = "<h2>" + title + "</h2>" + body;
  panel.setAttribute("aria-label", title);
  if (!panel.open) panel.showModal();
  panel.scrollTop = 0;
  $("close").focus();
}
const row = (label, value) =>
  `<div class="row"><span>${label}</span><b>${value}</b></div>`;
function filters() {
  show(
    "Filter & urutkan",
    `<form id="filterForm"><label>Nama mobil<input id="query" placeholder="Misalnya Avanza"></label><label>Jumlah penumpang di luar sopir sewaan<input type="number" min="0" max="7" id="seats" value="${seats || ""}"></label><label>Batas tarif per hari (Rp)<input type="number" min="0" id="max" value="${max * 1000 || ""}"></label><label>Urutkan<select id="sort">${opt(["Rekomendasi", "Termurah", "Termahal"], sort)}</select></label><button type="button" class="outline" onclick="resetFilters()">Atur ulang</button><button class="btn">Terapkan filter</button></form>`,
  );
  $("query").value = q;
  $("filterForm").onsubmit = (e) => {
    e.preventDefault();
    q = $("query").value.trim().toLowerCase();
    max = $("max").value / 1000;
    seats = +$("seats").value;
    sort = +$("sort").value;
    panel.close();
    render();
  };
}
function resetFilters() {
  q = "";
  max = sort = seats = 0;
  cat = "Semua";
  searched = false;
  panel.close();
  render();
}
function compareView() {
  show(
    "Bandingkan mobil",
    "<p>Pilih ikon dua panah pada maksimal tiga mobil.</p>" +
      comp
        .map((id) => {
          let c = cars[id];
          return `<h3>${c.name}</h3>${row("Tarif per hari", money(c.price + driver() * 200))}${row("Kapasitas", c.seats + " kursi · " + c.bags + " koper")}${row("Mesin", c.fuel + " · Matic")}<br><div class="row"><button onclick="pick(${id});comp.length?compareView():panel.close()">Hapus</button><button class="outline" onclick="detail(${id})">Pilih mobil</button></div>`;
        })
        .join(""),
  );
}
update();
function detail(id) {
  const c = cars[id],
    old = orders.find((o) => o.ref === editing);
  if (!valid()) return dates();
  if (busy(id))
    return show(
      "Jadwal terisi",
      '<p>Mobil ini sudah dipesan untuk sebagian waktu yang dipilih. Coba jadwal lain.</p><button class="btn" onclick="changeDate()">Ubah jadwal</button>',
    );
  show(
    c.name,
    `${photo(id)}<p>${c.desc}</p>${row(c.type + " · Matic · " + c.fuel, c.seats + " kursi · " + c.bags + " koper")}
 <h3>${svc.value} · ${days()} hari</h3><p>Ambil di ${places[loc.value]}<br>${fmt(a.value)} sampai ${fmt(b.value)} WITA</p>
 <button class="outline" onclick="changeDate()">Ubah pencarian</button>
 <form id="rent"><label>Lokasi kembali<select id="back">${opt(places, old?.back ?? loc.value)}</select></label>
 <label><input type="checkbox" id="child" ${old?.child ? "checked" : ""}> Kursi anak · Rp35.000/hari</label>
 <label><input type="checkbox" id="out" ${old?.out ? "checked" : ""}> Luar kota · Rp100.000/hari</label>
 <label>Kode promo<input id="code" placeholder="Coba JALAN10" maxlength="15" value="${code}"></label><div id="bill" aria-live="polite"></div>
 <p>BBM, parkir dan tol ditanggung penyewa. ${driver() ? "Sopir bertugas maksimal 12 jam per hari." : "Siapkan SIM A dan KTP saat pengambilan."} Durasi dibulatkan per 24 jam.</p>
 <button class="btn">Tinjau pesanan</button></form>`,
  );
  function quote() {
    const n = days(),
      base = n * c.price,
      back = +$("back").value,
      child = $("child").checked,
      out = $("out").checked;
    const voucher = $("code").value.trim().toUpperCase();
    const discount =
      n >= 30
        ? 0.25
        : n >= 7
          ? 0.15
          : voucher === "JALAN10" && n >= 2
            ? 0.1
            : 0;
    const items = [
      ["Mobil × " + n + " hari", base],
      ["Sopir", n * 200 * driver()],
      ["Pengantaran", fees[loc.value]],
      ["Pengambilan", fees[back]],
      ["Kursi anak", child ? n * 35 : 0],
      ["Luar kota", out ? n * 100 : 0],
      ["Diskon " + Math.round(discount * 100) + "%", -discount * base],
    ].filter((x) => x[1]);
    const total = items.reduce((t, x) => t + x[1], 0);
    $("bill").innerHTML =
      (voucher && voucher !== "JALAN10"
        ? "<p>Kode tidak dikenal.</p>"
        : n >= 7
          ? "<p>Diskon durasi otomatis menggantikan kode promo.</p>"
          : voucher && n < 2
            ? "<p>Promo berlaku mulai 2 hari.</p>"
            : "") + bill({ items, total });
    return {
      id,
      a: a.value,
      b: b.value,
      loc: +loc.value,
      driver: driver(),
      child,
      out,
      back,
      items,
      total,
      voucher: voucher === "JALAN10" ? voucher : "",
    };
  }
  $("rent").oninput = quote;
  quote();
  $("rent").onsubmit = (e) => {
    e.preventDefault();
    review(quote());
  };
}
function bill(o) {
  return (
    o.items.map(([k, v]) => row(k, money(v))).join("") +
    '<div class="total">' +
    row("Total sewa", money(o.total)) +
    "</div>"
  );
}
function summary(o) {
  return `<h3>${cars[o.id].name}</h3><p>${o.driver ? "Dengan sopir" : "Lepas kunci"} · WITA</p>${row("Ambil", places[o.loc] + " · " + o.a.replace("T", " "))}${row("Kembali", places[o.back] + " · " + o.b.replace("T", " "))}${bill(o)}`;
}
function review(o) {
  code = o.voucher;
  show(
    "Tinjau pesanan",
    summary(o) +
      `<p>Demo portofolio. Pesanan hanya tersimpan di browser ini. Tidak ada tagihan atau reservasi ke penyedia rental.</p>
 <button class="outline" id="revise">Ubah rincian</button><button class="btn" id="confirm">Konfirmasi simulasi</button>`,
  );
  $("revise").onclick = () => {
    detail(o.id);
    $("child").checked = o.child;
    $("out").checked = o.out;
    $("back").value = o.back;
    $("rent").dispatchEvent(new Event("input"));
  };
  $("confirm").onclick = () => {
    orders = read("orders");
    if (!valid() || busy(o.id)) return detail(o.id);
    o.ref = editing || "KS" + crypto.randomUUID().slice(0, 8).toUpperCase();
    orders = [o, ...orders.filter((x) => x.ref !== editing)];
    save("orders", orders);
    editing = "";
    code = "";
    render();
    receipt(0);
  };
}
function historyView() {
  show(
    "Pesanan saya",
    "<p>Riwayat simulasi di browser ini.</p>" +
      (orders
        .map(
          (o, i) =>
            `<hr><button class="title" onclick="receipt(${i})">${cars[o.id].name} ${icon("open")}</button>${row(o.ref, o.cancel ? "Dibatalkan" : money(o.total))}<p>${fmt(o.a)} sampai ${fmt(o.b)} WITA</p>`,
        )
        .join("") ||
        '<p>Belum ada pesanan.</p><button class="btn" onclick="changeDate()">Mulai cari mobil</button>'),
  );
}
function receipt(i) {
  const o = orders[i];
  show(
    o.cancel ? "Dibatalkan" : "Bukti simulasi",
    `<strong>ksyncode · ${o.ref}</strong>${summary(o)}<p>Bukti demo tanpa pembayaran. Tidak berlaku untuk pengambilan unit.</p>
 <button class="btn" onclick="window.print()">Cetak / Simpan PDF</button>
 ${o.cancel ? "" : `<br><br><div class="row"><button onclick="editOrder(${i})">Ubah pesanan</button><button onclick="cancelOrder(${i})">Batalkan pesanan</button></div>`}<br><button onclick="historyView()">Semua pesanan</button>`,
  );
}
function editOrder(i) {
  const o = orders[i];
  editing = o.ref;
  loc.value = o.loc;
  svc.selectedIndex = o.driver;
  a.value = o.a;
  b.value = o.b;
  code = o.voucher;
  resetFilters();
  update();
  changeDate();
}
function cancelOrder(i) {
  show(
    "Batalkan pesanan?",
    summary(orders[i]) +
      `<button class="btn" id="yes">Ya, batalkan</button><br><br><button onclick="receipt(${i})">Kembali</button>`,
  );
  $("yes").onclick = () => {
    orders[i].cancel = true;
    editing = "";
    save("orders", orders);
    render();
    receipt(i);
  };
}
window.addEventListener("storage", () => {
  orders = read("orders");
  fav = read("fav");
  editing = "";
  panel.close();
  render();
});
function services() {
  show(
    "Layanan",
    `<h3>Lepas kunci</h3><p>Setir sendiri dengan hitungan 24 jam sejak pengambilan.</p><button class="outline" onclick="svc.selectedIndex=0;update();changeDate()">Pilih lepas kunci</button>
 <h3>Dengan sopir</h3><p>Tambah Rp200.000 per hari untuk maksimal 12 jam berkendara per hari.</p><button class="outline" onclick="svc.selectedIndex=1;update();changeDate()">Pilih dengan sopir</button>
 <h3>Antar dan ambil</h3><p>Biaya per titik serah terima. Lokasi kembali bisa berbeda.</p>${places.map((p, i) => row(p, money(fees[i]))).join("")}
 <h3>Sewa jangka panjang</h3><p>Diskon otomatis berlaku untuk harga dasar mobil.</p><div class="row"><button class="outline" onclick="duration(7)">7 hari · 15%</button><button class="outline" onclick="duration(30)">30 hari · 25%</button></div>`,
  );
}
function duration(n) {
  if (!a.value) a.value = later(now(), 1);
  b.value = later(a.value, n);
  update();
  changeDate();
}
function promo() {
  show(
    "Promo sewa",
    `<h3>JALAN10</h3><p>Potongan 10% untuk tarif dasar sewa 2 sampai 6 hari. Kode akan terisi saat kamu memilih mobil.</p><button class="btn" onclick="code='JALAN10';duration(2)">Pakai untuk 2 hari</button><h3>Lebih dari seminggu?</h3><p>Diskon otomatis 15% mulai 7 hari dan 25% mulai 30 hari. Hanya diskon tertinggi yang berlaku.</p><button class="outline" onclick="services()">Pilih durasi</button>`,
  );
}
function privacy() {
  show(
    "Privasi",
    '<p>Demo ini menyimpan pilihan favorit dan riwayat pesanan di browser kamu. Data tidak dikirim ke operator rental. Menghapus data akan mengosongkan keduanya.</p><button class="outline" id="clear">Hapus data demo</button>',
  );
  $("clear").onclick = () => {
    if (confirm("Hapus seluruh pesanan dan favorit di browser ini?")) {
      orders = [];
      fav = [];
      editing = "";
      save("orders", []);
      save("fav", []);
      render();
      panel.close();
    }
  };
}
$("faq").innerHTML = [
  [
    "Apa yang perlu dibawa saat ambil mobil?",
    "Untuk lepas kunci, siapkan KTP dan SIM A yang masih berlaku. Dengan sopir, cukup tunjukkan identitas pemesan. Demo ini tidak meminta unggahan dokumen.",
  ],
  [
    "Bisa ambil di bandara dan kembali di kota?",
    "Bisa. Pilih Bandara SAMS saat mencari mobil, lalu pilih Balikpapan sebagai lokasi kembali di rincian mobil. Biaya antar ke bandara Rp75.000.",
  ],
  [
    "Kalau sewa 27 jam, bayar berapa hari?",
    "Dua hari. Satu hari sewa dihitung per 24 jam. Paket sopir mencakup maksimal 12 jam kerja per hari.",
  ],
  [
    "Apakah harga sudah termasuk bensin?",
    "BBM, tol, dan parkir dibayar terpisah. Untuk lepas kunci, kembalikan mobil dengan isi tangki seperti saat diterima.",
  ],
  [
    "Bagaimana cara ubah atau batalkan jadwal?",
    "Buka Pesanan saya, pilih mobil, lalu ubah atau batalkan pesanan. Saat mengubah, jadwal lama tetap tersimpan sampai jadwal baru dikonfirmasi.",
  ],
]
  .map(([k, v]) => `<details><summary>${k}</summary><p>${v}</p></details>`)
  .join("");
