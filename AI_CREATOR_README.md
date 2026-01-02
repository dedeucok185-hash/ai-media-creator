# AI Media Creator

Aplikasi web modern untuk membuat gambar dan video menggunakan kecerdasan buatan (AI).

## Fitur Utama

### 1. **Text-to-Image Generation**
Buat gambar menakjubkan dari deskripsi teks dengan pilihan:
- 5 aspek rasio berbeda (1:1, 4:3, 16:9, 9:16, 2.39:1)
- 5 tingkat kualitas (480p SD hingga 4K UHD)
- Preview real-time
- Download hasil dalam format PNG

### 2. **Text-to-Video Generation**
Buat video dari deskripsi teks dengan fitur:
- Konfigurasi durasi video (3-30 detik)
- Multi-aspek rasio
- Kualitas hingga 4K
- Download dalam format MP4

### 3. **Image-to-Video Merge**
Gabungkan dua gambar menjadi video transisi:
- Upload dua gambar
- Transisi otomatis antar gambar
- Konfigurasi durasi
- Output format MP4

## Pengaturan Output

### Aspek Rasio
- **1:1 (Persegi)** - 1080x1080 - Cocok untuk Instagram, Facebook
- **4:3 (TV)** - 1440x1080 - Format TV klasik
- **16:9 (Widescreen)** - 1920x1080 - Standar YouTube, modern TV
- **9:16 (Vertikal)** - 1080x1920 - Cocok untuk TikTok, Reels, Shorts
- **2.39:1 (Cinemascope)** - 2560x1072 - Format sinema profesional

### Kualitas
- **480p (SD)** - 720x480 - Ukuran kecil, cepat
- **720p (HD)** - 1280x720 - Kualitas standar
- **1080p (Full HD)** - 1920x1080 - Kualitas tinggi
- **1440p (2K/QHD)** - 2560x1440 - Kualitas sangat tinggi
- **2160p (4K/UHD)** - 3840x2160 - Kualitas ultra tinggi

## Cara Menggunakan

### 1. Text-to-Image
1. Buka halaman AI Creator
2. Pilih tab "Gambar"
3. Masukkan deskripsi gambar yang diinginkan dalam bahasa Indonesia atau Inggris
4. Pilih aspek rasio dan kualitas
5. Klik "Buat Gambar"
6. Tunggu proses生成 selesai
7. Download hasil

### 2. Text-to-Video
1. Buka halaman AI Creator
2. Pilih tab "Video"
3. Masukkan deskripsi video
4. Atur durasi video (3-30 detik)
5. Pilih aspek rasio dan kualitas
6. Klik "Buat Video"
7. Download hasil

### 3. Image-to-Video Merge
1. Pilih tab "Gabung"
2. Upload dua gambar yang ingin digabungkan
3. Atur durasi video
4. Pilih aspek rasio dan kualitas
5. Klik "Buat Video Transisi"
6. Download hasil

## Demo Mode vs Production

Saat ini aplikasi berjalan dalam **Demo Mode** dengan fitur terbatas:
- Menghasilkan placeholder SVG untuk gambar
- Tidak menggunakan AI generation sebenarnya
- Gratis untuk digunakan

Untuk production use, Anda perlu:
1. Mendaftar ke layanan AI (lihat `documentation/AI_INTEGRATION_GUIDE.md`)
2. Mendapatkan API keys
3. Mengkonfigurasi environment variables
4. Update backend API routes

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS 4
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Backend**: Next.js API Routes
- **State Management**: React Hooks
- **Icons**: Lucide React
- **Styling**: Tailwind CSS dengan dark mode support

## Persyaratan Sistem

### Development
- Node.js 16+ atau 18+
- npm atau yarn
- 2GB RAM minimum
- 500MB disk space

### Production (dengan AI integration)
- Server dengan minimal 4GB RAM
- 2CPU cores minimum
- Koneksi internet stabil untuk API calls
- Budget untuk API costs AI services

## Instalasi

```bash
# Clone repository
git clone <your-repo-url>
cd ai-media-creator

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env
# Edit .env dan tambahkan API keys

# Start database (jika perlu)
npm run db:dev

# Run development server
npm run dev
```

Buka http://localhost:3000 di browser.

## Struktur Proyek

```
ai-media-creator/
├── app/
│   ├── ai-creator/
│   │   └── page.tsx          # Main AI Creator UI
│   └── api/
│       └── ai/
│           └── generate/
│               └── route.ts  # Backend API for AI generation
├── components/
│   └── ui/                   # Reusable UI components
├── documentation/
│   └── AI_INTEGRATION_GUIDE.md
└── lib/                      # Utility functions
```

## Integrasi AI Services

Lihat dokumentasi lengkap di `documentation/AI_INTEGRATION_GUIDE.md` untuk:

- Stable Diffusion (Stability AI)
- DALL-E 3 (OpenAI)
- Replicate
- RunwayML Gen-2
- FFmpeg untuk video processing

## Keamanan

- ✅ Environment variables untuk API keys
- ✅ .gitignore configured untuk secrets
- ✅ Input sanitization
- ⚠️ Perlu rate limiting untuk production
- ⚠️ Perlu user authentication untuk production
- ⚠️ Perlu content moderation untuk production

## Roadmap

### Version 1.0 (Current)
- ✅ Text-to-image generation (demo mode)
- ✅ Text-to-video generation (demo mode)
- ✅ Image-to-video merge (demo mode)
- ✅ Multi-aspect ratio support
- ✅ Multi-quality support
- ✅ Modern, responsive UI
- ✅ Dark mode support

### Version 1.1 (Planned)
- [ ] Real AI integration (Stable Diffusion)
- [ ] User authentication
- [ ] Usage dashboard
- [ ] Rate limiting
- [ ] Payment integration

### Version 2.0 (Future)
- [ ] Advanced video editing
- [ ] Batch processing
- [ ] Custom style models
- [ ] API for developers
- [ ] Mobile app

## Dukungan

Untuk pertanyaan dan dukungan:
- Documentation: `/documentation/` folder
- Issues: GitHub Issues
- Email: support@your-domain.com

## Lisensi

MIT License - lihat LICENSE file untuk details

## Credits

- Built with Next.js and React
- UI components from shadcn/ui
- Icons from Lucide
- AI services integration guide from various providers

---

**Catatan**: Ini adalah demo/UI prototype. Untuk production use dengan AI generation sebenarnya, Anda harus mengintegrasikan dengan layanan AI seperti Stable Diffusion, DALL-E, atau lainnya. Lihat `documentation/AI_INTEGRATION_GUIDE.md` untuk panduan lengkap.
