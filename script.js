// URL Web App dari Google Apps Script (Kamu harus menggantinya setelah deploy!)
const APPSCRIPT_URL = ''; 

// Data Default (Offline / Belum ada Spreadsheet)
const DEFAULT_DATA = {
    struktur: {
        waliKelas: "Bu HERLIANA",
        ketuaKelas: "HAYATUN NAFIZAH",
        wakilKetua: "WIDYA SARI",
        sekretaris: "SARAH"
    },
    siswa: [
        { no: 1, nama: "AHMAT. R", nisn: "1001", jabatan: "Siswa" },
        { no: 2, nama: "AURA. NK", nisn: "1002", jabatan: "Siswa" },
        { no: 3, nama: "CAHYA. DP", nisn: "1003", jabatan: "Siswa" },
        { no: 4, nama: "DINDA. TS", nisn: "1004", jabatan: "Siswa" },
        { no: 5, nama: "GALANG. SM", nisn: "1005", jabatan: "Siswa" },
        { no: 6, nama: "GHINA. H", nisn: "1006", jabatan: "Siswa" },
        { no: 7, nama: "HAYATUN. N", nisn: "1007", jabatan: "Ketua Kelas" },
        { no: 8, nama: "HILALIAH", nisn: "1008", jabatan: "Siswa" },
        { no: 9, nama: "IHSAN. N", nisn: "1009", jabatan: "Siswa" },
        { no: 10, nama: "KHAIRIAH", nisn: "1010", jabatan: "Siswa" },
        { no: 11, nama: "MAHDIYAH", nisn: "1011", jabatan: "Siswa" },
        { no: 12, nama: "MARIATUL. Q", nisn: "1012", jabatan: "Siswa" },
        { no: 13, nama: "M. ADLY FARIZI", nisn: "1013", jabatan: "Siswa" },
        { no: 14, nama: "M. ERFANSYAH", nisn: "1014", jabatan: "Siswa" },
        { no: 15, nama: "M. HAFUZA RP", nisn: "1015", jabatan: "Siswa" },
        { no: 16, nama: "NAUFAL. G", nisn: "1016", jabatan: "Siswa" },
        { no: 17, nama: "M. RABIL", nisn: "1017", jabatan: "Siswa" },
        { no: 18, nama: "M. RIDHO", nisn: "1018", jabatan: "Siswa" },
        { no: 19, nama: "M. RIDHO", nisn: "1019", jabatan: "Siswa" },
        { no: 20, nama: "NAZRIEL. AS", nisn: "1020", jabatan: "Siswa" },
        { no: 21, nama: "NOR AMELIA", nisn: "1021", jabatan: "Siswa" },
        { no: 22, nama: "NORRISDA. A", nisn: "1022", jabatan: "Siswa" },
        { no: 23, nama: "NUR ASDA. W", nisn: "1023", jabatan: "Siswa" },
        { no: 24, nama: "NUR SYIPA. A", nisn: "1024", jabatan: "Siswa" },
        { no: 25, nama: "RAHIL. A", nisn: "1025", jabatan: "Siswa" },
        { no: 26, nama: "RAISA", nisn: "1026", jabatan: "Siswa" },
        { no: 27, nama: "RIYADHUL. I", nisn: "1027", jabatan: "Siswa" },
        { no: 28, nama: "SAIDATUL. K", nisn: "1028", jabatan: "Siswa" },
        { no: 29, nama: "SARAH", nisn: "1029", jabatan: "Sekretaris" },
        { no: 30, nama: "SITI. J", nisn: "1030", jabatan: "Siswa" },
        { no: 31, nama: "SITI. K", nisn: "1031", jabatan: "Siswa" },
        { no: 32, nama: "VERA. S", nisn: "1032", jabatan: "Siswa" },
        { no: 33, nama: "VINA. D", nisn: "1033", jabatan: "Siswa" },
        { no: 34, nama: "WIDYA. S", nisn: "1034", jabatan: "Wakil Ketua" }
    ]
};

document.addEventListener('DOMContentLoaded', () => {
    // Tampilkan data default terlebih dahulu (biar web gak kosong)
    renderStruktur(DEFAULT_DATA.struktur);
    renderSiswa(DEFAULT_DATA.siswa);

    // Jika URL AppScript sudah diisi, coba ambil data dari sana
    if (APPSCRIPT_URL !== '') {
        fetchData();
    } else {
        console.log("Menggunakan data default. Silakan masukkan APPSCRIPT_URL jika sudah punya.");
    }
});

async function fetchData() {
    try {
        const response = await fetch(APPSCRIPT_URL);
        const data = await response.json();
        
        if (data.status === 'success') {
            renderStruktur(data.data.struktur);
            renderSiswa(data.data.siswa);
        }
    } catch (error) {
        console.error("Gagal mengambil data dari Google Sheets:", error);
    }
}

function renderStruktur(struktur) {
    document.getElementById('wali-kelas-name').textContent = struktur.waliKelas;
    document.getElementById('ketua-kelas-name').textContent = struktur.ketuaKelas;
    document.getElementById('wakil-ketua-name').textContent = struktur.wakilKetua;
    document.getElementById('sekretaris-name').textContent = struktur.sekretaris;
}

function renderSiswa(siswaList) {
    const tbody = document.getElementById('siswa-tbody');
    tbody.innerHTML = ''; // Kosongkan tabel

    if (siswaList.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4" class="text-center">Belum ada data siswa.</td></tr>`;
        return;
    }

    siswaList.forEach(siswa => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${siswa.no}</td>
            <td>${siswa.nama}</td>
            <td>${siswa.nisn}</td>
            <td>
                <span class="${siswa.jabatan !== 'Siswa' ? 'jabatan-badge' : ''}">${siswa.jabatan}</span>
            </td>
        `;
        tbody.appendChild(tr);
    });
}
