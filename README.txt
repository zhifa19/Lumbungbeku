Lumbung Beku — Website Statis (HTML/CSS/JS)

Fitur:
- Slider produk terlaris (maks. 5)
- Grid produk
- Tambah ke keranjang + quantity control (localStorage)
- Checkout button (demo alert ringkasan)
- Testimoni pelanggan + input testimoni (localStorage)
- Form kritik & saran (disimpan localStorage)
- Bagian kontak & alamat (Jl. apel no 36)
- Skema warna: biru pastel & navy
- Responsif, animasi halus, tanpa library eksternal — cocok untuk GitHub Pages.

Struktur Folder:
/ (root)
  ├─ index.html
  ├─ styles.css
  ├─ app.js
  └─ /assets
       ├─ slide_*.svg
       ├─ prod_*.svg
       └─ map.svg

Cara Deploy ke GitHub Pages:
1) Buat repo baru di GitHub, upload semua file/folder ini ke root.
2) Di Settings » Pages, pilih "Deploy from a branch", branch: main, folder: /root.
3) Simpan. Tunggu URL Pages aktif. Selesai.
