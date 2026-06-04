# Jabalo Escape

Website Tour & Travel premium siap deploy untuk bisnis nyata. Proyek ini dibuat dengan HTML, CSS, JavaScript, Decap CMS, Netlify Identity, Git Gateway, dan file JSON. Admin dapat mengubah konten, paket tour, destinasi, galeri, logo, kontak, dan SEO tanpa coding.

> Fokus utama panduan ini adalah Netlify karena paling mudah untuk admin awam. Website tetap bisa dipasang di GitHub Pages atau Vercel, tetapi CMS paling nyaman digunakan melalui Netlify.

## Isi Proyek

```
.
├── admin/
│   ├── index.html
│   └── config.yml
├── assets/
│   ├── css/styles.css
│   ├── js/app.js
│   └── images/uploads/
├── content/
│   ├── home.json
│   ├── about.json
│   ├── contact.json
│   ├── seo.json
│   ├── settings.json
│   ├── tours/
│   ├── destinations/
│   ├── gallery/
│   └── generated/
├── scripts/build-content.js
├── index.html
├── netlify.toml
├── vercel.json
├── robots.txt
├── sitemap.xml
└── package.json
```

## Fitur Utama

- Website luxury travel agency dengan warna Midnight Navy, Gold Luxury, dan White.
- Beranda dengan hero fullscreen yang bisa diganti dari CMS.
- Paket tour bisa ditambah, diedit, dan dihapus dari CMS.
- Destinasi bisa ditambah, diedit, dan dihapus dari CMS.
- Galeri masonry dengan lightbox dan lazy loading.
- Tentang Kami, Kontak, SEO, logo, favicon, footer, dan social media bisa diedit dari CMS.
- Modal detail paket dengan background blur.
- Tombol Booking otomatis membuka WhatsApp dengan pesan paket.
- Floating WhatsApp button.
- Loading screen, smooth scroll, responsive menu, scroll animation, hover effects, dan scroll-to-top.
- Meta SEO, Open Graph, Twitter Card, canonical URL, robots.txt, sitemap.xml, dan JSON-LD.
- Form kontak Netlify Forms.
- Tidak ada tombol admin di frontend.

## Cara Kerja CMS

Admin membuka:

```
https://nama-website.netlify.app/admin
```

Setelah login, Decap CMS akan menyimpan perubahan ke GitHub Repository melalui Git Gateway. Netlify lalu otomatis melakukan deploy ulang. Hasilnya, perubahan tampil permanen di website.

Alur sederhananya:

1. Admin login ke `/admin`.
2. Admin mengubah konten atau upload gambar.
3. Admin menekan Publish.
4. Perubahan tersimpan ke GitHub Repository.
5. Netlify deploy otomatis.
6. Website publik ikut berubah.

## Screenshot Placeholder

Gunakan bagian ini saat membuat dokumentasi internal atau training admin.

```
[SCREENSHOT PLACEHOLDER 1]
Ambil gambar halaman depan website setelah berhasil deploy.
Tampilkan hero, menu, dan tombol View Packages.
```

```
[SCREENSHOT PLACEHOLDER 2]
Ambil gambar halaman login Netlify Identity.
Tampilkan posisi kolom email dan password.
```

```
[SCREENSHOT PLACEHOLDER 3]
Ambil gambar dashboard Decap CMS.
Tampilkan menu Homepage, Paket Tour, Destinasi, Galeri, Halaman, SEO, dan Settings.
```

```
[SCREENSHOT PLACEHOLDER 4]
Ambil gambar halaman edit Paket Tour.
Tampilkan field nama paket, harga, durasi, thumbnail, galeri, fasilitas, itinerary, dan featured.
```

```
[SCREENSHOT PLACEHOLDER 5]
Ambil gambar menu Netlify Identity dan Git Gateway.
Tampilkan bagian yang harus diaktifkan.
```

## Menjalankan Website di Komputer

Website ini membutuhkan server lokal kecil agar file JSON dapat dibaca oleh browser.

Langkah sederhana:

1. Buka folder proyek.
2. Jalankan build konten:

```
npm run build
```

3. Jalankan server lokal:

```
python -m http.server 4174
```

4. Buka alamat yang muncul, biasanya:

```
http://localhost:4174
```

Jika hanya membuka `index.html` langsung dengan double click, beberapa browser dapat memblokir pembacaan file JSON. Itu normal. Gunakan server lokal atau deploy ke hosting.

## Panduan Deployment Super Detail

### Bagian 1: Membuat Akun GitHub

1. Buka `https://github.com`.
2. Klik Sign up.
3. Masukkan email aktif.
4. Buat password.
5. Buat username.
6. Ikuti proses verifikasi dari GitHub.
7. Buka email, lalu klik link verifikasi jika diminta.

Catatan: GitHub adalah tempat menyimpan source code website. Admin tidak perlu mengerti coding untuk menggunakan CMS, tetapi repository tetap dibutuhkan agar perubahan tersimpan permanen.

### Bagian 2: Membuat Repository GitHub

1. Login ke GitHub.
2. Klik tombol `+` di kanan atas.
3. Pilih `New repository`.
4. Isi nama repository, contoh:

```
jabalo-escape
```

5. Pilih `Public` atau `Private`.
6. Jangan centang template apa pun.
7. Klik `Create repository`.

### Bagian 3: Upload Source Code

Cara paling mudah untuk pemula:

1. Buka repository yang baru dibuat.
2. Klik `uploading an existing file`.
3. Drag semua isi folder proyek ini ke halaman upload.
4. Pastikan file seperti `index.html`, `netlify.toml`, `admin/config.yml`, dan folder `content` ikut masuk.
5. Tunggu proses upload selesai.
6. Di bagian bawah, isi pesan commit:

```
Upload website Jabalo Escape
```

7. Klik `Commit changes`.

### Bagian 4: Membuat Akun Netlify

1. Buka `https://www.netlify.com`.
2. Klik Sign up.
3. Pilih login dengan GitHub agar lebih mudah.
4. Izinkan Netlify mengakses GitHub.
5. Masuk ke dashboard Netlify.

### Bagian 5: Menghubungkan GitHub ke Netlify

1. Di dashboard Netlify, klik `Add new site`.
2. Pilih `Import an existing project`.
3. Pilih GitHub.
4. Pilih repository `jabalo-escape`.
5. Jika repository tidak terlihat, klik konfigurasi akses GitHub dan izinkan Netlify membaca repository tersebut.

### Bagian 6: Deploy Website

Netlify biasanya membaca `netlify.toml` otomatis.

Pastikan pengaturan seperti ini:

```
Build command: npm run build
Publish directory: .
```

Lalu klik `Deploy`.

Tunggu sampai status menjadi `Published`. Setelah itu website bisa dibuka dari domain Netlify.

### Bagian 7: Mengaktifkan Domain Gratis Netlify

1. Buka site di Netlify.
2. Masuk ke `Site configuration`.
3. Buka `Domain management`.
4. Netlify memberi domain gratis seperti:

```
nama-random.netlify.app
```

5. Klik `Options` atau `Edit site name` untuk mengganti nama.
6. Contoh:

```
jabalo-escape.netlify.app
```

7. Simpan.

Setelah domain berubah, buka `content/seo.json` lewat CMS atau repository dan ubah `canonical_url` agar sesuai domain baru. Jalankan deploy ulang.

### Bagian 8: Menghubungkan Domain Custom

1. Beli domain dari penyedia domain, misalnya Niagahoster, Rumahweb, Cloudflare, Namecheap, atau penyedia lain.
2. Di Netlify, buka `Domain management`.
3. Klik `Add custom domain`.
4. Masukkan domain, contoh:

```
jabaloescape.com
```

5. Ikuti instruksi DNS dari Netlify.
6. Biasanya Netlify meminta mengganti nameserver atau menambahkan DNS record.
7. Tunggu propagasi DNS. Proses ini bisa beberapa menit sampai 24 jam.
8. Setelah aktif, Netlify otomatis menyediakan SSL HTTPS.

## Mengaktifkan CMS di Netlify

CMS membutuhkan Netlify Identity dan Git Gateway.

### 1. Aktifkan Netlify Identity

1. Buka dashboard site di Netlify.
2. Masuk ke `Site configuration`.
3. Cari menu `Identity`.
4. Klik `Enable Identity`.
5. Setelah aktif, buka pengaturan Identity.

### 2. Atur Registrasi Admin

Untuk keamanan, gunakan invite only.

1. Masuk ke `Identity`.
2. Buka `Registration preferences`.
3. Pilih `Invite only`.
4. Simpan.

### 3. Undang Admin

1. Masuk ke menu `Identity`.
2. Klik `Invite users`.
3. Masukkan email admin.
4. Klik kirim undangan.
5. Admin membuka email undangan.
6. Admin membuat password.

### 4. Aktifkan Git Gateway

1. Masuk ke `Site configuration`.
2. Buka `Identity`.
3. Cari bagian `Services`.
4. Aktifkan `Git Gateway`.
5. Jika diminta, hubungkan ke repository GitHub.
6. Simpan.

Setelah ini CMS bisa digunakan di:

```
https://nama-website.netlify.app/admin
```

## Panduan CMS Super Detail

### Login CMS

1. Buka alamat website.
2. Tambahkan `/admin` di belakang domain.
3. Contoh:

```
https://jabalo-escape.netlify.app/admin
```

4. Masukkan email dan password admin.
5. Klik Login.

Jika baru pertama kali, gunakan link undangan dari email Netlify Identity.

### Mengubah Homepage

1. Login ke CMS.
2. Klik menu `Homepage`.
3. Klik `Konten Beranda`.
4. Ubah field yang dibutuhkan.
5. Klik `Save`.
6. Klik `Publish`.

### Mengubah Hero Banner

1. Buka `Homepage`.
2. Klik field `Hero Background`.
3. Pilih gambar dari Media Library atau upload gambar baru.
4. Simpan dan publish.

Saran ukuran gambar hero: minimal 1920 x 1080 piksel.

### Mengubah Headline

1. Buka `Homepage`.
2. Ubah field `Headline`.
3. Simpan.
4. Publish.

### Mengubah Subheadline

1. Buka `Homepage`.
2. Ubah field `Subheadline`.
3. Simpan.
4. Publish.

### Mengubah Logo

1. Buka menu `Settings`.
2. Klik `Pengaturan Website`.
3. Ubah field `Logo`.
4. Upload atau pilih gambar logo.
5. Simpan dan publish.

Saran format logo: PNG transparan.

### Mengubah Favicon

1. Buka menu `Settings`.
2. Klik `Pengaturan Website`.
3. Ubah field `Favicon`.
4. Upload gambar ikon.
5. Simpan dan publish.

Saran ukuran favicon: 512 x 512 piksel PNG.

### Mengubah Paket Tour

1. Buka menu `Paket Tour`.
2. Pilih paket yang ingin diubah.
3. Edit nama, harga, durasi, gambar, deskripsi, fasilitas, itinerary, atau status featured.
4. Klik `Save`.
5. Klik `Publish`.

### Menambah Paket Baru

1. Buka menu `Paket Tour`.
2. Klik `New Paket Tour`.
3. Isi semua field penting:
   - Nama Paket
   - Harga
   - Durasi
   - Thumbnail
   - Galeri
   - Deskripsi Singkat
   - Deskripsi Lengkap
   - Fasilitas
   - Itinerary
   - Featured Tour
4. Klik `Save`.
5. Klik `Publish`.

Jika `Featured Tour` aktif, paket dapat muncul di bagian Featured Tours.

### Menghapus Paket

1. Buka menu `Paket Tour`.
2. Pilih paket.
3. Klik tombol delete atau menu hapus.
4. Konfirmasi penghapusan.
5. Publish perubahan.

### Menambah Destinasi

1. Buka menu `Destinasi`.
2. Klik `New Destinasi`.
3. Isi nama destinasi, thumbnail, deskripsi, dan link Google Maps.
4. Simpan.
5. Publish.

### Menambah Galeri

1. Buka menu `Galeri`.
2. Klik `New Foto Galeri`.
3. Isi judul.
4. Upload gambar.
5. Isi alt text.
6. Isi kategori jika perlu.
7. Simpan dan publish.

### Upload Gambar

1. Saat memilih field gambar, klik `Choose an image`.
2. Klik `Upload`.
3. Pilih file dari komputer.
4. Tunggu upload selesai.
5. Pilih gambar tersebut.
6. Simpan dan publish.

Semua gambar akan tersimpan di:

```
assets/images/uploads
```

Gambar juga tersimpan permanen di GitHub Repository.

### Mengganti Gambar

1. Buka konten yang memiliki gambar.
2. Klik gambar lama.
3. Pilih gambar lain dari Media Library atau upload gambar baru.
4. Simpan.
5. Publish.

### Mengubah Nomor WhatsApp

1. Buka menu `Halaman`.
2. Pilih `Kontak`.
3. Ubah field `Nomor WhatsApp`.
4. Gunakan format internasional tanpa tanda plus.
5. Contoh:

```
6281234567890
```

6. Simpan dan publish.

### Mengubah Instagram, Facebook, dan TikTok

1. Buka menu `Halaman`.
2. Pilih `Kontak`.
3. Ubah link social media.
4. Simpan dan publish.

Anda juga bisa mengubah social media di menu `Settings` jika ingin data footer dan pengaturan umum ikut rapi.

### Mengubah SEO

1. Buka menu `SEO`.
2. Klik `Pengaturan SEO`.
3. Ubah Meta Title, Meta Description, Canonical URL, Open Graph Image, Twitter Card, dan Keywords.
4. Simpan.
5. Publish.

Saran:

- Meta Title sebaiknya kurang dari 60 karakter.
- Meta Description sebaiknya sekitar 120 sampai 160 karakter.
- Open Graph Image sebaiknya 1200 x 630 piksel.

### Publish Perubahan

Jika editorial workflow aktif:

1. Klik `Save`.
2. Buka tab status atau workflow.
3. Pilih item yang sudah diedit.
4. Klik `Publish`.

Setelah publish, Netlify akan deploy otomatis. Tunggu beberapa menit.

### Rollback Perubahan

Cara paling mudah:

1. Buka GitHub Repository.
2. Masuk ke tab `Commits`.
3. Cari perubahan yang ingin dikembalikan.
4. Buka commit tersebut.
5. Gunakan fitur revert dari GitHub jika tersedia, atau minta bantuan teknis untuk mengembalikan commit.
6. Setelah revert, Netlify akan deploy ulang.

Untuk admin awam, disarankan minta bantuan orang teknis saat rollback agar tidak salah menghapus perubahan lain.

## Troubleshooting

### Tidak Bisa Login CMS

1. Pastikan alamat benar: `/admin`.
2. Pastikan email admin sudah diundang di Netlify Identity.
3. Cek email undangan, termasuk folder spam.
4. Reset password dari jendela login.
5. Pastikan Netlify Identity sudah aktif.

### Netlify Identity Tidak Muncul

1. Pastikan website dibuka dari domain Netlify atau domain custom yang terhubung ke Netlify.
2. Pastikan file `admin/index.html` ada.
3. Pastikan koneksi internet stabil.
4. Buka Netlify dashboard dan pastikan Identity aktif.
5. Coba refresh halaman `/admin`.

### Upload Gambar Gagal

1. Pastikan Git Gateway aktif.
2. Pastikan admin sudah login.
3. Coba file gambar yang lebih kecil.
4. Gunakan format JPG, PNG, atau WebP.
5. Cek apakah repository masih terhubung ke Netlify.
6. Coba logout lalu login kembali.

### Website Tidak Update

1. Setelah publish, tunggu 1 sampai 5 menit.
2. Buka Netlify dashboard.
3. Cek menu `Deploys`.
4. Pastikan deploy terbaru statusnya `Published`.
5. Refresh browser dengan hard refresh.
6. Jika masih belum berubah, cek apakah perubahan benar-benar sudah dipublish, bukan hanya disimpan sebagai draft.

### Gambar Tidak Muncul

1. Pastikan gambar sudah terupload ke `assets/images/uploads`.
2. Pastikan gambar dipilih di CMS, bukan hanya diupload.
3. Publish perubahan.
4. Cek nama file. Hindari nama file dengan karakter aneh.
5. Gunakan nama seperti `bali-tour.jpg`, bukan nama yang terlalu panjang atau penuh simbol.

### Git Gateway Error

1. Buka Netlify dashboard.
2. Pastikan Identity aktif.
3. Pastikan Git Gateway aktif.
4. Pastikan Netlify masih terhubung ke GitHub Repository.
5. Logout dari CMS lalu login kembali.
6. Jika masih error, matikan Git Gateway lalu aktifkan kembali.

### Publish Gagal

1. Cek apakah semua field wajib sudah diisi.
2. Pastikan koneksi internet stabil.
3. Coba publish ulang.
4. Cek Netlify Identity dan Git Gateway.
5. Cek GitHub apakah repository masih bisa diakses.

### Repository Tidak Terhubung

1. Buka Netlify dashboard.
2. Buka pengaturan site.
3. Cek bagian repository.
4. Jika repository berubah nama atau dipindah, hubungkan ulang dari Netlify.
5. Pastikan akun GitHub yang dipakai memiliki akses ke repository.

### Deploy Gagal

1. Buka Netlify dashboard.
2. Masuk ke menu `Deploys`.
3. Klik deploy yang gagal.
4. Lihat log error.
5. Pastikan build command:

```
npm run build
```

6. Pastikan publish directory:

```
.
```

7. Pastikan file JSON tidak rusak. Kesalahan kecil seperti koma berlebih dapat membuat build gagal.

### Domain Tidak Aktif

1. Cek pengaturan DNS di penyedia domain.
2. Pastikan nameserver atau DNS record sesuai instruksi Netlify.
3. Tunggu propagasi DNS.
4. Cek menu Domain management di Netlify.
5. Pastikan SSL sudah aktif.
6. Jika domain baru saja dipasang, tunggu beberapa jam.

## Catatan untuk Netlify Forms

Form kontak sudah memakai atribut Netlify Forms. Setelah deploy, kiriman form bisa dilihat di dashboard Netlify pada bagian Forms.

Jika form belum muncul:

1. Pastikan website sudah deploy di Netlify.
2. Buka halaman kontak.
3. Kirim satu pesan percobaan.
4. Cek dashboard Netlify bagian Forms.

## Deploy ke GitHub Pages

Repository ini memiliki workflow `.github/workflows/pages.yml`.

Langkah ringkas:

1. Upload proyek ke GitHub.
2. Buka repository.
3. Masuk ke `Settings`.
4. Pilih `Pages`.
5. Pada source, pilih GitHub Actions.
6. Jalankan workflow atau push ke branch main.

Catatan penting: Decap CMS dengan Netlify Identity dan Git Gateway tetap paling cocok dijalankan lewat Netlify. GitHub Pages bisa menampilkan website, tetapi CMS tidak akan senyaman konfigurasi Netlify.

## Deploy ke Vercel

1. Buka `https://vercel.com`.
2. Login dengan GitHub.
3. Import repository.
4. Vercel akan membaca `vercel.json`.
5. Pastikan build command:

```
npm run build
```

6. Pastikan output directory:

```
.
```

7. Deploy.

Catatan: CMS tetap direkomendasikan melalui Netlify karena fitur Identity dan Git Gateway sudah disiapkan untuk admin awam.

## Quality Check

Sebelum digunakan untuk bisnis, lakukan cek berikut:

- Buka website di desktop dan mobile.
- Klik semua menu navigasi.
- Klik View Packages.
- Klik Detail pada paket tour.
- Klik Booking dan pastikan WhatsApp terbuka.
- Klik gambar galeri dan pastikan lightbox terbuka.
- Tes form kontak.
- Login ke `/admin`.
- Edit headline homepage.
- Upload gambar baru.
- Publish perubahan.
- Tunggu Netlify deploy.
- Pastikan perubahan muncul di website.

## Mengganti Domain di File SEO

Jika domain sudah berubah dari `jabalo-escape.netlify.app` menjadi domain bisnis, ubah:

```
content/seo.json
```

Field:

```
canonical_url
```

Contoh:

```
https://jabaloescape.com/
```

Setelah publish, sitemap dan robots akan diperbarui saat build.

## Tips Agar Website Tetap Cepat

- Gunakan gambar JPG/WebP yang sudah dikompres.
- Hindari upload gambar terlalu besar.
- Untuk hero, ukuran ideal 1920 x 1080 piksel.
- Untuk thumbnail paket, ukuran ideal 1200 x 800 piksel.
- Gunakan judul singkat agar tampilan mobile tetap rapi.

## Bantuan Teknis Minimum

Admin awam hanya perlu menggunakan CMS. Bantuan teknis biasanya hanya dibutuhkan saat:

- Setup awal Netlify Identity.
- Menghubungkan domain custom.
- Rollback perubahan GitHub.
- Memperbaiki file JSON yang rusak.

Setelah setup selesai, pengelolaan harian bisa dilakukan dari `/admin`.
