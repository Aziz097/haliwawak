# Rencana Redesign Frontend -Eduwisata Polinator

> **Status:** rencana. Belum ada kode yang diubah.
> **Dasar:** `docs/audit-frontend.md` (41 temuan, skor 9/20), `PRODUCT.md`, `DESIGN.md`.
> **Skill:** `redesign-existing-projects` + `design-taste-frontend` (taste-skill), `impeccable` v4.1.1.
> **Aturan yang saya pegang:** tidak over-engineering; tidak ada perubahan di luar
> ruang lingkup; primitive shadcn tidak dipasang sebelum Anda setuju.

---

## 1. Prinsip rencana ini

**Satu keputusan mengatur seluruh dokumen: perbaiki fondasi dulu, halaman
belakangan.**

Dari 41 temuan audit, **24 adalah gejala dari 4 penyebab**. Kalau halaman
diperbaiki satu per satu, 24 perbaikan itu dikerjakan manual dan akan kembali
lagi. Kalau fondasinya dibenahi lebih dulu, mayoritasnya hilang sebagai efek
samping.

| Penyebab | Gejala yang hilang otomatis |
|---|---|
| `cn()` tidak dipakai (0 impor) | class bertabrakan, 73 template literal, `!important` di sidebar |
| `cva` tidak dipakai (0 pemanggilan) | input ditulis 33×, tombol ~40×, badge IUCN 5× |
| Radius/shadow/tipografi tidak ditokenkan | 527 arbitrary value, 24 varian shadow |
| Token publik vs `kiosk-*` vs hex mentah | 56 hex, nama `teal` yang oranye, `/login` hijau |

Karena itu **Fase 0 dan 1 tidak menyentuh satu halaman pun** -keduanya murni
menyiapkan alat. Fase 2 ke atas baru menyentuh halaman, dan diffnya jadi kecil
karena alatnya sudah ada.

**Yang TIDAK dikerjakan** (penting, supaya jelas batasnya):

| Hal | Kenapa tidak |
|---|---|
| Ganti font | Playfair Display + Plus Jakarta Sans sudah pasangan yang punya karakter dan bukan Inter. Taste-skill menyarankan swap font sebagai langkah pertama; di sini sarannya tidak berlaku. |
| Ganti ikon lucide → Phosphor | ~60 kemunculan di 30 file. Perubahan besar, risiko tinggi, nilai nol untuk keluhan Anda. Taste-skill menyarankannya; saya menolaknya. |
| Ganti palet oranye | Ini identitas berlaku (`DESIGN.md`). Yang diperbaiki hanya *nama token* dan hex yatim, bukan warnanya. |
| Rename `posts` → `species` | `PRODUCT.md` mencatat ini sebagai konvensi yang harus dijaga. Butuh migrasi DB + API. Di luar ruang lingkup. |
| Perbaikan keamanan API | Nyata dan serius (`MASTER_CONTEXT.md` §13) tapi bukan pekerjaan frontend. Dicatat, tidak dikerjakan di sini. |
| Ganti `toast.tsx` dengan `sonner` | Yang ada sudah bekerja dan ringan. Dependency baru untuk masalah yang sudah selesai. |
| Smooth-scroll inertia, parallax stack, glassmorphism, variable-font animation | Saran "upgrade" taste-skill. Tidak ada di keluhan Anda, menambah berat di perangkat kiosk Android. Ditolak. |
| Sentuh file apa pun di `src/app/kiosk/` | Dilarang oleh TUGAS 2. Lihat §6. |

---

## 2. Usulan token baru di `globals.css`

Ini Fase 0. Satu file, tidak ada komponen yang disentuh, tidak ada tampilan yang
berubah -hanya memberi nama pada nilai yang sudah dipakai.

```css
@theme {
  /* Skala radius rasio-emas -sudah dipakai 168×, belum pernah dinamai */
  --radius-xs: 0.618rem;   /* menggantikan rounded-[0.618rem]  (13×) */
  --radius-sm: 1rem;       /* menggantikan rounded-[1rem]      (81×) */
  --radius-md: 1.5rem;     /* menggantikan rounded-[1.5rem]    (10×) */
  --radius-lg: 1.618rem;   /* menggantikan rounded-[1.618rem]  (48×) */
  --radius-xl: 2rem;       /* menggantikan rounded-[2rem]      (11×) */
  --radius-2xl: 2.618rem;  /* menggantikan rounded-[2.618rem]   (5×) */

  /* Shadow -6 langkah menggantikan 24 varian, dan tint-nya diperbaiki
     dari hijau lama rgba(30,51,40) ke ink cokelat rgba(67,20,7) */
  --shadow-rest:  0 8px 30px rgba(67, 20, 7, 0.04);
  --shadow-hover: 0 12px 40px rgba(67, 20, 7, 0.08);
  --shadow-hero:  0 20px 60px rgba(67, 20, 7, 0.10);
  --shadow-modal: 0 20px 60px rgba(67, 20, 7, 0.18);
  --shadow-bar-up: 0 -8px 30px rgba(67, 20, 7, 0.06);
  --shadow-glow-primary: 0 4px 20px rgba(194, 65, 12, 0.25);
}
```

**Dua alias token yang perlu keputusan Anda:**

`--color-accent-teal` dan `--color-kiosk-accent-teal` keduanya bernilai `#F97316`
(oranye). Namanya menyesatkan. `kiosk-accent-teal` dipakai **40×**: 32× di
`components/landing/` dan **8× di `src/app/kiosk/`**. Token `accent-teal` yang
tanpa prefiks tidak dipakai sama sekali di JSX. Tiga pilihan:

| Opsi | Tindakan | Risiko |
|---|---|---|
| **A (saran saya)** | Ganti 32 pemakaian di `components/landing/` ke `kiosk-orange-500`; hapus alias `--color-accent-teal` yang tak terpakai | Nol -nilainya identik, murni rename. **Tapi alias `--color-kiosk-accent-teal` harus tetap hidup**, karena 8 pemakaian sisanya ada di `src/app/kiosk/` yang tidak boleh disentuh (§6). |
| B | Rename alias jadi `--color-accent-primary`, biarkan pemakaian | Setengah jalan; dua nama untuk satu warna tetap ada |
| C | Biarkan | Pembaca berikutnya tetap tertipu |

Perlu diketahui: karena `/kiosk` off-limits, **tidak ada opsi yang bisa
menghapus nama `teal` sepenuhnya** sampai `/screen` menggantikan `/kiosk` dan
file lamanya bisa dihapus.

**Dan satu keputusan palet:** menyatukan `bg-bg`/`text-fg`/`text-primary`
(dipakai halaman publik) dengan `kiosk-bg`/`kiosk-ink`/`kiosk-orange-*` (dipakai
`components/landing/`). Keduanya me-render warna yang sama. Saran saya: **pilih
prefiks `kiosk-*` sebagai yang bertahan** -bukan karena namanya lebih baik, tapi
karena skala numeriknya (`orange-100..900`) lengkap dan sudah dipakai di kiosk +
admin, sedangkan set publik hanya punya 3 langkah. Nama `kiosk-` untuk warna
di website publik memang aneh; kalau Anda mau, bisa di-rename jadi `brand-*`
sekalian dalam satu pass sed. **Perlu persetujuan Anda** -ini menyentuh banyak
file sekaligus meski nol perubahan visual.

---

## 3. Usulan primitive shadcn di `src/components/ui/` -MENUNGGU PERSETUJUAN

Sesuai permintaan Anda: saya tulis usulannya, tidak memasang apa pun.

Klarifikasi Anda saya pakai sebagai acuan: yang dituju adalah **pola kode**
(satu tanggung jawab, `cva`, `cn()`, token, a11y), bukan mengganti semua
komponen. Jadi daftar ini pendek dan tiap barisnya punya alasan kuantitatif.

| # | Primitive | Kenapa | Menggantikan | Dependency |
|---|---|---|---|---|
| 1 | `input.tsx` | String kelas identik diulang **33×** dalam 6 varian | Semua field admin + publik | -|
| 2 | `button.tsx` | ~40 tombol hand-written, 3 varian | Semua tombol | `@radix-ui/react-slot` -**sudah terpasang, belum dipakai** |
| 3 | `label.tsx` | 52 `<label>` tanpa `htmlFor`; primitive ini memaksa pasangan `id`/`htmlFor` | Semua label form | -|
| 4 | `dialog.tsx` | 2 modal hand-rolled tanpa focus trap/Escape/`role="dialog"` | `admin/media`, `admin/users` | `@radix-ui/react-dialog` -**sudah terpasang & sudah dipakai benar di kiosk** |
| 5 | `badge.tsx` | Badge IUCN ditulis **5×** dengan 3 hijau berbeda | + `IucnBadge` di atasnya | -|
| 6 | `table.tsx` | 3 tabel, hanya 1 punya wrapper scroll yang benar | 3 tabel admin | -|
| 7 | `card.tsx` | ~12 pengulangan `bg-card-bg border rounded-2xl` | Kartu publik + admin | -|
| 8 | `tabs.tsx` | Tab deskripsi/ekologi tanpa ARIA & keyboard | `species-detail-client` | `@radix-ui/react-tabs` -**BARU** |

**Delapan file. Tujuh dari delapan tanpa dependency baru.** Hanya `tabs` yang
butuh paket baru (`@radix-ui/react-tabs`).

**Jika Anda ingin lebih sedikit lagi:** ambil **#1–#4 saja**. Empat file itu
menutup 33 input + 40 tombol + 52 label + 2 modal tak-aksesibel = mayoritas
temuan P0/P1, nol dependency baru. Sisanya bisa nanti. **Ini pilihan yang saya
rekomendasikan.**

**Tidak saya usulkan** (dan alasannya):

| Komponen | Kenapa tidak |
|---|---|
| `select` | Native `<select>` lebih baik di mobile & kiosk sentuh. Dipakai ~6×, semuanya berfungsi. |
| `toast`/`sonner` | `shared/toast.tsx` sudah bekerja. |
| `form` + `react-hook-form` + `zod` | Tiga dependency baru untuk form yang sudah jalan. Over-engineering. |
| `dropdown-menu` | `@radix-ui/react-dropdown-menu` terpasang tapi tidak ada UI yang membutuhkannya. Justru kandidat **dihapus**. |
| `sheet` | Drawer mobile admin bisa pakai `dialog` yang sudah ada. |

---

## 4. Rencana per halaman

Prioritas mengikuti audit: **T** = Tinggi, **S** = Sedang, **R** = Rendah.

### Fase 0 -Token (tidak menyentuh halaman)

| # | Perubahan | File | Prioritas |
|---|---|---|---|
| 0.1 | Tambah `--radius-*` dan `--shadow-*` ke `@theme` | `globals.css` | T |
| 0.2 | Definisikan `.custom-scrollbar` **atau** hapus 2 pemakaiannya | `globals.css` + `species-detail-client.tsx` | S |
| 0.3 | Ganti `prefers-reduced-motion` global `0.01ms !important` dengan alternatif yang mempertahankan perubahan state | `globals.css` | S |
| 0.4 | Hapus `.iucn-badge` & `.icon-slot*` yang tidak dipakai (setelah `<Badge>` ada) | `globals.css` | R |

**Verifikasi:** `npm run build` + screenshot 3 halaman sebelum/sesudah harus identik.

### Fase 1 -Primitive & helper (tidak menyentuh halaman)

| # | Perubahan | File | Prioritas |
|---|---|---|---|
| 1.1 | Buat `src/components/ui/{button,input,label,dialog}.tsx` dengan `cva` + `cn()` | baru | T |
| 1.2 | Buat `src/components/shared/iucn-badge.tsx` -**satu** peta status, memakai token `--color-kiosk-iucn-*` yang sudah ada | baru | T |
| 1.3 | Pindahkan `slugify()` ke `src/lib/utils.ts` (sekarang duplikat di 2 file) | `lib/utils.ts` | S |

**Verifikasi:** primitive baru belum dipakai siapa pun; build harus tetap hijau.

### Fase 2 -Perbaikan P0 (blocking)

| # | Perubahan | File | Prioritas |
|---|---|---|---|
| 2.1 | `admin/layout.tsx`: `ml-[260px]` → responsif. Mobile = sidebar tersembunyi + tombol hamburger + overlay; desktop = margin mengikuti state collapse (260/72px). Tambah `mx-auto` pada `max-w-[1200px]`. | `admin/layout.tsx`, `admin/sidebar.tsx` | T |
| 2.2 | Ganti `overflow-hidden` → wrapper `overflow-x-auto` pada 2 tabel. Acuan: `admin/posts/page.tsx:139` yang sudah benar. | `admin/konten/page.tsx:81`, `admin/users/page.tsx:121` | T |
| 2.3 | Tambah `relative` pada wrapper `aspect-[2/1]` agar `<PublicImage fill>` punya parent terposisi -**bug layout nyata** | `(public)/edukasi/[slug]/page.tsx:27` | T |
| 2.4 | 52 `<label htmlFor>` + `id` pada input pasangannya, lewat `<Label>`/`<Input>` baru | semua form admin + `login` | T |
| 2.5 | Navbar publik: tambah menu mobile. Pakai `<Dialog>` yang sudah ada, bukan library baru. | `components/landing/navbar.tsx` | T |

### Fase 3 -Konsolidasi komponen

| # | Perubahan | File | Prioritas |
|---|---|---|---|
| 3.1 | Ganti 5 peta IUCN dengan `<IucnBadge>`. Hapus 29 hex badge. **Catatan:** 2 dari 5 salinan ada di `src/app/kiosk/` -lihat §6, butuh keputusan Anda. | `featured-species.tsx`, `catalog-client.tsx`, `species-detail-client.tsx`, `admin/posts/page.tsx` | T |
| 3.2 | 33 input → `<Input>` | semua form | T |
| 3.3 | ~40 tombol → `<Button>` | seluruh app | S |
| 3.4 | 2 modal admin hand-rolled → `<Dialog>` (Radix). Dapat focus trap, Escape, scroll lock, `aria-modal` gratis. | `admin/media:180`, `admin/users:197` | T |
| 3.5 | `/login`: 21 hex → token. **Sekalian keputusan: apakah hijau `#059669` dipertahankan sebagai warna admin, atau diganti oranye brand?** Saya sarankan oranye. Perlu jawaban Anda. | `(public)/login/page.tsx` | T |
| 3.6 | Keluarkan `/login` dari route group `(public)` agar tidak dapat `<Navbar>` | pindah ke `src/app/login/` | S |
| 3.7 | `aria-pressed` pada pill filter, `aria-current` pada nav admin, `aria-label` pada tombol ikon, `role="alert"` pada error login | katalog, edukasi, sidebar, login | T |
| 3.8 | Nama aksesibel untuk tombol thumbnail galeri (sekarang `<img alt="">` saja) | `species-detail-client.tsx:55-70` | T |
| 3.9 | Tab deskripsi/ekologi → `<Tabs>` (hanya jika #8 disetujui; kalau tidak, tambah ARIA manual) | `species-detail-client.tsx:101` | S |

### Fase 4 -Tipografi & konten CMS

| # | Perubahan | File | Prioritas |
|---|---|---|---|
| 4.1 | Tambah `prose` pada HTML dari CMS. **Ini membuat `@tailwindcss/typography` akhirnya berguna** -sekarang halaman yang diisi editor tampil tanpa gaya sama sekali. | `(public)/tentang:19`, `(public)/kunjungi:19` | T |
| 4.2 | Render isi artikel sebagai HTML ber-`prose`, bukan `whitespace-pre-line`. Editor menulis rich text di TipTap; sekarang formatnya dibuang. | `(public)/edukasi/[slug]:52` | T |
| 4.3 | `FAMILIES` di katalog: turunkan dari data, jangan hardcode. Acuan: `edukasi-client.tsx:16` sudah benar. Sekarang spesies Lycaenidae tidak bisa difilter. | `catalog-client.tsx:9` | T |
| 4.4 | Pindahkan `<Footer>` ke `(public)/layout.tsx` -6 halaman sekarang tanpa footer | `(public)/layout.tsx`, `(public)/page.tsx` | T |

### Fase 5 -Layout & pembersihan

| # | Perubahan | File | Prioritas |
|---|---|---|---|
| 5.1 | Hapus `px-4` pada section yang anaknya `.page-container`/`.content-narrow` (padding ganda) | 21 file | S |
| 5.2 | Perbaiki `border-2 border-white bg-white` (border tak terlihat) | `explore-themes.tsx:62` | S |
| 5.3 | Hapus `max-w-4xl mx-auto` yang melawan `.page-container` | `kontak/page.tsx:22` | S |
| 5.4 | Hapus wrapper flex responsif berisi satu anak (3 tempat) | hero, catalog, edukasi | R |
| 5.5 | Tambah tahap `sm:` pada grid yang lompat 1→3/4 kolom | featured-species, media | S |
| 5.6 | Ganti `max-h-[400px]` dengan tinggi yang mengikuti konten | `species-detail-client.tsx:118` | S |
| 5.7 | Naikkan target sentuh publik/admin ke ≥44px (WCAG 2.5.5) | pill filter, tombol ikon | S |
| 5.8 | 11 `<img>` mentah → `PublicImage`/`next/image` | admin + `species-detail-client` | S |
| 5.9 | Ganti 4 `text-[#4ADE80]` dengan token | tentang, kunjungi, kontak, stats-bar | S |
| 5.10 | Hapus `stats-bar.tsx` (kode mati, 0 importir) | hapus file | R |
| 5.11 | Hapus `!text-white` dari sidebar setelah `cn()` dipakai | `sidebar.tsx:95` | S |
| 5.12 | Hapus `border-l-4` side-tab (satu-satunya temuan detektor) | `edukasi/[slug]:46` | S |
| 5.13 | Hapus `@radix-ui/react-dropdown-menu` dari `package.json` jika tetap tak terpakai | `package.json` | R |
| 5.14 | Pindahkan kontak (alamat/telepon/email) ke tabel `settings` -sekarang hardcoded di 2 tempat | kontak, footer | R |

**Satu temuan taste-skill yang saya teruskan apa adanya:** section gelap
(`bg-section-dark`, `#431407`) di tengah halaman krem pada `/tentang`,
`/kunjungi`, dan `/kontak`. Taste-skill menyebut pola ini "terlihat seperti
copy-paste accident". Saya setuju itu titik paling lemah secara visual di
website publik. Tapi memperbaikinya = keputusan desain, bukan perbaikan bug, dan
Anda belum memintanya. **Saya angkat, tidak saya masukkan ke rencana.** Kalau
Anda mau, itu pekerjaan terpisah.

---

## 5. Urutan pengerjaan

```
Fase 0  Token                    ~1 sesi   0 halaman berubah   build harus identik
Fase 1  Primitive + helper       ~1 sesi   0 halaman berubah   build harus hijau
        └── GATE: Anda setujui daftar §3 dulu
Fase 2  P0 blocking              ~2 sesi   admin, navbar, edukasi/[slug], semua form
Fase 3  Konsolidasi komponen     ~2 sesi   seluruh app
Fase 4  Tipografi & konten CMS   ~1 sesi   tentang, kunjungi, edukasi/[slug], katalog
Fase 5  Layout & pembersihan     ~1 sesi   tersebar
```

**Kenapa urutan ini.** Fase 2 (P0) sengaja **setelah** Fase 1, bukan sebelum:
temuan 2.4 adalah "52 label tanpa `htmlFor`", dan cara termurah memperbaikinya
adalah lewat `<Label>`/`<Input>` yang baru -bukan menyunting 52 tempat dua kali.
Satu-satunya P0 yang tidak butuh primitive (2.1, 2.2, 2.3) bisa didahulukan
kalau Anda ingin admin mobile jalan secepatnya; bilang saja.

**Gerbang verifikasi tiap fase:** `npm run lint` + `npm run build`, lalu
screenshot Playwright pada 375 / 768 / 1440 px untuk halaman yang disentuh.
Fase 0 dan 1 harus **nol perubahan visual** -itu yang membuktikan tokenisasi
benar.

---

## 6. Batas dengan TUGAS 2 (`/screen`)

Ada satu bentrokan yang perlu Anda putuskan, dan saya tidak akan menebak.

**Temuan audit paling penting untuk keluhan Anda** -`h-screen` (`100vh`) di
`KioskShell.tsx:82,98` adalah akar penyebab "tampilan terpotong di bagian bawah"
di perangkat kiosk Android, karena `100vh` di sana adalah *large viewport* dan
tidak menyusut untuk UI browser. Perbaikannya satu kata: `h-dvh`.

**Tapi TUGAS 2 melarang menyentuh file `/kiosk`.** Jadi:

| Item | Rencana |
|---|---|
| `/screen` | Dapat shell sendiri (`ScreenShell` + top/bottom bar tipis) yang memakai `h-dvh` sejak awal. **Ini rencana default saya.** |
| `/kiosk` | Tetap `h-screen`, tetap terpotong. Tidak disentuh, sesuai instruksi Anda. |
| 2 peta IUCN di `kiosk/` (temuan 3.1) | **Tidak** dikonsolidasikan, karena ada di `src/app/kiosk/`. Konsolidasi berhenti di 3 salinan non-kiosk. |
| Temuan kiosk lain (tokens.ts duplikat, komentar scrollbar, `TopBar` props mati) | Tidak dikerjakan. Dicatat di audit saja. |

**Pertanyaan:** apakah `/kiosk` boleh menerima perbaikan satu kata `h-screen` →
`h-dvh`, atau benar-benar nol perubahan? Kalau nol, `/kiosk` akan tetap punya bug
yang `/screen` sudah tidak punya -dan itu wajar sebagai masa transisi, tapi saya
ingin Anda tahu, bukan menemukannya nanti.

**Yang akan dipakai ulang `/screen` tanpa modifikasi** (sesuai instruksi "pakai
ulang, jangan duplikasi logika"): `useKioskNavigation`, `kioskReducer`,
`useIdleTimer`, `ScreenRouter`, seluruh 11 file `screens/`, `LanguageProvider`,
`content/*`, `kiosk-theme/*`, `SpeciesDetailModal`, `SurveyFloatButton`,
`AmbientParticles`, `KioskOrientationGuard`. Yang **baru** hanya shell + dua bar
tipis -tiga file.

---

## 7. Yang saya butuhkan dari Anda

Enam keputusan. Semuanya bisa dijawab singkat.

1. **Primitive shadcn** -pasang 4 (`button`, `input`, `label`, `dialog` -nol
   dependency baru, saran saya), 8 (tambah `badge`, `table`, `card`, `tabs` -
   `tabs` butuh `@radix-ui/react-tabs`), atau tidak sama sekali?
2. **Alias token `teal`** -opsi A (hapus alias, ganti 11 pemakaian ke
   `orange-500`), B, atau C? Saran: A.
3. **Satukan kosakata token?** Publik (`bg-bg`/`text-fg`) vs `kiosk-*`. Kalau ya,
   pertahankan prefiks `kiosk-` atau rename jadi `brand-*`? Nol perubahan visual,
   tapi menyentuh banyak file.
4. **Warna `/login`** -hijau `#059669` yang ada sekarang dipertahankan sebagai
   warna khas panel admin, atau diganti oranye brand? Saran: oranye.
5. **`/kiosk` boleh dapat perbaikan 1 kata `h-screen` → `h-dvh`?** Atau benar-benar
   nol perubahan (§6)?
6. **Mulai dari fase mana?** Default saya Fase 0 → 1 → 2 berurutan. Kalau admin
   mobile urgen, 2.1–2.3 bisa didahulukan.

Setelah ini dijawab, saya siap lanjut ke TUGAS 2 -dan untuk itu saya masih butuh
jawaban resolusi + orientasi perangkat kiosk (ada dugaan dari SRS, tapi saya
konfirmasi dulu, sesuai instruksi Anda di `prompt.txt` baris 48).
