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
    "faviconUrl": "https://i.ibb.co.com/5Xgk7jWk/Rectangle-2.png",
    "shareImageUrl": "https://i.ibb.co.com/Pv647ZrS/Rectangle-3.png",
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
        "category": "WEB DEV",
        "items": "HTML/CSS, Tailwind, JavaScript, PHP/Laravel"
      },
      {
        "category": "SOFT SKILLS",
        "items": "Problem Solving, Teamwork, Communication, Time Management, Adaptability"
      }
    ],
    "education": [
      {
        "title": "SMK Negeri 2 Nganjuk - Pengembangan Perangkat Lunak & Gim (PPLG)",
        "year": "2025 - SEKARANG"
      },
      {
        "title": "Juara 2 Lomba Video Kreatif Antikorupsi - Inspektorat Kab. Nganjuk",
        "year": "2026"
      },
      {
        "title": "MVP Game Jam SMK Negeri 2 Nganjuk - Game Development",
        "year": "2026"
      },
      {
        "title": "Koordinator Divisi Kreatif & Publikasi - OSIS",
        "year": "2026 - 2027"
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
    },
    {
      "id": "KBMP-DICODING-2026",
      "title": "Kelas Belajar Dasar Manajemen Proyek",
      "issuer": "dicoding.com",
      "year": "2026",
      "credentialId": "KBMP-DICODING-2026",
      "image": "https://i.ibb.co.com/Z1fchKvL/Screenshot-2026-12-24-200046.png",
      "verifyUrl": "https://www.dicoding.com/certificates/6RPNO7YG4X2M"
    }
  ],
  "projects": [
    {
      "id": "Merana",
      "yearLabel": "2026 - GAME EDUKASI",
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
      "projectLink": "https://merana-puzzle-reihan.vercel.app"
    },
    {
      "id": "AsahOtak",
      "yearLabel": "2026 - GAME EDUKASI",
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
      "challenge": "Merancang game edukasi dengan tiga mode berbeda yang memiliki mekanik, topik, dan tingkat kesulitan masing-masing, sekaligus menjaga pengalaman bermain tetap mudah dipahami.",
      "solution": "Mengembangkan tiga mode permainan dengan sistem level bertahap, nyawa, hint, serta penjelasan jawaban benar atau salah. Setiap mode dirancang untuk melatih kemampuan bahasa, berhitung, dan logika.",
      "projectLink": "https://coba-pikirin.vercel.app"
    },
    {
      "id": "flapybird",
      "yearLabel": "2026 - GAME JAM",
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
      "projectLink": "https://flappy-bird-game-jam.vercel.app"
    },
    {
      "id": "flapybirdunity",
      "yearLabel": "2026 - GAME DEVELOPMENT",
      "categories": "game",
      "title": "Flapy Bird",
      "shortDesc": "Game arcade sederhana yang terinspirasi dari Flappy Bird, dikembangkan sebagai proyek pertama untuk mempelajari dan menggunakan Unity.",
      "tags": [
        "Game Dev",
        "Unity",
      ],
      "modalMeta": "2026 - GAME DEVELOPMENT / GAME JAM",
      "image": "https://i.ibb.co.com/tMP1b9SR/Screenshot-2026-11-21-135623.png",
      "challenge": "Mempelajari Unity dari awal serta memahami dasar pengembangan game, mulai dari kontrol karakter, sistem fisika, hingga deteksi tabrakan.",
      "solution": "Mengimplementasikan mekanik permainan Flappy Bird dengan kontrol karakter, rintangan, dan sistem collision sebagai penerapan dasar pengembangan game menggunakan Unity.",
      "projectLink": "https://flapy-bird-unity-gamma.vercel.app"
    },
    {
      "id": "pengelola",
      "yearLabel": "2026 - WEB APP",
      "categories": "web",
      "title": "E-Cuan",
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
      "projectLink": "https://e-cuan.reihandev.my.id/"
    },
    {
      "id": "countdown",
      "yearLabel": "2026 - WEB APP",
      "categories": "web",
      "title": "Countdown Timer",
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
      "projectLink": "https://timer.reihandev.my.id/"
    },
    {
      "id": "websitekita",
      "yearLabel": "2026 - WEB APP",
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
      "projectLink": "https://reihandansyahla.situskita.web.id/"
    },
    {
      "id": "kumplndesain",
      "yearLabel": "2026 - DESAIN GRAFIS",
      "categories": "design",
      "title": "Kumpulan Desain Kegiatan",
      "shortDesc": "Kumpulan Desain Kegiatan merupakan dokumentasi berbagai karya desain grafis yang dibuat untuk mendukung kebutuhan acara dan kegiatan. Desain mencakup berbagai media visual seperti poster, banner, ID card, dan kebutuhan publikasi lainnya dengan menyesuaikan tema serta identitas setiap kegiatan.",
      "tags": [
        "Desain Grafis",
        "Canva",
        "CorelDraw"
      ],
      "modalMeta": "2026 - DESAIN GRAFIS",
      "image": "https://i.ibb.co.com/15tFJcV/Desain-tanpa-judul-2.png",
      "challenge": "Membuat desain untuk berbagai kegiatan dengan tema, kebutuhan, dan identitas visual yang berbeda.",
      "solution": "Mengembangkan desain yang menyesuaikan karakter setiap kegiatan dengan memperhatikan tata letak, pemilihan warna, tipografi, dan konsistensi visual.",
      "projectLink": "https://drive.google.com/drive/folders/1Kg199zTTTFWGgmSaTjyLyuB5TRN8lqLY?usp=sharing"
    },
    {
      "id": "asset",
      "yearLabel": "2026 - DESAIN GRAFIS",
      "categories": "design",
      "title": "Asset Game Coba Pikirin!",
      "shortDesc": "Kumpulan aset visual untuk kebutuhan pengembangan game edukasi CobaPikirin!, mulai dari karakter, ikon, tombol, hingga elemen antarmuka.",
      "tags": [
        "Desain Grafis",
        "Figma"
      ],
      "modalMeta": "2026 - DESAIN GRAFIS",
      "image": "https://i.ibb.co.com/1fJPvpqq/Frame-1.png",
      "challenge": "Membuat berbagai aset visual yang menarik, konsisten, dan sesuai dengan konsep game edukasi.",
      "solution": "Merancang aset 2D dengan gaya visual yang ramah anak, warna yang harmonis, serta elemen antarmuka yang mudah dikenali dan digunakan.",
      "projectLink": "https://www.figma.com/design/QarG4eaIISbZmx5E7NiNJe/Asset-Coba-PIkirin-?node-id=40-691"
    },
    {
      "id": "asset_ui",
      "yearLabel": "2026 - DESAIN GRAFIS",
      "categories": "design",
      "title": "UI & Prototipe Game Coba Pikirin!",
      "shortDesc": "Perancangan antarmuka dan prototipe game edukasi Coba Pikirin! dengan tiga mode permainan yang menggabungkan tantangan bahasa, berhitung, dan logika.",
      "tags": [
        "Desain Grafis",
        "UI/UX Design",
        "Figma"
      ],
      "modalMeta": "2026 - DESAIN GRAFIS",
      "image": "https://i.ibb.co.com/rJFmWYC/Group-79.png",
      "challenge": "Merancang antarmuka game edukasi yang menarik, mudah dipahami, serta mampu menyesuaikan kebutuhan dari tiga mode permainan dengan mekanik yang berbeda.",
      "solution": "Membuat desain UI yang konsisten dan prototipe interaktif untuk menggambarkan alur permainan, navigasi, serta fitur utama agar pengalaman bermain lebih mudah dipahami.",
      "projectLink": "https://www.figma.com/design/QarG4eaIISbZmx5E7NiNJe/Asset-Coba-PIkirin-?node-id=0-1"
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
        "name": "WHATSAPP",
        "url": "https://api.whatsapp.com/send/?phone=6289502187364&text&type=phone_number&app_absent=0"
      },
      {
        "name": "INSTAGRAM",
        "url": "https://www.instagram.com/hannpoo_13?evlk=MWFvN3E3ZHAyN3RlYg=="
      }
    ]
  }
};