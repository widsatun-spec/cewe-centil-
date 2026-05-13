function doGet() {
  const SPREADSHEET_ID = 'GANTI_DENGAN_ID_SPREADSHEET_KAMU'; 
  // Contoh ID: 1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms
  
  // Jika ID kosong/salah, kita gunakan data dummy dari sheet
  try {
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('DataSiswa');
    const data = sheet.getDataRange().getValues();
    
    // Asumsi format tabel di Spreadsheet (Mulai baris 2, baris 1 header)
    // Kolom A: No, Kolom B: Nama, Kolom C: NISN, Kolom D: Jabatan
    
    let siswaList = [];
    let struktur = {
      waliKelas: "Bu HERLIANA",
      ketuaKelas: "HAYATUN NAFIZAH",
      wakilKetua: "WIDYA SARI",
      sekretaris: "SARAH"
    };

    for (let i = 1; i < data.length; i++) {
      let jabatan = data[i][3];
      let nama = data[i][1];
      
      siswaList.push({
        no: data[i][0],
        nama: nama,
        nisn: data[i][2],
        jabatan: jabatan
      });
      
      if (jabatan.toLowerCase() === 'wali kelas') struktur.waliKelas = nama;
      if (jabatan.toLowerCase() === 'ketua kelas') struktur.ketuaKelas = nama;
      if (jabatan.toLowerCase() === 'wakil ketua') struktur.wakilKetua = nama;
      if (jabatan.toLowerCase() === 'sekretaris') struktur.sekretaris = nama;
    }
    
    return ContentService.createTextOutput(JSON.stringify({
      status: 'success',
      data: {
        struktur: struktur,
        siswa: siswaList
      }
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch(e) {
    // Fallback error
    return ContentService.createTextOutput(JSON.stringify({
      status: 'error',
      message: 'Pastikan SPREADSHEET_ID benar dan nama Sheet adalah "DataSiswa". Error: ' + e.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}
