# Product

<!-- impeccable:product-schema 1 -->

> **Catatan provenance.** Fakta di bawah diambil dari bukti repositori yang dapat
> diverifikasi: `docs/SRS-Website-Eduwisata-Polinator.md`, `../MASTER_CONTEXT.md`,
> `src/db/schema.ts`, dan kode sumber. Baris bertanda **(INFERRED)** belum
> dikonfirmasi pemilik produk dan perlu divalidasi. Wawancara `init` tidak
> dijalankan karena pengguna meminta untuk langsung melanjutkan; substitusi ini
> disampaikan terbuka, bukan disembunyikan.

## Platform

web

## Users

| Pengguna | Situasi | Pekerjaan | Keahlian |
|---|---|---|---|
| **Pengunjung website** | Di rumah / di jalan, merencanakan atau menindaklanjuti kunjungan | Mencari informasi spesies kupu-kupu, artikel edukasi, jam buka, dan cara berkunjung | Awam |
| **Pengunjung kiosk** | Berdiri di depan layar sentuh di lokasi situs, sering berkelompok, waktu singkat | Menjelajah cerita situs dan spesies lewat sentuhan, tanpa instruksi | Awam |
| **Admin / Editor** | Di kantor pengelola, di depan laptop | Mengelola spesies, artikel, halaman statis, dan media | Menengah |
| **Super Admin** | Sama seperti di atas | Mengelola pengguna, pengaturan sistem, akses penuh | Mahir |

Sumber: SRS §2.3. Empat audiens ini nyata dan terpisah; tiga surface produk
memetakan langsung ke mereka.

## Product Purpose

Sistem Informasi Eduwisata Polinator untuk **Situs Purbakala Pugung Raharjo**,
Kabupaten Lampung Timur, Provinsi Lampung. Produk menjelaskan keanekaragaman
kupu-kupu di situs megalitik tersebut dan perannya dalam ketahanan pangan
ekosistem sekitarnya.

Tiga surface, satu aplikasi Next.js:

1. **Website publik** -beranda, katalog spesies, artikel edukasi, halaman
   informasi statis, kontak.
2. **Admin CMS** (`/admin`) -CRUD spesies, artikel, halaman statis, media,
   pengguna, pengaturan.
3. **Kiosk** (`/kiosk`) -pengalaman layar sentuh 10 screen dengan idle
   screensaver dan alur cerita terpandu, dipasang di lokasi situs.

Sukses berarti: pengunjung situs memahami hubungan antara warisan megalitik,
polinator, dan pangan -dan pengelola bisa memperbarui isi tanpa menyentuh kode.

## Positioning

Satu-satunya sistem informasi yang menggabungkan **warisan cagar budaya
megalitik** dengan **data ekologi polinator terukur** untuk satu situs spesifik.
Bukan katalog kupu-kupu generik dan bukan situs wisata generik: data spesies,
indeks keanekaragaman, tanaman inang, dan lokasi temuan semuanya terikat pada
kawasan Pugung Raharjo dan dikumpulkan dari survei di situ.

## Operating Context

- **Konteks kiosk.** Perangkat Android layar sentuh, dipasang permanen di
  lokasi. SRS §5.2 menetapkan layar sentuh **32–55 inci, resolusi minimal
  1920×1080**. `KioskOrientationGuard` memaksa **landscape** dan menampilkan
  layar "putar perangkat" pada portrait. Reset otomatis ke idle setelah
  **3 menit** tanpa interaksi (`IDLE_TIMEOUT_MS`).
- **Jaringan kiosk.** Jaringan lokal di lokasi situs (SRS §2.4), bukan koneksi
  publik yang andal. Data spesies kiosk saat ini **hard-coded** dari
  `src/app/kiosk/content/staticSpecies.ts`, bukan dari API -keputusan produk
  yang disengaja dan didokumentasikan di `src/app/kiosk/page.tsx`.
- **Bilingual kiosk.** Indonesia primer, Inggris sekunder, lewat
  `LanguageProvider` + `content/i18n.ts`. Website publik hanya Indonesia
  (`<html lang="id">`).
- **Alur kerja editor.** Editor menulis artikel di editor TipTap, mengunggah
  media ke `public/uploads/`, menandai spesies `featuredOnHome` + `homeOrder`
  untuk kurasi beranda, dan menyunting halaman statis sebagai HTML mentah.
- **Deployment.** Vercel + Supabase PostgreSQL (SRS §5.3). Dev server port 3033.

## Capabilities and Constraints

**Kemampuan yang sudah ada**

- 7 tabel PostgreSQL via Drizzle: `accounts`, `species`, `articles`,
  `staticPages`, `settings`, `activityLogs`, `media`.
- Publikasi bertahap: spesies `isPublished`; artikel `draft` / `review` /
  `active` / `archived`.
- Status IUCN per spesies (LC / NT / VU / EN / CR) + status di situs.
- Kiosk: 10 screen berurutan + hub Site Map, modal detail spesies, QR survei,
  transisi animasi framer-motion, morph shared-element dari tile Site Map.
- 3 peran terdefinisi: `super_admin`, `admin`, `editor`.

**Kendala & terminologi yang harus dijaga**

- **Jebakan penamaan:** API `posts` dan UI `/admin/posts` beroperasi pada tabel
  **`species`**, bukan tabel "posts". "Posts" = Spesies di seluruh admin.
  "Konten" (`/admin/konten`) = artikel. Jangan "merapikan" ini tanpa migrasi.
- Route berbahasa Indonesia (`katalog`, `edukasi`, `kunjungi`, `kontak`,
  `konten`) dengan identifier kode berbahasa Inggris. Ini konvensi yang berlaku.
- Slug spesies nullable dan dihasilkan di sisi klien; ada fallback `slugify()`.
- `next.config.ts` menyetel `images.unoptimized: true` dan
  `bodySizeLimit: 50mb`.

**Utang teknis terdokumentasi (bukan target redesign, tapi jangan diperburuk)**

Dari `../MASTER_CONTEXT.md` §13, semuanya masih berlaku: seluruh route `/api/*`
tidak terautentikasi; cookie sesi `auth_session` menyimpan id user mentah tanpa
tanda tangan; endpoint upload tanpa validasi MIME/ukuran; HTML tersimpan
di-render lewat `dangerouslySetInnerHTML`; `activityLogs` dibaca tapi tidak
pernah ditulis. **Di luar ruang lingkup pekerjaan frontend**, dicatat agar tidak
dianggap hilang.

## Brand Commitments

- **Nama:** Eduwisata Polinator -Situs Purbakala Pugung Raharjo.
- **Dukungan institusional:** Institut Teknologi Sumatera (ITERA) &
  Kemdiktisaintek RI. Muncul di footer dan di baris logo mitra pada TopBar kiosk.
- **Aset yang ada:** `public/kupu-logo-white.svg`, `public/kupu2-logo-black.svg`,
  logo mitra di `src/app/kiosk/content/assets.ts`, foto spesies dan scene di
  `public/kiosk/`.
- **Bahasa:** Indonesia primer. Nada informatif-edukatif, bukan promosi wisata.
- **(INFERRED)** Palet oranye hangat saat ini (`#F97316` + kanvas krem
  `#FFF7ED`) diperlakukan sebagai identitas visual berlaku. Komentar dalam kode
  menyebutnya "Claude-inspired Orange Palette" -perlu konfirmasi apakah ini
  keputusan brand yang mengikat atau hasil eksperimen.

## Evidence on Hand

**Nyata dan ada di repo**

- `docs/SRS-Website-Eduwisata-Polinator.md` -SRS lengkap, 530 baris,
  persyaratan fungsional bernomor (PF-xxx).
- `../MASTER_CONTEXT.md` -analisis arsitektur file-per-file, diverifikasi
  dengan membaca sumber.
- `docs/schema.dbml`, `docs/diagrams/`, `docs/evidence/`, `docs/LOGBOOK-PROYEK.xlsx`.
- Dokumen sumber: "Data Website Kupu-kupu Pugung Raharjo.docx",
  "Dokumentasi Fitur Website Eduwisata Polinator.pdf", proposal PDF.
- Foto spesies asli (sisi atas + bawah) di `public/kiosk/species/`, foto scene
  di `public/kiosk/scenes/`.
- Daftar spesies terkurasi di `src/app/kiosk/content/staticSpecies.ts` dengan
  nama ilmiah, famili, status IUCN.

**Angka yang di-hard-code dan BELUM diverifikasi sumbernya**

"47+ spesies terdokumentasi", "33 Ha luas kawasan", "Sejak 1967 cagar budaya
nasional", serta indeks keanekaragaman pada screen Ekosistem. Nilai-nilai ini
tertulis langsung di JSX (`src/app/(public)/tentang/page.tsx`,
`src/components/landing/stats-bar.tsx`, screen kiosk) dan tidak berasal dari
database. **Jangan diubah, dibulatkan, atau diperbanyak tanpa sumber.**

**Tidak ada**

Tidak ada testimoni, studi kasus, liputan pers, data harga, atau klaim
sertifikasi. Jangan mengarang.

## Product Principles

1. **Pengunjung awam adalah tolok ukur.** Dua dari empat audiens berkeahlian
   "Awam" dan salah satunya berdiri di depan layar sentuh tanpa panduan. Kalau
   sebuah layar butuh penjelasan, layar itu belum selesai.
2. **Data terikat pada satu situs.** Setiap angka, spesies, dan lokasi merujuk
   ke kawasan Pugung Raharjo. Konten generik tentang kupu-kupu merusak posisi
   produk.
3. **Editor harus bisa memperbarui tanpa developer.** Fitur yang hanya bisa
   diubah dengan menyunting JSX adalah regresi terhadap tujuan CMS.
4. **Kiosk tidak boleh butuh operator.** Idle reset, guard orientasi, dan target
   sentuh besar bukan hiasan -perangkat berjalan tanpa pengawasan sepanjang
   hari.
5. **Warisan budaya dan ekologi adalah satu cerita.** Memisahkan "situs
   megalitik" dari "kupu-kupu" menjadi dua bagian yang tidak bicara satu sama
   lain membuang seluruh alasan produk ini ada.

## Accessibility & Inclusion

- **Kiosk, layar sentuh:** target interaktif minimum **64×64 px** di `/kiosk` (SRS Req 1.4); `/screen` memakai **52 px** atas keputusan pemilik produk (≥ minimum WCAG 44 px) (SRS Req 1.4,
  diterapkan lewat `min-h-[clamp(48px,6vh,64px)]` di `NavControls`/`TopBar`).
- **Kontras:** `src/app/kiosk/kiosk-theme/tokens.ts` menyimpan tabel
  `TEXT_PAIRINGS` pasangan foreground/background yang disetujui memenuhi
  **WCAG AA (≥4.5:1)**, dengan aturan eksplisit: teks putih hanya di atas
  `orange-700` atau lebih gelap; `orange-500`/`orange-600` hanya untuk fill,
  ikon, border, dan display besar.
- **Bilingual:** ID primer / EN sekunder di kiosk.
- **Motion:** `prefers-reduced-motion` dihormati di `globals.css` dan lewat
  `useReducedMotion()` di `ScreenRouter`.
- **(INFERRED)** Tidak ada standar WCAG tingkat AA/AAA yang ditetapkan formal
  untuk website publik dan admin CMS. Kiosk punya aturan kontras eksplisit;
  dua surface lainnya tidak. Perlu keputusan.
