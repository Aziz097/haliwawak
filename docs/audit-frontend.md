# Audit Frontend -Eduwisata Polinator

> **Status:** laporan saja. Tidak ada satu baris kode pun yang diubah untuk
> menghasilkan dokumen ini.
> **Tanggal:** 27 September 2026
> **Cakupan:** seluruh halaman frontend -website publik, admin CMS, kiosk.
> **Metode:** `impeccable audit` v4.1.1 (5 dimensi + detektor mekanis
> `detect.mjs`), ditambah tiga pemeriksaan manual yang Anda minta.
> **Baseline:** `npm run lint` bersih, `npm run build` sukses. Semua temuan di
> bawah lolos lint dan build -tidak ada yang tertangkap tooling yang ada.

---

## 1. Skor Kesehatan Audit

| # | Dimensi | Skor | Temuan Kunci |
|---|---|---|---|
| 1 | Aksesibilitas | **1**/4 | 52 `<label>`, nol yang punya `htmlFor`. Nol `aria-label` di publik + admin. |
| 2 | Performa | **3**/4 | Kiosk rapi dan sengaja; 11 `<img>` mentah di publik/admin tanpa lazy-load. |
| 3 | Responsif | **1**/4 | Admin CMS tidak bisa dipakai di mobile (`ml-[260px]` tanpa breakpoint); navbar publik tanpa menu mobile. |
| 4 | Theming | **2**/4 | Sistem token lengkap **ada**, tapi dilewati: 56 hex mentah, nama token menipu, dua kosakata token paralel. |
| 5 | Integritas Implementasi | **2**/4 | `cn()` dan `cva` terpasang, dipakai nol kali. Pemetaan IUCN ditulis lima kali. |
| **Total** | | **9/20** | **Poor -perlu perbaikan besar** |

Detektor mekanis `detect.mjs` hanya menemukan **1** temuan di seluruh
`src/app` + `src/components` (`border-l-4` side-tab di
`(public)/edukasi/[slug]/page.tsx:46`). Artinya kode ini **bukan** "AI slop"
visual -masalahnya struktural, bukan estetis. Nilai 9/20 datang dari
aksesibilitas dan responsivitas, bukan dari selera desain.

### Verdict Integritas Implementasi: **GAGAL (marginal)**

Produk ini mengekspresikan satu sistem visual yang koheren -palet kertas-krem
oranye dengan skala radius rasio-emas sungguh terasa spesifik dan bukan template.
Kiosk bahkan sangat baik: modular, terdokumentasi, bertoken, bilingual, dengan
aturan kontras tertulis.

Yang gagal adalah **penegakannya**. Sistem desainnya nyata tapi opsional:

- `src/lib/utils.ts` mengekspor `cn()`. **Nol file mengimpornya.** 73 `className`
  dibangun dengan template literal, jadi `tailwind-merge` tidak pernah jalan dan
  kelas yang bertabrakan dua-duanya masuk DOM.
- `class-variance-authority` ada di `package.json`. **Nol pemanggilan `cva()`.**
- `--color-kiosk-iucn-*` dan `.iucn-badge` ada di `globals.css`. Pemetaan IUCN
  tetap ditulis ulang **lima kali**, dengan tiga hijau berbeda untuk status yang
  sama.
- Skala radius rasio-emas ada, tapi hidup sebagai 168 arbitrary value, bukan
  token.

Satu sistem, tiga dialek (publik memakai `bg-bg`/`text-fg`, landing memakai
`kiosk-*`, login tidak memakai apa pun). Itu drift, bukan selera.

### Ringkasan Eksekutif

- Skor: **9/20** (Poor)
- Total temuan: **41** -**P0: 3**, **P1: 14**, **P2: 17**, **P3: 7**
- Lima masalah terkritis:
  1. **[P0]** Admin CMS rusak di mobile & tablet -`ml-[260px]` mati, dua tabel di dalam `overflow-hidden`.
  2. **[P0]** Nol form field yang berlabel secara programatik (52 `<label>` tanpa `htmlFor`).
  3. **[P0]** Gambar thumbnail artikel `fill` tanpa parent `relative` -layout benar-benar rusak.
  4. **[P1]** Navbar publik kehilangan seluruh navigasi di mobile, tanpa hamburger.
  5. **[P1]** `/login` adalah pulau 21 hex hijau di dalam brand oranye, nol token.
- Langkah berikutnya: baca `docs/rencana-redesign.md`. Urutannya sengaja
  menaruh fondasi (token + `cn()` + primitive) sebelum halaman, karena 60% temuan
  di bawah hilang sendiri begitu fondasinya ada.

---

## 2. Tiga Pemeriksaan Manual Yang Anda Minta

### (a) Class Tailwind berlebihan, berulang, atau bertabrakan

**Angka-angka mentah:**

| Pengukuran | Jumlah |
|---|---|
| `className` template-literal (bypass `tailwind-merge`) | **73** |
| Impor `cn()` | **0** |
| Pemanggilan `cva()` | **0** |
| Arbitrary bracket value (`x-[...]`) | **527** |
| Nilai `rounded-[...]` berbeda | **12** (168 kemunculan) |
| Nilai `shadow-[...]` berbeda | **24** |
| Hex mentah di JSX | **56** |
| String kelas input identik yang diulang | **33** kemunculan / **6** varian |

**Yang paling mahal -satu `<Input>` ditulis 33 kali.** String ini persis sama,
13 kali:

```
w-full px-4 py-2.5 rounded-[1rem] border border-kiosk-orange-100 text-sm
text-kiosk-ink focus:outline-none focus:border-kiosk-orange-600
focus:ring-1 focus:ring-kiosk-orange-600 transition-all
```

Ditambah 13 kali varian yang hanya beda `bg-kiosk-bg`, 3 kali varian `px-3`,
2 kali varian `resize-y`, 2 kali varian publik (`border-card-border`), dan
2 kali varian login (hex mentah). Enam varian dari satu komponen yang sama.

**Kelas yang benar-benar bertabrakan / sia-sia:**

| Lokasi | Masalah | Prioritas |
|---|---|---|
| `components/landing/explore-themes.tsx:62` | `border-2 border-white bg-white` -border sewarna background, jadi `border-2` tidak terlihat sama sekali | Sedang |
| `(public)/kontak/page.tsx:22` | `page-container ... max-w-4xl mx-auto` -`.page-container` sudah menyetel width + `margin-inline:auto`; `max-w-4xl` melawannya | Sedang |
| `(public)/katalog/catalog-client.tsx:61`, `edukasi/edukasi-client.tsx:30` | `flex flex-col sm:flex-row gap-4` membungkus **satu** anak -kelas responsif tanpa efek | Rendah |
| `components/landing/hero.tsx:24` | `flex flex-col gap-4 sm:flex-row` membungkus satu tombol | Rendah |
| `components/admin/sidebar.tsx:95` | `!text-white` -`!important` untuk melawan spesifisitas sendiri | Sedang |
| 21 file | `px-4` pada section yang anaknya `.page-container` / `.content-narrow` (keduanya sudah punya gutter `calc(100% - 2rem)`) → padding ganda | Sedang |

**Kelas mati (didefinisikan atau dirujuk tapi tidak berfungsi):**

| Lokasi | Masalah | Prioritas |
|---|---|---|
| `(public)/katalog/[slug]/species-detail-client.tsx:52,118` | `custom-scrollbar` -**tidak pernah didefinisikan** di `globals.css`. Dua kemunculan, nol efek. | Sedang |
| `components/landing/stats-bar.tsx` | Seluruh komponen (31 baris) **tidak diimpor siapa pun**. Kode mati. | Rendah |
| `globals.css` `.iucn-badge` | Didefinisikan, dipakai nol kali. | Rendah |
| `globals.css` `.icon-slot*` | Didefinisikan, dipakai nol kali di JSX. | Rendah |
| `package.json` | `@radix-ui/react-dropdown-menu` dan `@radix-ui/react-slot` -nol impor. | Rendah |

**Nama token yang menipu pembaca** (bukan sekadar kosmetik -ini menyebabkan
orang berikutnya menulis kode salah):

| Token | Nilai | Masalah |
|---|---|---|
| `--color-accent-teal` | `#F97316` | Oranye. Bukan teal. |
| `--color-kiosk-accent-teal` | `#F97316` | Oranye. Komentarnya sendiri menulis "claude orange". |
| Seluruh `shadow-[...rgba(30,51,40,...)]` | `#1E3328` | Hijau gelap dari palet lama, menaungi seluruh kanvas oranye. |
| `shadow-[0_0_8px_rgba(43,122,75,0.5)]` | `#2B7A4B` | Hijau brand lama, tertinggal satu tempat. |
| `#4ADE80` | hijau terang | Di-hardcode 4 kali di dalam brand oranye. |

**Dua kosakata token paralel untuk satu palet:**

- `src/components/landing/*` → `bg-kiosk-bg`, `text-kiosk-ink`, `text-kiosk-accent-teal`
- `src/app/(public)/*` → `bg-bg`, `text-fg`, `text-primary`, `border-card-border`
- `src/app/(public)/login/page.tsx` → tidak ada token sama sekali

Ketiganya me-render warna yang sama. Prioritas: **Tinggi** (ini akar dari
"class berulang").

### (b) Komponen tidak responsif

| Lokasi | Mobile (375px) | Tablet (768px) | Desktop | Prioritas |
|---|---|---|---|---|
| `admin/layout.tsx:24` `ml-[260px]` | **Rusak** -sidebar `fixed` 260px menutupi layar, konten digeser keluar viewport. Tidak ada breakpoint. | **Rusak** -sisa 508px untuk tabel | Saat sidebar dikuncupkan ke 72px, margin tetap 260px → celah mati 188px | **Tinggi** |
| `admin/layout.tsx:25` `max-w-[1200px]` tanpa `mx-auto` | -| -| Konten menempel ke kiri di layar lebar | Sedang |
| `admin/konten/page.tsx:81` tabel dalam `overflow-hidden` | **Terpotong** -kolom hilang, tidak bisa di-scroll | Terpotong | OK | **Tinggi** |
| `admin/users/page.tsx:121` tabel dalam `overflow-hidden` | **Terpotong** | Terpotong | OK | **Tinggi** |
| `admin/posts/page.tsx:139` | OK -satu-satunya tabel yang punya `overflow-x-auto` | OK | OK | -|
| `components/landing/navbar.tsx:27` `hidden md:flex` | **Seluruh navigasi hilang.** Tidak ada hamburger, tidak ada drawer, tidak ada fallback. Hanya logo. | OK | OK | **Tinggi** |
| `(public)/layout.tsx` -Footer | Footer hanya ada di beranda. `/katalog`, `/edukasi`, `/tentang`, `/kunjungi`, `/kontak`, `/login` **tanpa footer**. | sama | sama | **Tinggi** |
| `(public)/katalog/[slug]/species-detail-client.tsx:118` `max-h-[400px]` | Konten deskripsi dipotong 400px lalu scroll di dalam halaman yang juga scroll | sama | sama | Sedang |
| `components/landing/featured-species.tsx:97` `auto-rows-[280px]` | Berlaku di semua lebar; bento 4-kolom lompat langsung dari 1 kolom di `md` tanpa tahap `sm` | Transisi kasar | OK | Sedang |
| `admin/media/page.tsx:180` modal `p-4` | Modal `fixed inset-0` tanpa `overflow-y-auto` → isi panjang tidak terjangkau di layar pendek | sama | OK | Sedang |
| `(public)/login/page.tsx` | Dirender **di dalam** `(public)` group → dapat Navbar di atas layar login `min-h-screen`. Chrome ganda. | sama | sama | Sedang |
| `kiosk/components/KioskShell.tsx:82,98` `h-screen` | -| -| **`100vh` di browser kiosk Android = large viewport → footer di bawah lipatan.** Ini akar bug yang Anda laporkan. | **Tinggi** |

**Target sentuh.** Kiosk benar (`min-h-[clamp(48px,6vh,64px)]`, floor 64px sesuai
SRS Req 1.4). Publik dan admin: pill filter `px-4 py-2` ≈ 36px tinggi, tombol
ikon `w-6 h-6` = 24px. Di bawah minimum WCAG 2.5.5 (44×44). Prioritas: Sedang.

### (c) Komponen buatan sendiri yang sebaiknya mengikuti pola shadcn/ui

Mengikuti klarifikasi Anda: yang dinilai di sini adalah **kerapian pola kode**
(satu tanggung jawab, `cva`, `cn()`, token, a11y), bukan "ganti semua dengan
komponen shadcn".

| Pola saat ini | Duplikasi | Usulan | Prioritas |
|---|---|---|---|
| Input teks hand-written | **33×, 6 varian** | Satu `<Input>` + `cva` untuk ukuran/state. Primitive shadcn `input` sangat cocok. | **Tinggi** |
| Tombol hand-written | ~40× (solid / outline / ghost / pill kiosk) | Satu `<Button>` + `cva` (`variant`, `size`, `asChild`). Butuh `@radix-ui/react-slot` -**sudah terpasang, belum dipakai**. | **Tinggi** |
| Pemetaan badge IUCN | **5×** -`catalog-client.tsx:11`, `species-detail-client.tsx:9`, `admin/posts/page.tsx:9`, `kiosk/components/SpeciesCard.tsx:51`, `kiosk/screens/DataSpesiesScreen.tsx:45` | Satu `<IucnBadge status>` + satu peta tunggal. Token `--color-kiosk-iucn-*` sudah ada dan diabaikan tiga dari lima kali. | **Tinggi** |
| Modal admin hand-rolled | 2× (`media:180`, `users:197`) | `@radix-ui/react-dialog` **sudah jadi dependency** dan sudah dipakai benar di kiosk. Dialog tangan: tanpa focus trap, tanpa Escape, tanpa `role="dialog"`, tanpa scroll lock. | **Tinggi** |
| Tabel admin | 3× markup `<thead>/<tbody>` mirip | `<Table>` primitive (shadcn `table`) + wrapper scroll yang benar. Memperbaiki temuan responsif (b) sekaligus. | Sedang |
| Pill filter | 2× identik (katalog, edukasi) | `<ToggleGroup>` atau `<Button variant="pill">` dengan `aria-pressed`. | Sedang |
| Card | ~12× (`bg-card-bg border border-card-border rounded-2xl`) | `<Card>` + `CardHeader`/`CardContent`. | Sedang |
| Tab deskripsi/ekologi | 1×, tanpa `role="tablist"` | shadcn `tabs` (Radix) -dapat keyboard + ARIA gratis. | Sedang |
| Badge kategori artikel | 4× (amber chip) | `<Badge variant="category">`. | Rendah |
| `toast.tsx` custom | 1× | Sudah berfungsi dan ringan. **Biarkan.** Mengganti dengan `sonner` adalah dependency baru untuk masalah yang sudah selesai. | Rendah |
| Select native admin | ~6× | shadcn `select` hanya jika Anda butuh styling konsisten; native `<select>` lebih baik di mobile. **Tanya dulu.** | Rendah |

**Primitive shadcn yang saya usulkan dipasang di `src/components/ui/`** -perlu
persetujuan Anda dulu, sesuai permintaan: `button`, `input`, `badge`, `card`,
`dialog`, `table`, `tabs`, `label`. Delapan file. Tiga dari delapan (`dialog`,
`button` via slot, `tabs`) memakai dependency Radix yang **sudah** ada di
`package.json`. Rinciannya di `docs/rencana-redesign.md` §3.

---

## 3. Temuan Per Halaman

Prioritas: **Tinggi** = memblokir atau melanggar WCAG AA · **Sedang** =
merugikan tapi ada jalan keluar · **Rendah** = kebersihan.

### 3.1 `/` Beranda -`(public)/page.tsx` + `components/landing/*`

| Prioritas | Temuan | Lokasi | Dampak |
|---|---|---|---|
| **Tinggi** | Navbar tanpa menu mobile. `hidden md:flex` menyembunyikan 5 link dan tidak ada penggantinya. | `navbar.tsx:27` | Di bawah 768px pengunjung tidak bisa menjangkau halaman apa pun dari beranda. Ini audiens "Awam" -mereka tidak akan mengetik URL. |
| **Tinggi** | Pemetaan IUCN + `slugify()` diduplikasi dari `catalog-client.tsx`. `Least Concern` = `#065F46` di sini, `#059669` di halaman detail, `#4A725D` di token. | `featured-species.tsx:9-31` | Satu spesies tampil tiga warna berbeda di tiga halaman. |
| **Tinggi** | 14 hex mentah, termasuk seluruh peta warna IUCN sebagai `style={{}}` inline. | `featured-species.tsx:9-17` | Tidak bisa ditema, tidak bisa diaudit kontras, melewati seluruh sistem token. |
| Sedang | `border-2 border-white bg-white` -border tidak terlihat. | `explore-themes.tsx:62` | 2px padding hantu di 5 kartu. |
| Sedang | `auto-rows-[280px]` + lompatan `grid-cols-1` → `md:grid-cols-4` tanpa tahap `sm`. | `featured-species.tsx:97` | Bento pecah kasar di tablet; semua kartu 280px di mobile terlepas dari isi. |
| Sedang | `py-20 px-4` pada section yang anaknya `.page-container`. | `featured-species.tsx:75`, `explore-themes.tsx:52`, `pollinator-section.tsx:12`, `latest-articles.tsx:16`, `visit-cta.tsx:6` | Padding horizontal ganda. |
| Sedang | Landing memakai token `kiosk-*`, halaman publik lain memakai `bg-bg`/`text-fg`. | seluruh `components/landing/*` | Dua kosakata, satu warna. Pemeliharaan jadi dua kali kerja. |
| Rendah | `stats-bar.tsx` kode mati (31 baris, nol importir), berisi `text-[#4ADE80]`. | `stats-bar.tsx` | -|
| Rendah | Wrapper flex responsif membungkus satu anak. | `hero.tsx:24` | -|
| Rendah | `kiosk-accent-teal` dipakai **32×** di `components/landing/` padahal nilainya oranye (`#F97316`). Total di repo 40× (8 sisanya di `src/app/kiosk/`). | `latest-articles.tsx` (5), `featured-species.tsx` (5), `hero.tsx` (3), `explore-themes.tsx` (3), `pollinator-section.tsx` (3), `visit-cta.tsx` (2), `info-bar.tsx` (1), dll | Menyesatkan pembaca berikutnya. |

### 3.2 `/katalog` -`katalog/page.tsx` + `catalog-client.tsx`

| Prioritas | Temuan | Lokasi | Dampak |
|---|---|---|---|
| **Tinggi** | Pemetaan IUCN + `slugify()` duplikat (salinan ke-2 dari 5). | `catalog-client.tsx:11-35` | Sama seperti di atas. |
| **Tinggi** | 10 hex mentah sebagai `style={{}}` inline pada badge. | `catalog-client.tsx:11-17` | Melewati token; kontras tidak terverifikasi. |
| **Tinggi** | `FAMILIES` di-hardcode: `['Semua','Nymphalidae','Papilionidae','Pieridae','Hesperidae']`. | `catalog-client.tsx:9` | Spesies dengan famili lain (mis. Lycaenidae) tidak bisa difilter sama sekali. Editor CMS tidak bisa memperbaikinya -melanggar Prinsip Produk #3. `edukasi-client.tsx` melakukannya dengan benar (derive dari data). |
| **Tinggi** | Pill filter `<button>` tanpa `aria-pressed`. | `catalog-client.tsx:71` | Pengguna screen reader tidak tahu filter mana yang aktif. WCAG 4.1.2. |
| Sedang | Input pencarian tanpa `<label>` atau `aria-label` -hanya `placeholder`. | `catalog-client.tsx:64` | Placeholder bukan nama aksesibel. WCAG 3.3.2. |
| Sedang | Target sentuh pill ≈ 36px. | `catalog-client.tsx:71` | Di bawah WCAG 2.5.5 (44px). |
| Sedang | `flex flex-col sm:flex-row gap-4` membungkus satu anak. | `catalog-client.tsx:61` | Kelas responsif tanpa efek. |
| Sedang | Tanpa footer. | `katalog/page.tsx` | -|
| Rendah | Tanpa state loading / empty yang membedakan "belum ada data" vs "filter tidak cocok". | `catalog-client.tsx:93` | Pesan sama untuk dua situasi berbeda. |

### 3.3 `/katalog/[slug]` -`species-detail-client.tsx`

| Prioritas | Temuan | Lokasi | Dampak |
|---|---|---|---|
| **Tinggi** | 3 `<img>` mentah, bukan `next/image`/`PublicImage`. | `:36, :58, :67` | Tanpa lazy-load, tanpa `width`/`height` → CLS. Satu-satunya halaman publik yang begini. |
| **Tinggi** | Tombol thumbnail galeri hanya berisi `<img alt="">` → **tombol tanpa nama aksesibel**. | `:55-70` | Screen reader membacakan "button". WCAG 4.1.2. |
| **Tinggi** | Tab deskripsi/ekologi tanpa `role="tablist"`, `aria-selected`, atau navigasi panah. | `:101-114` | Bukan tab bagi teknologi bantu, hanya dua tombol. WCAG 4.1.2. |
| **Tinggi** | Peta IUCN salinan ke-3, dengan **warna berbeda** dari dua salinan lain. | `:9-15` | Inkonsistensi visual yang terlihat pengguna. |
| Sedang | `max-h-[400px] overflow-y-auto` pada isi deskripsi. | `:118` | Scroll di dalam scroll; di mobile memotong konten tanpa alasan. |
| Sedang | `custom-scrollbar` tidak pernah didefinisikan di CSS. | `:52, :118` | Dua kelas mati; scrollbar default tetap muncul. |
| Rendah | 5 hex mentah. | `:9-15` | -|
| Rendah | Tanpa footer. | -| -|

### 3.4 `/edukasi` -`edukasi/page.tsx` + `edukasi-client.tsx`

| Prioritas | Temuan | Lokasi | Dampak |
|---|---|---|---|
| **Tinggi** | Pill filter tanpa `aria-pressed`. | `edukasi-client.tsx:40` | WCAG 4.1.2. |
| Sedang | Input pencarian tanpa nama aksesibel. | `edukasi-client.tsx:33` | WCAG 3.3.2. |
| Sedang | Blok input/filter duplikat verbatim dari `catalog-client.tsx`. | `:29-52` | Dua salinan yang akan berbeda saat salah satu diubah. |
| Sedang | Wrapper flex responsif satu anak. | `:30` | -|
| Sedang | Tanpa footer. | -| -|
| Rendah | `new Set(...)` dihitung setiap render. | `:16` | Tidak signifikan pada skala ini. |

**Positif:** kategori diturunkan dari data, bukan di-hardcode. Ini pola yang
benar -`catalog-client.tsx` seharusnya meniru ini.

### 3.5 `/edukasi/[slug]`

| Prioritas | Temuan | Lokasi | Dampak |
|---|---|---|---|
| **Tinggi** | `<PublicImage fill>` di dalam `<div className="aspect-[2/1] ...">` yang **tidak `relative`**. | `:27-34` | `next/image` dengan `fill` menyetel `position:absolute`; tanpa parent terposisi, gambar diposisikan terhadap ancestor terposisi terdekat (viewport). **Thumbnail artikel benar-benar salah tempat.** Bug nyata, bukan kosmetik. |
| **Tinggi** | Isi artikel dirender `whitespace-pre-line` sebagai teks datar. | `:52` | Artikel ditulis di editor TipTap (rich text) tapi ditampilkan tanpa format -heading, bold, list, gambar semuanya hilang. Pekerjaan editor dibuang. |
| Sedang | `border-l-4` side-tab -satu-satunya temuan detektor mekanis. | `:46` | Pola generik yang mudah dikenali. |
| Sedang | Tanpa `prose` padahal `@tailwindcss/typography` terpasang. | `:52` | -|
| Rendah | Tanpa footer. | -| -|

### 3.6 `/tentang` dan `/kunjungi`

| Prioritas | Temuan | Lokasi | Dampak |
|---|---|---|---|
| **Tinggi** | HTML dari CMS dirender lewat `dangerouslySetInnerHTML` **tanpa kelas `prose`**. | `tentang:19`, `kunjungi:19` | Saat editor mengisi halaman, hasilnya tampil tanpa gaya sama sekali -`<h2>` seukuran `<p>`, list tanpa bullet. Justru jalur yang seharusnya dipakai produksi yang paling rusak. |
| Sedang | `text-[#4ADE80]` hijau terang di brand oranye. | `tentang:31`, `kunjungi:29` | Warna asing. |
| Sedang | Angka `47+`, `33 Ha`, `Sejak 1967` di-hardcode di JSX. | `tentang:44-46` | Editor tidak bisa memperbaruinya. Melanggar Prinsip Produk #3. |
| Sedang | `content-narrow py-16 px-4` -`px-4` redundan. | keduanya | Padding ganda. |
| Rendah | Fallback hardcoded ~70 baris menduplikasi apa yang seharusnya ada di CMS. | keduanya | Dua sumber kebenaran. |
| Rendah | Tanpa footer. | -| -|

### 3.7 `/kontak`

| Prioritas | Temuan | Lokasi | Dampak |
|---|---|---|---|
| Sedang | `page-container ... max-w-4xl mx-auto` -kelas bertabrakan. | `:22` | `.page-container` sudah mengatur width dan centering. |
| Sedang | `text-[#4ADE80]`. | `:12` | -|
| Sedang | Alamat, telepon, email di-hardcode; duplikat dari `footer.tsx`. | `:24-27` | Dua tempat harus diubah saat nomor telepon berganti. Tabel `settings` sudah ada di DB. |
| Rendah | Tidak ada form kontak, hanya info statis. | -| Sesuai SRS, bukan defect. |
| Rendah | Tanpa footer. | -| -|

### 3.8 `/login`

| Prioritas | Temuan | Lokasi | Dampak |
|---|---|---|---|
| **Tinggi** | **21 hex mentah, nol token.** Dan seluruhnya **hijau** (`#1A3A2A`, `#059669`, `#047857`) di dalam brand oranye. | seluruh file | Halaman ini terlihat seperti aplikasi lain. Sisa palet lama yang tidak pernah dimigrasi. |
| **Tinggi** | 2 `<label>` tanpa `htmlFor`, 2 `<input>` tanpa `id`. | `:60, :72` | Label tidak terhubung. Klik label tidak memfokuskan field. WCAG 1.3.1 + 3.3.2. |
| **Tinggi** | Pesan error tanpa `role="alert"` / `aria-live`. | `:55` | Kegagalan login tidak diumumkan. WCAG 4.1.3. |
| Sedang | Berada di route group `(public)` → mendapat `<Navbar>` di atas layar login `min-h-screen`. | `(public)/layout.tsx` | Chrome ganda; navbar publik tidak relevan di layar login. |
| Sedang | Tanpa state loading; tombol submit bisa diklik berulang. | `:79` | Request ganda. |
| Rendah | `autoComplete` tidak diset pada field email/password. | `:62, :74` | Password manager tidak terbantu. |

### 3.9 `/admin` -layout + sidebar + dashboard

| Prioritas | Temuan | Lokasi | Dampak |
|---|---|---|---|
| **Tinggi** | `ml-[260px]` di-hardcode, **tanpa breakpoint apa pun**. | `admin/layout.tsx:24` | Di mobile: sidebar `fixed` 260px menutupi layar **dan** konten digeser 260px lagi → admin tidak bisa dipakai. Di tablet: sisa 508px untuk tabel 6 kolom. |
| **Tinggi** | `ml-[260px]` tidak mengikuti state `collapsed` sidebar (72px). | `layout.tsx:24` vs `sidebar.tsx:56` | Menguncupkan sidebar meninggalkan celah mati 188px. Fitur collapse-nya sendiri rusak. |
| **Tinggi** | Sidebar tidak bisa ditutup di mobile -tidak ada overlay, tidak ada drawer, tidak ada tombol hamburger. | `sidebar.tsx` | Tombol collapse ada di `-right-3` dari elemen `fixed` -di mobile posisinya di atas konten. |
| Sedang | `max-w-[1200px]` tanpa `mx-auto`. | `layout.tsx:25` | Konten menempel kiri di monitor lebar. |
| Sedang | `!text-white` -`!important` melawan spesifisitas sendiri. | `sidebar.tsx:95` | Tanda cva/`cn()` yang hilang. |
| Sedang | Link nav aktif tanpa `aria-current="page"`. | `sidebar.tsx:88` | WCAG 4.1.2. |
| Sedang | Tombol collapse hanya ikon, tanpa `aria-label`. | `sidebar.tsx:141` | Tombol tanpa nama. WCAG 4.1.2. |
| Sedang | Dashboard `<img>` mentah. | `admin/page.tsx:267` | Tanpa lazy-load. |
| Sedang | `rounded-[1.618rem]` hanya di tombol logout; sekitarnya `rounded-lg`. | `sidebar.tsx:130` | Magic number tak konsisten. |
| Rendah | Panel "status integrasi" statis, bukan data nyata. | `admin/page.tsx` | Menyesatkan operator. |
| Rendah | `recentActivity` selalu kosong (`activityLogs` tidak pernah ditulis). | `api/dashboard` | Bagian dashboard permanen kosong. |

### 3.10 `/admin/posts` (Spesies) dan `/admin/konten` (Artikel)

| Prioritas | Temuan | Lokasi | Dampak |
|---|---|---|---|
| **Tinggi** | Tabel `konten` di dalam `overflow-hidden`, bukan `overflow-x-auto`. | `konten/page.tsx:81` | Kolom **terpotong dan tidak bisa di-scroll** di bawah ~900px. Data hilang dari pandangan, bukan sekadar sempit. |
| **Tinggi** | Peta IUCN salinan ke-4 (versi berbasis token). | `posts/page.tsx:9-25` | -|
| **Tinggi** | 20 `<label>` tanpa `htmlFor` di form artikel. | `konten/new:*`, `konten/[id]/edit:*` | WCAG 1.3.1. |
| Sedang | `<img>` mentah untuk thumbnail. | `posts/page.tsx:171`, `konten/new:139`, `konten/[id]/edit:159` | -|
| Sedang | 10 `className` template-literal per file di form konten. | `konten/new`, `konten/[id]/edit` | Konsentrasi tertinggi di repo. |
| Sedang | Aksi hapus tanpa dialog konfirmasi ber-fokus (`confirm()` native). | `konten/page.tsx` | Aksi destruktif, a11y lemah. |
| Rendah | `posts/page.tsx` punya `overflow-x-auto` yang benar -pertahankan sebagai acuan. | `:139` | Positif. |

### 3.11 `/admin/users`, `/admin/media`, `/admin/pages`, `/admin/settings`

| Prioritas | Temuan | Lokasi | Dampak |
|---|---|---|---|
| **Tinggi** | Tabel `users` di dalam `overflow-hidden`. | `users/page.tsx:121` | Terpotong di mobile/tablet. |
| **Tinggi** | Modal hand-rolled `fixed inset-0` di `media` dan `users` -tanpa focus trap, tanpa Escape, tanpa `role="dialog"`, tanpa `aria-modal`, tanpa scroll lock, tanpa restore fokus. | `media:180`, `users:197` | Keyboard trap terbalik: fokus bebas keluar ke konten di belakang. WCAG 2.4.3 + 4.1.2. `@radix-ui/react-dialog` **sudah terpasang** dan sudah dipakai benar di kiosk. |
| **Tinggi** | 30 `<label>` tanpa `htmlFor` di form users/settings/pages. | keempat file | WCAG 1.3.1. |
| Sedang | Modal media tanpa `overflow-y-auto`. | `media:180` | Isi panjang tidak terjangkau di layar pendek. |
| Sedang | Grid media `grid-cols-2 md:grid-cols-4` tanpa tahap `sm`. | `media/page.tsx` | Lompatan kasar. |
| Sedang | `pages/page.tsx` mengekspos `<textarea>` HTML mentah tanpa preview. | `pages:*` | Editor awam bisa merusak halaman. Melanggar Prinsip Produk #1. |
| Sedang | 4 `<img>` mentah di media grid + modal. | `media:146, :206` | -|
| Rendah | `settings` key-value editor tanpa validasi tipe. | `settings/page.tsx` | -|

### 3.12 `/kiosk`

**Ini surface terbaik di repo.** Modular (33 file, tidak ada yang >210 baris),
terdokumentasi dengan JSDoc yang menjelaskan *alasan*, bertoken, bilingual, punya
tabel kontras tertulis, 16 `aria-label`, `focus-visible` di 5 komponen, pakai
Radix Dialog dengan benar, punya 8 file test. Temuan di bawah tidak mengubah
penilaian itu.

| Prioritas | Temuan | Lokasi | Dampak |
|---|---|---|---|
| **Tinggi** | `h-screen` = `100vh`. Di browser kiosk Android `100vh` adalah *large viewport* -tidak menyusut untuk UI browser. Kolom flex jadi lebih tinggi dari area terlihat, `NavControls` jatuh di bawah lipatan. | `KioskShell.tsx:82, :98`, `KioskOrientationGuard.tsx:32` | **Ini akar penyebab bug (b) yang Anda laporkan: "tampilan terpotong di bagian bawah".** Perbaikannya `h-dvh`. Nol `dvh`/`svh` di seluruh repo. |
| Sedang | Peta IUCN salinan ke-4 dan ke-5, dengan bentuk data berbeda lagi. | `SpeciesCard.tsx:51`, `DataSpesiesScreen.tsx:45` | -|
| Sedang | `kiosk-theme/tokens.ts` menduplikasi seluruh palet dari `globals.css` dengan komentar "keep in sync" manual. | `tokens.ts:14-45` | Saat ini sinkron. Akan drift. |
| Sedang | Komentar `.kiosk-scrollbar` di `globals.css` menulis scrollbar "must SHOW that they scroll"; CSS-nya `width: 0; display: none`. | `globals.css:110-118` | Komentar dan kode bertentangan; di panel sentuh tidak ada petunjuk bahwa layar bisa di-scroll. |
| Sedang | `prefers-reduced-motion` global `animation-duration: 0.01ms !important` pada `*`. | `globals.css:*` | Mematikan seluruh umpan balik gerak, bukan menyediakan alternatif. Pengguna sensitif gerak kehilangan indikator state, bukan hanya animasi dekoratif. |
| Rendah | `TopBar` menerima `showHome`/`onHome` yang tidak dipakai, dengan `eslint-disable`. | `TopBar.tsx:66-68` | API mati. |
| Rendah | `SurveyFloatButton` 2 hex mentah (`#4F2110`). | `:58` | -|
| Rendah | `shadow-[0_0_8px_rgba(43,122,75,0.5)]` hijau brand lama. | 1 tempat | -|

**Yang harus dipertahankan saat membuat `/screen`:** arsitektur
`h-screen flex-col` + `min-h-0 flex-1` (benar, hanya unit `vh`-nya salah), skala
`clamp()`, floor sentuh 64px, container query pada tile Site Map, aturan radius
bersarang `calc(1.5rem - 0.375rem)`, `AnimatePresence` + morph `layoutId`, dan
`TEXT_PAIRINGS`.

---

## 4. Masalah Sistemik

Empat pola yang menjelaskan sebagian besar dari 41 temuan di atas. Perbaiki
ini dan mayoritas gejalanya hilang tanpa disentuh satu per satu.

1. **Sistem desain ada tapi opsional.** `cn()` diekspor, diimpor nol kali.
   `cva` terpasang, dipanggil nol kali. `.iucn-badge`, `.icon-slot*`, token
   `--color-kiosk-iucn-*` didefinisikan, dipakai nol kali. Tanpa `tailwind-merge`
   yang benar-benar jalan, kelas yang bertabrakan dua-duanya masuk DOM dan yang
   menang ditentukan urutan CSS -itulah "class saling bertabrakan" yang Anda
   rasakan.

2. **Aksesibilitas form absen total di luar kiosk.** 52 `<label>`, nol `htmlFor`.
   Nol `aria-label` di seluruh `src/app/(public)` + `src/app/admin` (69 handler
   `onClick`). Seluruh 16 `aria-label` repo ada di kiosk. Pola bagusnya sudah ada
   di rumah ini -belum menyeberang.

3. **Responsivitas berhenti di `md`.** Publik melompat 1→3 kolom tanpa tahap
   `sm`; admin praktis desktop-only; tiga tabel, hanya satu punya wrapper scroll.
   Breakpoint `sm` (640px) hampir tidak dipakai di seluruh repo, padahal itu
   justru lebar telepon paling umum.

4. **Palet dimigrasi hijau→oranye, nama token tidak ikut.** `accent-teal` bernilai
   oranye, semua shadow bertint hijau `#1E3328`, `#4ADE80` di 4 tempat, `/login`
   masih hijau seluruhnya, `--color-success` hijau brand lama. Migrasi berhenti di
   tengah dan sekarang setiap nama token adalah jebakan bagi pembaca berikutnya.

---

## 5. Temuan Positif

Jangan dibongkar saat redesign.

- **Arsitektur kiosk.** 33 file modular, JSDoc yang menjelaskan alasan bukan
  mekanisme, 8 file test, reducer terpisah dari view, konten terpisah dari
  presentasi. Ini standar yang seharusnya diikuti dua surface lain.
- **`TEXT_PAIRINGS` di `kiosk-theme/tokens.ts`.** Tabel kontras eksplisit dengan
  aturan tertulis ("white text uses orange-700 or darker"). Jarang ada di kode
  produksi.
- **Container query pada tile Site Map.** `container-type: size` yang menyembunyikan
  subtitle di bawah 100px dan ikon di bawah 72px. Satu-satunya komponen yang
  benar-benar adaptif, bukan cuma responsif.
- **Radius bersarang `calc(1.5rem - 0.375rem)`.** Sudut konsentris yang paralel.
  Detail yang disengaja.
- **`edukasi-client.tsx` menurunkan kategori dari data.** Pola yang benar;
  `catalog-client.tsx` harus meniru.
- **`admin/posts/page.tsx:139` punya `overflow-x-auto`.** Satu-satunya tabel yang
  benar -jadikan acuan untuk dua lainnya.
- **Skala radius rasio-emas.** Pilihan yang punya sudut pandang, bukan default
  `rounded-md`. Layak ditokenkan, bukan diganti.
- **`prefers-reduced-motion` dan `useReducedMotion()`** dihormati (implementasinya
  perlu diperhalus, niatnya benar).
- **Detektor mekanis hanya menemukan 1 temuan** di ~13.000 baris. Kode ini tidak
  generik.
- **`lint` bersih, `build` sukses.**

---

## 6. Tindakan Yang Disarankan (urut prioritas)

Perintah impeccable, untuk dijalankan setelah Anda menyetujui rencana:

1. **[P0] `$impeccable adapt`** -admin `ml-[260px]` → responsif + drawer mobile; tiga tabel → wrapper scroll yang benar; navbar publik → menu mobile; kiosk `h-screen` → `h-dvh`.
2. **[P0] `$impeccable harden`** -52 `<label htmlFor>` + `id`, `aria-pressed` pada pill filter, `aria-current` pada nav admin, `aria-label` pada tombol ikon, `role="alert"` pada error login, ganti modal admin dengan Radix Dialog.
3. **[P1] `$impeccable extract`** -tokenkan skala radius, shadow, dan tipografi ke `@theme`; buat `src/components/ui/` dengan `cva` + `cn()`; satukan `<IucnBadge>`; hapus 56 hex mentah.
4. **[P1] `$impeccable typeset`** -pasang `prose` pada `/tentang`, `/kunjungi`, dan `/edukasi/[slug]`, sehingga pekerjaan editor benar-benar tampil.
5. **[P2] `$impeccable layout`** -hapus `px-4` ganda, perbaiki bento `auto-rows-[280px]`, tambahkan tahap `sm`, pindahkan `<Footer>` ke `(public)/layout.tsx`.
6. **[P2] `$impeccable clarify`** -bedakan pesan empty-state "belum ada data" dan "filter tidak cocok".
7. **[P3] `$impeccable distill`** -hapus `stats-bar.tsx`, `custom-scrollbar`, `.iucn-badge`/`.icon-slot*` yang tidak dipakai, dan dependency Radix yatim.
8. **[P2] `$impeccable polish`** -pass terakhir setelah semua di atas.

Anda bisa meminta saya menjalankan ini satu per satu, semuanya sekaligus, atau
dalam urutan apa pun yang Anda mau.

Jalankan ulang `$impeccable audit` setelah perbaikan untuk melihat skornya naik.
