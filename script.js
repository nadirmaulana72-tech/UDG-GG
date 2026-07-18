// ==========================================
// FUNGSI HITUNG MUNDUR (COUNTDOWN)
// ==========================================
const targetDate = new Date("December 25, 2026 09:00:00").getTime();

const countdownFunction = setInterval(function() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerHTML = days < 10 ? "0" + days : days;
    document.getElementById("hours").innerHTML = hours < 10 ? "0" + hours : hours;
    document.getElementById("minutes").innerHTML = minutes < 10 ? "0" + minutes : minutes;
    document.getElementById("seconds").innerHTML = seconds < 10 ? "0" + seconds : seconds;

    if (distance < 0) {
        clearInterval(countdownFunction);
        document.getElementById("days").innerHTML = "00";
        document.getElementById("hours").innerHTML = "00";
        document.getElementById("minutes").innerHTML = "00";
        document.getElementById("seconds").innerHTML = "00";
    }
}, 1000);

// ==========================================
// LOGIKA MENYIMPAN CREATE DATABASE (LOCALSTORAGE) AKU PAKAI INI UNTUK CONTOH
// ==========================================
const rsvpForm = document.querySelector('.rsvp-form');

if (rsvpForm) {
    rsvpForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Mencegah halaman refresh saat submit

        // Mengambil input dari form HTMLnya
        const namaInput = rsvpForm.querySelector('input[type="text"]').value;
        const statusInput = rsvpForm.querySelector('select').value;
        const ucapanInput = rsvpForm.querySelector('textarea').value;

        // Membuat objek data tamu baru
        const tamuBaru = {
            nama: namaInput,
            status: statusInput === 'hadir' ? 'Hadir' : 'Tidak Hadir',
            ucapan: ucapanInput,
            waktu: new Date().toLocaleString('id-ID')
        };

        // Ambil data lama dari localStorage (kalau ada), lalu tambah data baru
        let daftarTamu = JSON.parse(localStorage.getItem('rsvp_invitation')) || [];
        daftarTamu.push(tamuBaru);

        // Simpan kembali ke localStorage
        localStorage.setItem('rsvp_invitation', JSON.stringify(daftarTamu));

        // area reset
        rsvpForm.reset();
        alert('Terima kasih! Ucapan Anda telah terkirim.');
    });
}

// ==========================================
// JAVASCRIPT UNTUK HALAMAN ADMIN
// ==========================================
const tabelRsvp = document.getElementById('tabel-rsvp');
const btnResetAdmin = document.getElementById('btn-reset-admin');

// Fungsi untuk mengambil data dan menampilkannya di tabel
function muatDataAdmin() {
    if (!tabelRsvp) return; // Mencegah error jika dibuka di halaman web.html
    
    const daftarTamu = JSON.parse(localStorage.getItem('rsvp_invitation')) || [];
    tabelRsvp.innerHTML = ''; // Kosongkan tabel dulu

    if (daftarTamu.length === 0) {
        tabelRsvp.innerHTML = `<tr><td colspan="5" style="text-align:center; color:#999;">Belum ada data RSVP dari tamu.</td></tr>`;
        return;
    }

    daftarTamu.forEach((tamu, index) => {
        const badgeClass = tamu.status === 'Hadir' ? 'badge-hadir' : 'badge-tidak';
        const baris = document.createElement('tr');
        baris.innerHTML = `
            <td>${index + 1}</td>
            <td><strong>${tamu.nama}</strong></td>
            <td><span class="badge ${badgeClass}">${tamu.status}</span></td>
            <td>${tamu.ucapan}</td>
            <td style="color:#777; font-size:0.9rem;">${tamu.waktu}</td>
        `;
        tabelRsvp.appendChild(baris);
    });
}

// Fungsi tombol untuk membersihkan semua data rsvp
if (btnResetAdmin) {
    btnResetAdmin.addEventListener('click', function() {
        if (confirm('Apakah Anda yakin ingin menghapus semua data RSVP tamu?')) {
            localStorage.removeItem('rsvp_invitation');
            muatDataAdmin();
            alert('Semua data berhasil dihapus.');
        }
    });
}

// Jalankan fungsi saat halaman admin dibuka
window.addEventListener('DOMContentLoaded', muatDataAdmin);

