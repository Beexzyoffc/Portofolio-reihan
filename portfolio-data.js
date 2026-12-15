/**
 * ============================================================================
 * FILE KONFIGURASI DATA PORTOFOLIO (MUDAH DIEDIT)
 * ============================================================================
 * Panduan Singkat:
 * 1. Ubah teks di dalam tanda kutip ('...' atau "...") sesuai data dirimu.
 * 2. Untuk menambah karya baru, cukup salin (copy-paste) salah satu blok 
 *    di dalam bagian `projects: [ ... ]` dan ubah isinya.
 * 3. Jangan hapus tanda koma (,) di akhir setiap baris properti.
 * ============================================================================
 */

const PORTFOLIO_DATA = {
  "profile": {
    "brandName": "REIHAN SUHIRMAN",
    "fullName": "Reihan Suhirman",
    "roleTag": "GAME DEV - WEB DEV - DESIGN GRAFIS",
    "email": "reihan.gamedev@gmail.com",
    "city": "NGANJUK, INDONESIA",
    "heroTitleBefore": "Merancang ",
    "heroTitleHighlight": "game",
    "heroTitleAfter": ", visual grafis, dan website fungsional.",
    "heroSubtitle": "Portofolio Reihan Suhirman. Terbuka untuk PKL & kolaborasi kreatif."
  },
  "about": {
    "photoUrl": "https://i.ibb.co.com/SXsDvjS4/Gemini-Generated-Image-md4q09md4q09md4q.jpg",
    "headline": "Berawal dari rasa penasaran bagaimana sebuah game dimainkan dan bagaimana poster bercerita, saya belajar membangun keduanya dari nol.",
    "bio": "Sebagai siswa SMK Negeri 2 Nganjuk jurusan PPLG yang mendalami lintas disiplin—mulai dari merancang mekanik game di Unity/Construct 3, menyusun layout grafis, hingga mengembangkan website—saya terbiasa beradaptasi cepat dan menyelesaikan masalah secara mandiri maupun dalam tim.",
    "skills": [
      {
        "category": "GAME DEV",
        "items": "Unity (C#), Scratch, Construct 3"
      },
      {
        "category": "DESAIN GRAFIS",
        "items": "Figma, Adobe Illustrator, CorelDraw, Canva"
      },
      {
        "category": "WEB & LAINNYA",
        "items": "HTML/CSS, Tailwind, JavaScript, PHP/Laravel"
      }
    ],
    "education": [
      {
        "title": "SMK Negeri 2 Nganjuk - Pengembangan Perangkat Lunak & Gim (PPLG)",
        "year": "2025 — SEKARANG"
      },
      {
        "title": "MVP Game Jam SMK Negeri 2 Nganjuk - Game Development",
        "year": "2026"
      },
      {
        "title": "Koordinator Divisi Kreatif & Publikasi - OSIS",
        "year": "2026 — 2027"
      }
    ]
  },
  "certificates": [
    {
      "id": "EC-CO-2026",
      "title": "Express Course",
      "issuer": "code.org",
      "year": "2026",
      "credentialId": "EC-CO-2026",
      "image": "https://i.ibb.co.com/w5bXXrR/Whats-App-Image-2026-12-04-at-08-23-40.jpg",
      "verifyUrl": ""
    },
    {
      "id": "ITALC-CO-2026",
      "title": "Intro to App Lab Course",
      "issuer": "code.org",
      "year": "2026",
      "credentialId": "ITALC-CO-2026",
      "image": "https://i.ibb.co.com/4Rkw2Ct2/Whats-App-Image-2026-12-04-at-08-24-16.jpg",
      "verifyUrl": ""
    }
  ],
  "projects": [
    {
      "id": "Merana",
      "yearLabel": "2026 — GAME EDUKASI",
      "categories": "game",
      "title": "Merana Puzzle",
      "shortDesc": "Merana puzzle adalah game edukatif dimana pengguna/player akan diberikan materi singkat mengenai gambar yang akan disusun agar bisa menyusun potongan gambar agar menjadi gambar utuh.",
      "tags": [
        "Game Dev",
        "Construct 3",
        "Adobe Illustrator",
        "CorelDraw"
      ],
      "modalMeta": "2026 - GAME DEVELOPMENT",
      "image": "https://i.ibb.co.com/QvQCyCv6/cover.png",
      "challenge": "Membangun game puzzle edukasi untuk anak TK hingga SD dengan gameplay yang mudah dipahami, visual menarik, serta tingkat kesulitan yang meningkat secara bertahap.",
      "solution": "Mengembangkan game puzzle interaktif menggunakan Construct 3, menghadirkan sistem penyusunan potongan gambar flora dan fauna, 3 level bertahap, fitur audio, popup informasi, serta sistem unlock level untuk meningkatkan pengalaman belajar pemain.",
      "projectLink": "https://itch.io"
    },
    {
      "id": "AsahOtak",
      "yearLabel": "2026 — GAME EDUKASI",
      "categories": "game",
      "title": "Coba Pikirin!",
      "shortDesc": "Game asah otak dan puzzle edukatif interaktif yang melatih logika dan ketelitian pemain melalui penyusunan gambar bertahap.",
      "tags": [
        "Game Dev",
        "Construct 3",
        "Figma",
        "CorelDraw"
      ],
      "modalMeta": "2026 - GAME DEVELOPMENT",
      "image": "https://i.ibb.co.com/kVrLsYH2/Frame-3.png",
      "challenge": "Membangun game puzzle edukasi untuk anak TK hingga SD dengan gameplay yang mudah dipahami, visual menarik, serta tingkat kesulitan yang meningkat secara bertahap.",
      "solution": "Mengembangkan game puzzle interaktif menggunakan Construct 3, menghadirkan sistem penyusunan potongan gambar flora dan fauna, 3 level bertahap, fitur audio, popup informasi, serta sistem unlock level untuk meningkatkan pengalaman belajar pemain.",
      "projectLink": "https://itch.io"
    },
    {
      "id": "flapybird",
      "yearLabel": "2026 — GAME JAM",
      "categories": "game",
      "title": "Flapy Bird",
      "shortDesc": "Flappy Bird adalah game edukasi yang menggabungkan mekanik arcade dan puzzle. Pemain mengendalikan seekor burung untuk melewati berbagai rintangan dan menyentuh buku yang berisi tantangan menyusun huruf serta mengenal nama-nama buah.",
      "tags": [
        "Game Dev",
        "Construct 3",
        "Adobe Illustrator",
        "CorelDraw"
      ],
      "modalMeta": "2026 - GAME DEVELOPMENT / GAME JAM",
      "image": "https://i.ibb.co.com/tMP1b9SR/Screenshot-2026-11-21-135623.png",
      "challenge": "Mengembangkan game dalam waktu 1 hari, dengan perubahan konsep secara total setelah konsep awal tidak disetujui panitia karena tidak sesuai kategori Game Jam.",
      "solution": "Menggabungkan mekanik Flappy Bird bergenre arcade dengan puzzle edukasi menyusun huruf, hingga menghasilkan game edukatif dengan Mode Belajar dan Mode Bermain yang berhasil diselesaikan dalam waktu Game Jam.",
      "projectLink": "https://itch.io"
    },
    {
      "id": "pengelola",
      "yearLabel": "2026 — WEB APP",
      "categories": "web",
      "title": "E-CUAN",
      "shortDesc": "E-Cuan adalah aplikasi pengelolaan keuangan yang membantu pengguna mencatat pemasukan dan pengeluaran, memantau saldo, serta mengelola riwayat transaksi secara praktis dan terstruktur.",
      "tags": [
        "Web Dev",
        "HTML",
        "CSS",
        "JAVASCRIPT"
      ],
      "modalMeta": "2026 - WEB DEVELOPMENT",
      "image": "https://i.ibb.co.com/twYdPPS4/image.png",
      "challenge": "Membangun aplikasi pengelolaan keuangan yang memudahkan pengguna mencatat pemasukan dan pengeluaran, memantau kondisi keuangan, serta menyimpan riwayat transaksi secara terstruktur.",
      "solution": "Mengembangkan aplikasi pencatatan keuangan dengan fitur CRUD transaksi, pengelompokan pemasukan dan pengeluaran, perhitungan saldo otomatis, riwayat transaksi, serta ekspor laporan keuangan untuk membantu pengguna mengelola keuangan dengan lebih praktis.",
      "projectLink": "https://github.com"
    },
    {
      "id": "countdown",
      "yearLabel": "2026 — WEB APP",
      "categories": "web",
      "title": "COUNTDOWN TIMER",
      "shortDesc": "Countdown Timer adalah website pengatur waktu mundur yang dirancang untuk mendukung kegiatan sekolah, seperti debat dan perlombaan, dengan tampilan waktu yang jelas serta pengelolaan durasi yang praktis.",
      "tags": [
        "Web Dev",
        "HTML",
        "CSS",
        "JAVASCRIPT"
      ],
      "modalMeta": "2026 - WEB DEVELOPMENT",
      "image": "https://i.ibb.co.com/V0kJvkFs/image.png",
      "challenge": "Menyediakan sistem pengatur waktu yang mudah digunakan, akurat, dan dapat membantu panitia menjaga ketepatan durasi setiap sesi perlombaan.",
      "solution": "Mengembangkan aplikasi countdown timer dengan kontrol waktu yang praktis, tampilan durasi yang mudah dibaca, serta fitur pengaturan waktu sesuai kebutuhan berbagai jenis kegiatan sekolah.",
      "projectLink": "https://github.com"
    },
    {
      "id": "websitekita",
      "yearLabel": "2026 — WEB APP",
      "categories": "web",
      "title": "Gallery Kenangan",
      "shortDesc": "Aku Dan Kamu adalah personal memory website yang dirancang sebagai ruang digital untuk mengabadikan perjalanan, cerita, foto, dan momen spesial melalui dokumentasi interaktif.",
      "tags": [
        "Web Dev",
        "HTML",
        "CSS",
        "JAVASCRIPT"
      ],
      "modalMeta": "2026 - WEB DEVELOPMENT",
      "image": "https://i.ibb.co.com/h1h6PhGv/image.png",
      "challenge": "Menciptakan website personal yang mampu mengabadikan perjalanan dan kenangan bersama dalam satu platform digital yang menarik, personal, dan mudah diakses.",
      "solution": "Mengembangkan personal memory website dengan fitur profil, galeri foto, dokumentasi momen berdasarkan tanggal, serta recap berbagai pengalaman bersama melalui tampilan interaktif dan responsif.",
      "projectLink": "https://github.com"
    }
  ],
  "contact": {
    "heading": "Terbuka untuk kesempatan PKL, kolaborasi game, atau proyek desain.",
    "copyrightYear": "2026",
    "socials": [
      {
        "name": "GITHUB",
        "url": "https://github.com/Beexzyoffc"
      },
      {
        "name": "INSTAGRAM",
        "url": "https://www.instagram.com/hannpoo_13?evlk=MWFvN3E3ZHAyN3RlYg=="
      }
    ]
  }
};