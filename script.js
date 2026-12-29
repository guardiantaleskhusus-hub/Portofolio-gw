const teks = ["Pemula Coding", "Pecinta Anime", "Pemain Catur"];
let t = 0, huruf = 0, hapus = false;

function ketik() {
  huruf += hapus ? -1 : 1;
  document.getElementById("ketik").textContent = teks[t].slice(0, huruf);
  let jeda = hapus ? 50 : 120;
  if (!hapus && huruf === teks[t].length) { hapus = true; jeda = 1200; }
  else if (hapus && huruf === 0) { hapus = false; t = (t + 1) % teks.length; }
  setTimeout(ketik, jeda);
}
ketik();

function bukaMenu() { document.getElementById("menu").classList.toggle("tampil"); }
function gantiTema() { document.body.classList.toggle("gelap"); }
function pindah(id) {
  document.querySelectorAll(".halaman").forEach(el => el.classList.remove("aktif"));
  document.getElementById(id).classList.add("aktif");
  document.getElementById("menu").classList.remove("tampil");
  window.scrollTo(0, 0);
}
