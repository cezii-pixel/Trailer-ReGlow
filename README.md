# ReGlow Trailer — Remotion project

Trailer video untuk ReGlow (motion graphics / animation / video editor untuk Android),
dibangun dengan [Remotion](https://www.remotion.dev/) dan di-render otomatis via GitHub Actions.

## Spesifikasi

- Durasi: **80 detik** (2400 frame @ 30fps)
- Resolusi: **1080 × 1920** (9:16 vertical, standar trailer app / Reels / TikTok / Shorts)
- Codec: H.264 MP4
- 100% berdasarkan source ReGlow — warna, UI, fitur, sistem tidak ditebak
- Outro: animasi teks **NoN** (brand induk) dengan ikon NoN

## Scene (80 detik)

| Waktu | Scene | Konten |
|-------|-------|--------|
| 0–5s | Intro | ReGlow mark + wordmark + tagline |
| 5–14s | HomeScreen | Project card, import chip (.prt/.xml/.fla), FAB |
| 14–23s | EditorTimeline | Tracks (video/text/audio/layer), keyframe graph, playhead |
| 23–32s | Effects | 251 effects: glow, shake, warp, blur, color, 3D, AI cut-out, captions |
| 32–41s | TextAnimation | Per-character styling, fonts, text effects |
| 41–50s | Audio | Multi-track, voice, FX, captions |
| 50–59s | Export | MP4/MOV/WebM/GIF/PNG, no watermark, progress bar |
| 59–80s | Outro | NoN icon + wordmark + tagline |

## Warna (dari ReGlow source `shared/kotlin/.../ui/theme/Am.kt`)

- Accent (violet): `#B794FF`
- Navy: `#2B2825`
- HomeBg: `#F3F1EE`
- PreviewBg / TimelineBg / Panel: dark editor surfaces
- Semua warna ada di `src/utils/colors.ts`

## Develop locally

```bash
# 1. Masuk ke folder project
cd reglow-trailer

# 2. Install dependensi
npm install

# 3. Preview di browser (http://localhost:3000)
npm start

# 4. Render ke MP4
npm run render
```

Hasil render ada di `out/trailer.mp4`.

## GitHub Actions

Setiap push ke `main` akan merender trailer dan meng-upload sebagai artifact.
Tambahkan secret `GITHUB_TOKEN` (default) jika ingin release otomatis.

## Buat repo privat di GitHub

1. Buka https://github.com/new
2. Pilih **Private**
3. Nama repo: `reglow-trailer` (atau sesuai keinginan)
4. Jangan inisialisasi dengan README / .gitignore / lisensi (folder sudah ada file)
5. Di folder `reglow-trailer` jalankan:

```bash
git init
git add .
git commit -m "Initial: ReGlow Remotion trailer (80s)"
git branch -M main
git remote add origin https://github.com/<username>/reglow-trailer.git
git push -u origin main
```

Setelah push, buka tab **Actions** → **Render ReGlow trailer** → **Run workflow**.

## Lisensi

Asal-usul dari ReGlow (Apache 2.0). Trailer ini adalah materi promosi ReGlow.
