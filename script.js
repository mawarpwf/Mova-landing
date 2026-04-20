// popup sederhana
setTimeout(() => {
    alert("🔥 Banyak orang sudah mulai cuan dari MOVA! Kamu kapan?");
}, 5000);

/* =========================
   NOTIFIKASI FAKE
========================= */

const nama = ["Rina", "Andi", "Siti", "Budi", "Dewi", "Agus", "Lina"];
const kota = ["Jakarta", "Bandung", "Surabaya", "Medan", "Bekasi"];

function showNotif() {
    const notif = document.getElementById("notif");
    let randomNama = nama[Math.floor(Math.random()*nama.length)];
    let randomKota = kota[Math.floor(Math.random()*kota.length)];

    notif.innerHTML = `🔥 ${randomNama} dari ${randomKota} baru saja join MOVA!`;
    notif.style.display = "block";

    setTimeout(() => {
        notif.style.display = "none";
    }, 3000);
}

setInterval(showNotif, 5000);


/* =========================
   COUNTDOWN TIMER
========================= */

let waktu = 3600; // 1 jam

function updateTimer() {
    let jam = Math.floor(waktu / 3600);
    let menit = Math.floor((waktu % 3600) / 60);
    let detik = waktu % 60;

    document.getElementById("timer").innerHTML =
        `${jam.toString().padStart(2,'0')}:${menit.toString().padStart(2,'0')}:${detik.toString().padStart(2,'0')}`;

    waktu--;

    if (waktu < 0) {
        waktu = 3600; // reset lagi biar looping
    }
}

setInterval(updateTimer, 1000);