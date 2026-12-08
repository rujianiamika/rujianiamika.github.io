---
layout: post
title: "Anti Pusing! Download Template Excel Nilai KKTP Kurikulum Merdeka (Otomatis Jadi Deskripsi Rapor)"
date: 2026-12-08 13:00:00 +0700
categories: [Kurikulum Merdeka, Administrasi Guru, Operator Sekolah]
tags: [excel kktp, kurikulum merdeka, rapor otomatis, template excel, administrasi sekolah]
description: "Template Excel pengolahan nilai KKTP Kurikulum Merdeka untuk Semester 1, Semester 2, hingga Rekap Kenaikan Kelas. Rumus sudah otomatis sampai ke deskripsi rapor!"
---

Bapak/Ibu Guru dan rekan-rekan Operator Sekolah pasti paham betul gimana rasanya saat musim pengisian rapor tiba. Belum lagi kalau harus memilah satu per satu mana siswa yang belum tuntas di Tujuan Pembelajaran (TP) tertentu, menghitung bobot nilai sumatif, sampai merangkai kalimat deskripsi rapor yang panjangnya minta ampun.

Biar pekerjaan tidak habis di depan layar laptop sampai larut malam, kali ini kita bagikan **Template Excel Pengolahan Nilai Berbasis KKTP Kurikulum Merdeka** yang sudah diracik khusus supaya tinggal *input* angka, dan sisanya biarkan rumus yang bekerja.

## Apa Saja Isi di Dalam File Excel Ini?

File ini tidak cuma sekadar tabel kosong, tapi sudah disusun saling terhubung (*link*) antar-sheet dari awal semester sampai kenaikan kelas. Di dalamnya ada **4 sheet utama**:

1. **Sheet `Referensi_TP` (Pusat Pengaturan)**
   Ini adalah "otak" dari file Excel-nya. Bapak/Ibu cukup mengisi **Batas KKTP** (misalnya 66), mengatur **persentase bobot nilai** (misal: Sumatif Lingkup Materi 60%, STS 20%, dan SAS 20%), lalu mengetikkan daftar **Deskripsi Kompetensi TP** untuk Semester 1 dan Semester 2. Cukup atur di sini sekali, semua sheet lain akan langsung menyesuaikan.
2. **Sheet `Semester_1` (Rekap Nilai Ganjil)**
   Di sini guru tinggal memasukkan nilai Sumatif Lingkup Materi (SLM 1 sampai SLM 4), nilai STS (PTS), dan nilai SAS (PAS). Secara otomatis, kolom di sebelahnya akan langsung memunculkan:
   * Rata-rata SLM.
   * **Status KKTP (Cek Remedial):** Langsung ketahuan siapa yang *"Tuntas Semua TP"* dan siapa yang *"Perlu Remedial (sekian TP)"* berdasarkan batas KKTP di sheet pertama.
   * **Dua Pilihan Nilai Akhir:** Tersedia perhitungan **Nilai Akhir Pembobotan** dan **Nilai Akhir Rata-rata Murni** (tinggal pilih mana yang dipakai kebijakan sekolah).
   * **Deskripsi Rapor Otomatis:** Rumus langsung mengambil nilai tertinggi dan terendah siswa dari masing-masing TP, lalu menggabungkannya dengan kalimat deskripsi dari sheet `Referensi_TP`. Bapak/Ibu tinggal *copy-paste* ke aplikasi e-Rapor!
3. **Sheet `Semester_2` (Rekap Nilai Genap)**
   Format dan cara kerjanya sama persis dengan Semester 1, tapi sudah otomatis menarik daftar TP khusus Semester 2.
4. **Sheet `Rekap_Kenaikan_Kelas` (Pantauan Akhir Tahun)**
   Sheet ini sangat membantu wali kelas dan operator saat rapat pleno kenaikan kelas. Datanya ditarik otomatis dari Semester 1 dan Semester 2, lengkap dengan:
   * Perbandingan nilai rapor Semester 1 ke Semester 2 (**Tren Perkembangan**: Meningkat, Stabil, atau Menurun).
   * Kolom input **Persentase Kehadiran (%)**.
   * **Keputusan & Catatan Kenaikan Kelas Otomatis:** Kalau kehadiran di bawah 85%, otomatis muncul peringatan *"Perlu Rapat Dewan Guru"*. Kalau kehadiran aman tapi masih ada TP yang belum tuntas di Semester 2, muncul rekomendasi *"NAIK KELAS (Dengan Catatan Pendampingan TP Sem 2)"*—pas sekali dengan prinsip Kurikulum Merdeka.

---

## Cara Pakai Biar Rumusnya Tidak Error

Supaya template ini berjalan mulus tanpa muncul tulisan `#VALUE!` atau `#N/A`, ikuti langkah simpel ini:

* **Mulai dari `Referensi_TP`:** Ubah angka KKTP, bobot, dan deskripsi TP sesuai mata pelajaran Bapak/Ibu. *(Tips: Awali kalimat deskripsi TP dengan **huruf kecil**, karena rumus akan otomatis menyambungkannya di tengah kalimat rapor).*
* **Jangan Hapus Kolom Rumus:** Fokus isi kolom yang berwarna putih/polos saja (Nama, NIS, dan nilai-nilai ujian). Kolom yang sudah ada isinya seperti Status KKTP, Nilai Akhir, dan Deskripsi jangan ditimpa ketikan manual.
* **Cek Total Bobot:** Jika sekolah memakai sistem pembobotan, pastikan jumlah bobot SLM + STS + SAS di sheet `Referensi_TP` pas **100%**. Jika sekolah tidak mengadakan STS/PTS, cukup isi angka `0%` pada bagian bobot STS.

---

## Download Contoh File Excel KKTP Kurikulum Merdeka

Silakan unduh file contohnya melalui tautan Google Drive di bawah ini. Setelah dibuka, pilih menu **File > Download > Microsoft Excel (.xlsx)** agar rumus tetap terjaga rapi saat diedit di komputer masing-masing.

* 👉 **[Download Template Excel Nilai KKTP Kurikulum Merdeka (Google Drive)](https://docs.google.com/spreadsheets/d/1qjsz31m11z5FZoQFZgwLvJuzCSuVIXzN/edit?usp=sharing&ouid=114749342650366024498&rtpof=true&sd=true)**

* *(Catatan: Jika link di atas meminta izin akses, silakan gunakan link alternatif tampilan pratinjau di sini: [Buka di Google Sheets](https://docs.google.com/spreadsheets/d/1qjsz31m11z5FZoQFZgwLvJuzCSuVIXzN/edit?usp=sharing&ouid=114749342650366024498&rtpof=true&sd=true))*

Semoga template sederhana ini bisa meringankan pekerjaan Bapak/Ibu Guru dan Operator di sekolah. Silakan dibagikan ke grup MGMP atau grup operator jika dirasa bermanfaat!