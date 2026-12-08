# Pakej PWA Kalkulator Faraid

Pakej ini menjadikan Kalkulator Faraid sebuah web app (PWA) yang boleh dipasang di telefon dan digunakan tanpa internet. Ia juga sedia untuk dibungkus sebagai app Android menggunakan PWABuilder.

## Isi pakej

| Fail / folder | Fungsi |
|---|---|
| `index.html` | Kalkulator faraid (fon disimpan sendiri, tiada sambungan pihak ketiga) |
| `manifest.json` | Nama app, warna dan ikon |
| `sw.js` | Service worker supaya app berfungsi tanpa internet |
| `dasar-privasi.html` | Dasar privasi (wajib untuk Play Store) |
| `icons/` | Ikon 192px, 512px, maskable 512px, ikon Apple dan favicon |
| `fonts/` | Fon Reem Kufi dan Plus Jakarta Sans beserta lesennya (SIL OFL) |
| `lib/` | Pustaka jsPDF untuk menjana laporan PDF tanpa internet, beserta lesennya (MIT) |
| `.well-known/assetlinks.json` | Templat untuk memautkan app Android dengan laman ini |
| `.nojekyll` | Fail kosong supaya GitHub Pages menyiarkan folder `.well-known` |

---

## Langkah A: Ubah satu perkara dahulu

Buka `dasar-privasi.html` dan tukar `emel-anda@contoh.com` (ada di 2 tempat) kepada emel anda sendiri. Google mewajibkan alamat hubungan dalam dasar privasi.

## Langkah B: Hos percuma di GitHub Pages

1. Daftar akaun di **github.com**. Nama pengguna anda akan menjadi alamat web, contohnya `terra-faraid`.
2. Klik **New repository**. Namakan repo itu tepat seperti ini: `namapengguna.github.io` (contohnya `terra-faraid.github.io`). Pilih **Public**, kemudian **Create repository**.
   > Nama ini penting. Fail `assetlinks.json` mesti berada di akar domain, dan hanya repo bernama begini yang memberikannya.
3. Klik **uploading an existing file**. Seret semua fail dan folder **kecuali** `.well-known` dan `.nojekyll` (fail yang bermula dengan titik biasanya tidak dimuat naik melalui pelayar). Klik **Commit changes**.
4. Cipta dua fail bertitik secara manual: **Add file → Create new file**.
   - Nama: `.nojekyll`, biarkan kosong, kemudian **Commit**.
   - Nama: `.well-known/assetlinks.json` (taip garis miring untuk mencipta folder). Tampal isi templat dahulu, kemudian **Commit**. Isi sebenar akan diganti pada Langkah D.
5. Pergi ke **Settings → Pages**. Pada *Source*, pilih **Deploy from a branch**, branch **main**, folder **/ (root)**, kemudian **Save**.
6. Tunggu 1–2 minit. Laman anda kini ada di `https://namapengguna.github.io/`.

## Langkah C: Uji di telefon

1. Buka alamat itu dalam **Chrome** di telefon Android.
2. Tekan menu ⋮ dan pilih **Pasang app** (atau **Tambah ke skrin utama**).
3. Buka app dari skrin utama, kemudian hidupkan **mod kapal terbang** dan buka sekali lagi. App mesti masih berfungsi.

## Langkah D: Jana app Android dengan PWABuilder

1. Buka **pwabuilder.com** dan masukkan alamat laman anda. Klik **Start**.
2. Semak laporannya. Manifest, service worker dan ikon sepatutnya semuanya lulus.
3. Klik **Package for stores → Android → Generate Package**. Isi:
   - **Package ID**: contohnya `io.github.namapengguna.faraid`. ID ini kekal selamanya, jadi pilih dengan teliti.
   - **App name**: `Kalkulator Faraid`
   - **Signing key**: pilih **Create new**, isi nama dan kata laluan anda.
4. Muat turun fail zip. Di dalamnya ada:
   - `.aab`: fail yang dimuat naik ke Play Console
   - `signing.keystore` dan `signing-key-info.txt`: **simpan di dua tempat selamat** (contohnya Google Drive dan pendrive). Jika hilang, app tidak boleh dikemas kini lagi.
   - `assetlinks.json`: sudah lengkap dengan Package ID dan cap jari (SHA-256) kunci anda
5. Di GitHub, buka `.well-known/assetlinks.json`, klik ikon pensel ✏️, gantikan seluruh isinya dengan `assetlinks.json` daripada PWABuilder, kemudian **Commit**.

## Langkah E: Selepas muat naik ke Play Console (penting)

Google akan menandatangani semula app anda (*Play App Signing*). Jadi:

1. Di Play Console, buka **Test and release → App integrity → App signing**.
2. Salin **SHA-256 certificate fingerprint** bagi *App signing key*.
3. Tambahkannya ke senarai `sha256_cert_fingerprints` dalam `.well-known/assetlinks.json` di GitHub, bersebelahan cap jari PWABuilder. Pisahkan dengan koma.

Jika langkah ini terlepas, app di Play Store akan memaparkan bar alamat di bahagian atas skrin.

Alamat dasar privasi untuk diisi dalam Play Console ialah `https://namapengguna.github.io/dasar-privasi.html`.

---

## Mengemas kini kalkulator kemudian

1. Ubah fail di GitHub.
2. Dalam `sw.js`, naikkan versi: `faraid-v1` → `faraid-v2`.
3. Commit. Pengguna app akan mendapat versi baharu secara automatik apabila telefon mereka bersambung ke internet. Tidak perlu memuat naik semula ke Play Store, kecuali jika anda mengubah nama, ikon atau Package ID.
