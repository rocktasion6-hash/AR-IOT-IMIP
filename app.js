
"use strict";

// ================================================
// IMIP QUIZ - MINDAR V23
// ================================================
// Integrasi:
// 1. Welcome 3D
// 2. Menu Utama 3D
// 3. Belajar Alat Industri IMIP
// 4. Belajar K3 dengan model GLB realistis
// 5. Kuis 3D PP dan K3 dengan pilihan A-D
//
// Materi dan soal adalah contoh akademik,
// bukan SOP resmi PT IRNC.
// ================================================


// ================================================
// 1. DATA MODUL APLIKASI
// ================================================

const modules = {

  pp: {
    name: "Peraturan Perusahaan",

    // Data lama dipertahankan untuk
    // kompatibilitas dengan aplikasi sebelumnya.
    // Menu Belajar PP sekarang dialihkan
    // ke alat-learn-3d.js.

    lessons: [
      {
        title: "Pengenalan PP",
        body:
          "Peraturan Perusahaan berisi ketentuan " +
          "kerja, hak, dan kewajiban yang perlu " +
          "dipahami oleh karyawan."
      },

      {
        title: "Kedisiplinan",
        body:
          "Karyawan perlu mengikuti aturan " +
          "kehadiran, waktu kerja, dan tata " +
          "tertib yang berlaku."
      },

      {
        title: "Pelaporan",
        body:
          "Ketika terjadi kendala pekerjaan, " +
          "laporkan melalui jalur komunikasi " +
          "yang telah ditetapkan."
      }
    ],

    questions: [
      {
        question:
          "Apa tujuan Peraturan Perusahaan?",

        options: [
          "Mengatur hak dan kewajiban",
          "Menghilangkan keselamatan",
          "Mengabaikan kedisiplinan"
        ],

        correct: 0
      },

      {
        question:
          "Apa yang dilakukan jika berhalangan hadir?",

        options: [
          "Tidak memberi kabar",
          "Melapor sesuai ketentuan",
          "Meminta teman mengabsen"
        ],

        correct: 1
      },

      {
        question:
          "Jika ada kendala kerja, tindakan yang tepat adalah?",

        options: [
          "Mengabaikan masalah",
          "Menyembunyikan masalah",
          "Melapor melalui jalur resmi"
        ],

        correct: 2
      }
    ]
  },


  k3: {

    name: "Keselamatan Kerja (K3)",

    lessons: [
      {
        title: "Pengenalan K3",

        body:
          "Keselamatan dan Kesehatan Kerja " +
          "bertujuan membantu mencegah " +
          "kecelakaan dan risiko kerja."
      },

      {
        title: "Penggunaan APD",

        body:
          "Gunakan Alat Pelindung Diri sesuai " +
          "bahaya dan jenis pekerjaan, serta " +
          "periksa kondisinya sebelum digunakan."
      },

      {
        title: "Respons Alarm",

        body:
          "Saat alarm bahaya aktif, ikuti " +
          "prosedur darurat dan arahan " +
          "petugas berwenang."
      }
    ],

    questions: [
      {
        question:
          "Apa tujuan penerapan K3?",

        options: [
          "Mempercepat pekerjaan saja",
          "Mencegah risiko kecelakaan",
          "Mengurangi penggunaan APD"
        ],

        correct: 1
      },

      {
        question:
          "Sebelum masuk area berbahaya, " +
          "karyawan harus?",

        options: [
          "Memakai APD yang sesuai",
          "Mengabaikan risiko",
          "Melepas perlindungan"
        ],

        correct: 0
      },

      {
        question:
          "Saat alarm darurat aktif, " +
          "apa tindakan yang tepat?",

        options: [
          "Mengabaikan alarm",
          "Reset tanpa izin",
          "Ikuti prosedur darurat"
        ],

        correct: 2
      }
    ]
  }
};


// ================================================
// 2. STATUS APLIKASI
// ================================================

const state = {

  screen: "welcome",

  started: false,

  markerFound: false,

  category: null,

  lessonIndex: 0,

  questionIndex: 0,

  selectedAnswer: null,

  score: 0
};


// ================================================
// 3. FUNGSI BANTUAN
// ================================================

const $ = id =>
  document.getElementById(id);


// Mengubah teks pada elemen AR
function setText(id, text) {

  const element = $(id);

  if (element) {

    element.setAttribute(
      "value",
      String(text)
    );
  }
}


// Mengatur visibilitas objek AR
function setVisible(id, visible) {

  const element = $(id);

  if (element) {

    element.setAttribute(
      "visible",
      Boolean(visible)
    );
  }
}


// Membuka / menutup panel kontrol lama
function setDockOpen(open) {

  $("touchDock").classList.toggle(
    "collapsed",
    !open
  );

  $("toggleDock").textContent =
    open ? "−" : "+";
}


// Membersihkan tombol panel
function clearButtons() {

  $("touchActions").replaceChildren();
}


// Membuat tombol pada panel kontrol
function addButton(
  text,
  callback,
  primary = false,
  selected = false
) {

  const button =
    document.createElement("button");

  button.type = "button";

  button.textContent = text;

  if (primary) {
    button.classList.add("primary");
  }

  if (selected) {
    button.classList.add("selected");
  }

  button.addEventListener(
    "click",
    callback
  );

  $("touchActions").append(button);

  return button;
}


// Menampilkan deskripsi panel
function describe(text) {

  $("dockDescription").textContent = text;
}


// ================================================
// 4. MEMULAI PENGALAMAN AR
// ================================================

function startExperience() {

  if (
    !state.markerFound ||
    state.started ||
    state.screen !== "welcome"
  ) {
    return;
  }

  state.started = true;

  state.screen = "menu";

  setDockOpen(false);

  render();

  $("markerStatus").textContent =
    "Pilih menu IMIP QUIZ";

  syncStartBackup();
}


// ================================================
// 5. MEMBUKA MODUL
// ================================================

function openModule(screen, category) {

  if (!state.started) {
    return;
  }

  if (!modules[category]) {
    return;
  }

  if (!["learn", "quiz"].includes(screen)) {
    return;
  }


  // ==========================================
  // MODUL BELAJAR ALAT INDUSTRI IMIP
  //
  // Menggantikan menu Belajar PP.
  // Menggunakan alat-learn-3d.js
  // ==========================================

  if (
    screen === "learn" &&
    category === "pp"
  ) {

    if (
      window.IMIPAlat3D &&
      typeof window.IMIPAlat3D.start === "function"
    ) {

      window.IMIPAlat3D.start();

    } else {

      console.error(
        "alat-learn-3d.js belum dimuat. " +
        "Periksa pemanggilan di index.html."
      );
    }

    return;
  }


  // ==========================================
  // MODUL KUIS 3D
  //
  // Menggunakan quiz-3d.js V21.
  // Berlaku untuk kuis PP dan kuis K3.
  // ==========================================

  if (screen === "quiz") {

    if (
      window.IMIPQuiz3D &&
      typeof window.IMIPQuiz3D.start === "function"
    ) {

      window.IMIPQuiz3D.start(category);

    } else {

      console.error(
        "quiz-3d.js belum dimuat. " +
        "Periksa pemanggilan di index.html."
      );
    }

    return;
  }


  // ==========================================
  // MODUL BELAJAR K3
  //
  // Sistem yang sudah berhasil dipertahankan.
  // ==========================================

  state.screen = screen;

  state.category = category;

  state.lessonIndex = 0;

  state.questionIndex = 0;

  state.selectedAnswer = null;

  state.score = 0;


  // Saat Belajar K3, panel lama ditutup
  // supaya papan dan model APD terlihat.

  setDockOpen(
    !(screen === "learn" && category === "k3")
  );

  render();
}


// ================================================
// 6. KEMBALI KE MENU UTAMA
// ================================================

function goHome() {

  if (!state.started) {
    return;
  }

  // Sembunyikan modul 3D tambahan
  setVisible(
    "imipAlatBoard",
    false
  );

  setVisible(
    "imipQuiz3d",
    false
  );

  // Sembunyikan navigasi Alat Industri
  const alatNav = $("alatNav");

  if (alatNav) {
    alatNav.hidden = true;
  }

  // Sembunyikan panel kuis lama jika ada
  const quizOverlay =
    $("imipQuizOverlay");

  if (quizOverlay) {
    quizOverlay.hidden = true;
  }


  // Reset status aplikasi
  state.screen = "menu";

  state.category = null;

  state.lessonIndex = 0;

  state.questionIndex = 0;

  state.selectedAnswer = null;

  state.score = 0;

  setDockOpen(false);

  render();
}


// ================================================
// 7. JAWABAN KUIS LAMA (KOMPATIBILITAS)
// ================================================
//
// Kuis aktif saat ini menggunakan quiz-3d.js.
// Fungsi berikut tetap dipertahankan agar
// kode aplikasi sebelumnya tidak terganggu.

function chooseAnswer(index) {

  if (
    state.screen !== "quiz" ||
    state.selectedAnswer !== null
  ) {
    return;
  }

  const question =
    modules[state.category]
      .questions[state.questionIndex];

  if (
    !Number.isInteger(index) ||
    index < 0 ||
    index >= question.options.length
  ) {
    return;
  }

  state.selectedAnswer = index;

  if (index === question.correct) {
    state.score++;
  }

  render();
}


// ================================================
// 8. LANJUT KE TAHAP BERIKUTNYA
// ================================================

function nextStep() {

  const mod =
    modules[state.category];

  if (!mod) {
    return;
  }


  // ==========================================
  // BELAJAR K3
  //
  // Menampilkan 8 objek APD realistis.
  // Setelah selesai masuk Kuis K3 3D.
  // ==========================================

  if (
    state.screen === "learn" &&
    state.category === "k3"
  ) {

    const count =
      (window.IMIP_K3_ITEMS || []).length;

    if (!count) {
      return;
    }

    if (
      state.lessonIndex <
      count - 1
    ) {

      state.lessonIndex++;

      render();

    } else {

      openModule(
        "quiz",
        "k3"
      );
    }

    return;
  }


  // ==========================================
  // MATERI PP LAMA
  // ==========================================

  if (state.screen === "learn") {

    if (
      state.lessonIndex <
      mod.lessons.length - 1
    ) {

      state.lessonIndex++;

      render();

    } else {

      openModule(
        "quiz",
        state.category
      );
    }

  }


  // ==========================================
  // KUIS LAMA
  // ==========================================

  else if (state.screen === "quiz") {

    if (state.selectedAnswer === null) {
      return;
    }

    if (
      state.questionIndex <
      mod.questions.length - 1
    ) {

      state.questionIndex++;

      state.selectedAnswer = null;

    } else {

      state.screen = "result";
    }

    render();
  }


  // ==========================================
  // HASIL KUIS LAMA
  // ==========================================

  else if (state.screen === "result") {

    openModule(
      "quiz",
      state.category
    );
  }
}


// ================================================
// 9. AKSI TOMBOL AR
// ================================================

function handleAction(action) {

  // Tombol MULAI
  if (action === "start") {

    startExperience();

    return;
  }

  if (!state.started) {
    return;
  }


  // ==========================================
  // EMPAT MENU UTAMA
  // ==========================================

  const menu = {

    "learn-pp": [
      "learn",
      "pp"
    ],

    "learn-k3": [
      "learn",
      "k3"
    ],

    "quiz-pp": [
      "quiz",
      "pp"
    ],

    "quiz-k3": [
      "quiz",
      "k3"
    ]
  };


  if (menu[action]) {

    if (state.screen === "menu") {

      openModule(
        ...menu[action]
      );
    }

    return;
  }


  // ==========================================
  // KEMBALI MENU
  // ==========================================

  if (action === "home") {

    goHome();

    return;
  }


  // ==========================================
  // OBJEK K3 SEBELUMNYA
  // ==========================================

  if (action === "k3-prev") {

    if (
      state.screen === "learn" &&
      state.category === "k3" &&
      state.lessonIndex > 0
    ) {

      state.lessonIndex--;

      render();
    }

    return;
  }


  // ==========================================
  // LANJUT
  // ==========================================

  if (action === "next") {

    nextStep();

    return;
  }


  // ==========================================
  // OPSI KUIS LAMA
  // ==========================================

  if (action.startsWith("answer-")) {

    chooseAnswer(
      Number(action.slice(7))
    );
  }
}


// ================================================
// 10. MENAMPILKAN MENU UTAMA
// ================================================

function renderMenu() {

  $("dockTitle").textContent =
    "Menu IMIP QUIZ";

  describe(
    "Sentuh salah satu dari empat menu " +
    "pada logo IMIP, atau gunakan kontrol ini."
  );


  // MENU 1 - BELAJAR ALAT INDUSTRI
  addButton(
    "Belajar Alat Industri IMIP",
    () => openModule("learn", "pp")
  );


  // MENU 2 - BELAJAR K3
  addButton(
    "Belajar Keselamatan Kerja (K3)",
    () => openModule("learn", "k3")
  );


  // MENU 3 - LATIHAN SOAL PP
  addButton(
    "Latihan Soal Peraturan Perusahaan",
    () => openModule("quiz", "pp")
  );


  // MENU 4 - LATIHAN SOAL K3
  addButton(
    "Latihan Soal K3",
    () => openModule("quiz", "k3")
  );
}


// ================================================
// 11. MENAMPILKAN MATERI LAMA
// ================================================

function renderLearn() {

  const mod =
    modules[state.category];

  const lesson =
    mod.lessons[state.lessonIndex];

  const last =
    state.lessonIndex ===
    mod.lessons.length - 1;


  $("dockTitle").textContent =
    mod.name;

  setText(
    "worldMode",
    `BELAJAR ${state.lessonIndex + 1}/${mod.lessons.length}`
  );

  setText(
    "worldTitle",
    lesson.title
  );

  setText(
    "worldBody",
    lesson.body
  );

  setText(
    "worldHint",
    "Baca materi, kemudian tekan LANJUT."
  );

  setText(
    "nextText",
    last ? "MULAI SOAL" : "LANJUT"
  );


  describe(
    `${lesson.title}\n\n` +
    `${lesson.body}\n\n` +
    `Materi ${state.lessonIndex + 1} dari ${mod.lessons.length}`
  );

  addButton(
    "Kembali ke Menu",
    goHome
  );

  addButton(
    last
      ? "Mulai Latihan Soal"
      : "Materi Berikutnya",
    nextStep,
    true
  );
}


// ================================================
// 12. BELAJAR K3 - APD 3D REALISTIS
// ================================================

function renderK3Learn() {

  const items =
    window.IMIP_K3_ITEMS || [];

  const item =
    items[state.lessonIndex];

  if (!item) {

    $("dockTitle").textContent =
      "Belajar K3";

    describe(
      "Data APD belum dimuat. " +
      "Periksa file k3-learn-3d.js."
    );

    return;
  }


  const last =
    state.lessonIndex ===
    items.length - 1;


  $("dockTitle").textContent =
    `${item.name} (${state.lessonIndex + 1}/${items.length})`;


  // NOMOR OBJEK
  setText(
    "k3Counter",
    `OBJEK ${state.lessonIndex + 1} / ${items.length}`
  );


  // NAMA APD
  setText(
    "k3ItemTitle",
    item.name
  );


  // DESKRIPSI APD
  setText(
    "k3ItemDescription",
    item.description
  );


  // PEMERIKSAAN APD
  setText(
    "k3ItemCheck",
    `PERIKSA: ${item.check}`
  );


  // TOMBOL LANJUT K3 LAMA
  setText(
    "k3NextLabel",
    last ? "MULAI SOAL" : "LANJUT"
  );


  // TOMBOL SEBELUMNYA K3 LAMA
  setVisible(
    "k3PrevGroup",
    state.lessonIndex > 0
  );


  // MODEL APD 3D
  const model =
    $("k3Model3d");

  if (model) {

    model.setAttribute(
      "k3-apd-model",
      "type",
      item.type
    );
  }


  // DESKRIPSI PANEL KONTROL
  describe(
    `${item.name}\n\n` +
    `${item.description}\n\n` +
    `${item.check}`
  );


  addButton(
    "Kembali ke Menu",
    goHome
  );


  if (state.lessonIndex > 0) {

    addButton(
      "Objek Sebelumnya",
      () => {

        state.lessonIndex--;

        render();
      }
    );
  }


  addButton(
    last
      ? "Mulai Latihan K3"
      : "Objek Berikutnya",
    nextStep,
    true
  );
}


// ================================================
// 13. KUIS LAMA (KOMPATIBILITAS)
// ================================================
//
// Semua kuis yang aktif sekarang menggunakan
// quiz-3d.js dengan pilihan A, B, C, D.
//
// Fungsi di bawah dipertahankan untuk
// kompatibilitas kode lama.

function renderQuiz() {

  const mod =
    modules[state.category];

  const question =
    mod.questions[state.questionIndex];

  const answered =
    state.selectedAnswer !== null;

  const last =
    state.questionIndex ===
    mod.questions.length - 1;


  $("dockTitle").textContent =
    mod.name;


  setText(
    "worldMode",
    `SOAL ${state.questionIndex + 1}/${mod.questions.length}`
  );

  setText(
    "worldTitle",
    "LATIHAN SOAL"
  );

  setText(
    "worldBody",
    question.question
  );

  setText(
    "worldHint",
    answered
      ? "Jawaban dicatat. Tekan LANJUT."
      : "Pilih jawaban A, B, atau C."
  );

  setText(
    "nextText",
    last ? "LIHAT HASIL" : "LANJUT"
  );

  setVisible(
    "nextGroup",
    answered
  );


  describe(
    `Soal ${state.questionIndex + 1} ` +
    `dari ${mod.questions.length}\n\n` +
    question.question +
    (
      answered
        ? "\n\nJawaban dicatat."
        : ""
    )
  );


  question.options.forEach((option, i) => {

    setText(
      `optionText${i}`,
      `${"ABC"[i]}. ${option}`
    );

    $("option" + i).setAttribute(
      "color",
      state.selectedAnswer === i
        ? "#FFD28B"
        : "#EBF8DC"
    );

    const button = addButton(
      `${"ABC"[i]}. ${option}`,
      () => chooseAnswer(i),
      false,
      state.selectedAnswer === i
    );

    button.disabled = answered;
  });


  addButton(
    "Kembali ke Menu",
    goHome
  );


  if (answered) {

    addButton(
      last
        ? "Lihat Hasil Latihan"
        : "Soal Berikutnya",
      nextStep,
      true
    );
  }
}


// ================================================
// 14. HASIL LATIHAN LAMA
// ================================================

function renderResult() {

  const mod =
    modules[state.category];

  const total =
    mod.questions.length;

  const correct =
    state.score;

  const score = Math.round(
    correct / total * 100
  );


  $("dockTitle").textContent =
    "Hasil Latihan";


  setText(
    "worldMode",
    "HASIL LATIHAN"
  );

  setText(
    "worldTitle",
    `NILAI ${score}`
  );

  setText(
    "worldBody",
    `Jawaban benar: ${correct} dari ${total}. Latihan selesai.`
  );

  setText(
    "worldHint",
    "Kamu bisa mengulangi latihan."
  );

  setText(
    "nextText",
    "ULANGI"
  );


  describe(
    `Kategori: ${mod.name}\n\n` +
    `Nilai: ${score}/100\n` +
    `Jumlah soal: ${total}\n` +
    `Benar: ${correct}\n` +
    `Salah: ${total - correct}`
  );


  addButton(
    "Kembali ke Menu",
    goHome
  );


  addButton(
    "Ulangi Latihan",
    () => openModule(
      "quiz",
      state.category
    ),
    true
  );
}


// ================================================
// 15. RENDER UTAMA
// ================================================

function render() {

  // Modul baru mempunyai papan sendiri.
  // Jangan tampilkan papan modul baru
  // saat sedang di halaman lain.

  if (state.screen !== "alat3d") {

    setVisible(
      "imipAlatBoard",
      false
    );
  }

  if (state.screen !== "quiz3d") {

    setVisible(
      "imipQuiz3d",
      false
    );
  }


  const welcome =
    state.screen === "welcome";

  const menu =
    state.screen === "menu";

  const quiz =
    state.screen === "quiz";

  const k3Learn =
    state.screen === "learn" &&
    state.category === "k3";


  // WELCOME 3D
  setVisible(
    "welcome3d",
    welcome
  );

  // MENU UTAMA 3D
  setVisible(
    "menu3d",
    menu
  );

  // BELAJAR K3
  setVisible(
    "k3Learn3d",
    k3Learn
  );


  // KONTEN LAMA HANYA UNTUK
  // MODE LEGACY DAN HASIL LEGACY.
  // TIDAK MUNCUL DI ATAS MODUL BARU.

  const oldContent =
    (
      state.screen === "learn" &&
      state.category === "pp"
    ) ||
    quiz ||
    state.screen === "result";


  setVisible(
    "content3d",
    oldContent
  );


  // PILIHAN KUIS LAMA
  setVisible(
    "worldChoices",
    quiz
  );


  // TOMBOL LANJUT KONTEN LAMA
  setVisible(
    "nextGroup",
    !welcome && !menu && !quiz
  );


  // PANEL KONTROL
  $("touchDock").hidden =
    welcome ||
    k3Learn ||
    state.screen === "alat3d" ||
    state.screen === "quiz3d";


  syncStartBackup();

  clearButtons();


  // RENDER SESUAI HALAMAN
  if (menu) {

    renderMenu();

  } else if (k3Learn) {

    renderK3Learn();

  } else if (state.screen === "learn") {

    renderLearn();

  } else if (quiz) {

    renderQuiz();

  } else if (state.screen === "result") {

    renderResult();
  }
}


// ================================================
// 16. TOMBOL MULAI CADANGAN
// ================================================

function syncStartBackup() {

  const button =
    $("startBackup");

  if (!button) {
    return;
  }

  button.hidden = !(
    state.markerFound &&
    state.screen === "welcome"
  );
}


// ================================================
// 17. TOUCH FALLBACK TOMBOL MULAI
// ================================================
//
// Pada sebagian HP, tombol 3D yang bergerak
// tidak selalu menerima event click.
//
// Fungsi ini memproyeksikan bidang tombol
// ke koordinat layar HP agar dapat ditekan.

function installPointerFallback(scene) {

  function attach() {

    const canvas =
      scene.canvas;

    if (
      !canvas ||
      canvas.dataset.imipTouchReady
    ) {
      return;
    }

    canvas.dataset.imipTouchReady = "1";


    canvas.addEventListener(
      "pointerup",
      event => {

        if (
          !state.markerFound ||
          state.screen !== "welcome"
        ) {
          return;
        }


        const hit =
          $("start3dHit");

        const camera =
          scene.camera;

        if (
          !hit ||
          !hit.object3D ||
          !camera
        ) {
          return;
        }


        const width =
          Number(hit.getAttribute("width")) ||
          0.92;

        const height =
          Number(hit.getAttribute("height")) ||
          0.34;

        const rect =
          canvas.getBoundingClientRect();


        if (
          !rect.width ||
          !rect.height
        ) {
          return;
        }


        // PERBARUI MATRIKS OBJEK
        hit.object3D.updateWorldMatrix(
          true,
          false
        );

        camera.updateMatrixWorld(true);


        // EMPAT TITIK AREA TOMBOL
        const vertices = [

          [-width / 2, -height / 2],

          [width / 2, -height / 2],

          [-width / 2, height / 2],

          [width / 2, height / 2]
        ];


        // PROYEKSI KE LAYAR
        const points = vertices.map(
          ([x, y]) => {

            const point =
              new AFRAME.THREE.Vector3(
                x,
                y,
                0
              )
              .applyMatrix4(
                hit.object3D.matrixWorld
              )
              .project(camera);


            return {

              x:
                rect.left +
                ((point.x + 1) / 2) *
                rect.width,

              y:
                rect.top +
                ((1 - point.y) / 2) *
                rect.height
            };
          }
        );


        // PASTIKAN KOORDINAT VALID
        if (
          !points.every(
            point =>
              Number.isFinite(point.x) &&
              Number.isFinite(point.y)
          )
        ) {
          return;
        }


        // BATAS AREA SENTUH
        const padding = 20;

        const minX =
          Math.min(
            ...points.map(p => p.x)
          ) - padding;

        const maxX =
          Math.max(
            ...points.map(p => p.x)
          ) + padding;

        const minY =
          Math.min(
            ...points.map(p => p.y)
          ) - padding;

        const maxY =
          Math.max(
            ...points.map(p => p.y)
          ) + padding;


        // CEK APAKAH JARI MENGENAI TOMBOL
        const inside =
          event.clientX >= minX &&
          event.clientX <= maxX &&
          event.clientY >= minY &&
          event.clientY <= maxY;


        if (inside) {

          startExperience();
        }
      },
      {
        passive: true
      }
    );
  }


  if (scene.canvas) {

    attach();

  } else {

    scene.addEventListener(
      "renderstart",
      attach,
      {
        once: true
      }
    );
  }
}


// ================================================
// 18. INISIALISASI APLIKASI
// ================================================

function initialize() {

  const scene =
    $("arScene");

  const target =
    $("imipTarget");

  const status =
    $("markerStatus");


  // ==========================================
  // KAMERA AR SIAP
  // ==========================================

  scene.addEventListener(
    "arReady",
    () => {

      if (!state.markerFound) {

        status.textContent =
          "Scan logo IMIP";
      }

      status.classList.remove(
        "error"
      );
    }
  );


  // ==========================================
  // KAMERA AR ERROR
  // ==========================================

  scene.addEventListener(
    "arError",
    () => {

      status.textContent =
        "Gagal membuka kamera / target";

      status.classList.remove(
        "found"
      );

      status.classList.add(
        "error"
      );
    }
  );


  // ==========================================
  // MARKER IMIP TERDETEKSI
  // ==========================================

  target.addEventListener(
    "targetFound",
    () => {

      state.markerFound = true;

      status.classList.add(
        "found"
      );

      status.textContent =
        state.started
          ? "Logo IMIP terdeteksi"
          : "Sentuh tombol MULAI";

      syncStartBackup();
    }
  );


  // ==========================================
  // MARKER IMIP HILANG
  // ==========================================

  target.addEventListener(
    "targetLost",
    () => {

      state.markerFound = false;

      status.classList.remove(
        "found"
      );

      status.textContent =
        "Arahkan ke logo IMIP";

      syncStartBackup();
    }
  );


  // ==========================================
  // TOMBOL MULAI CADANGAN
  // ==========================================

  $("startBackup").addEventListener(
    "click",
    startExperience
  );


  // FALLBACK SENTUH WELCOME
  installPointerFallback(scene);


  // ==========================================
  // TOMBOL PADA OBJEK AR
  // ==========================================

  document.querySelectorAll(
    ".clickable[data-action]"
  ).forEach(element => {

    element.addEventListener(
      "click",
      () => {

        if (!state.markerFound) {
          return;
        }

        handleAction(
          element.dataset.action
        );
      }
    );
  });


  // ==========================================
  // PANEL KONTROL LAMA
  // ==========================================

  $("toggleDock").addEventListener(
    "click",
    () => {

      if (state.started) {

        setDockOpen(
          $("touchDock")
            .classList.contains("collapsed")
        );
      }
    }
  );


  // TAMPILAN PERTAMA
  render();
}


// ================================================
// 19. JALANKAN APLIKASI
// ================================================

if (document.readyState === "loading") {

  document.addEventListener(
    "DOMContentLoaded",
    initialize
  );

} else {

  initialize();
}


/* =====================================================
   IMIP QUIZ V24
   EFEK VISUAL SAAT SEMUA TOMBOL DITEKAN

   - Welcome / MULAI
   - Empat menu utama
   - Belajar Alat Industri
   - Kuis PP dan Kuis K3
   - Tombol HTML

   Belajar K3 menggunakan efek V32 yang sudah ada.

   Kode ini HANYA memberi efek visual.
   Tidak menjalankan aksi navigasi atau menjawab kuis.
   ===================================================== */

(function installIMIPPressFeedback() {

  if (window.IMIPPressFeedbackV24) return;

  window.IMIPPressFeedbackV24 = true;

  const get = id => document.getElementById(id);


  // ================================================
  // 1. STYLE EFEK TOMBOL DAN SENTUHAN
  // ================================================

  function installStyle() {

    if (get("imip-feedback-style-v24")) return;

    const style = document.createElement("style");

    style.id = "imip-feedback-style-v24";

    style.textContent = `
      button.imip-pressing:not(:disabled),
      button:active:not(:disabled) {
        transform: scale(.96) !important;
        filter: brightness(1.12);

        box-shadow:
          0 0 0 3px rgba(253, 152, 2, .72) !important;
      }

      .imip-tap-ring {
        position: fixed;
        z-index: 10040;

        width: 42px;
        height: 42px;

        border-radius: 50%;

        border: 3px solid rgba(253, 152, 2, .92);
        background: rgba(253, 152, 2, .15);

        box-shadow:
          0 0 0 3px rgba(255, 255, 255, .45);

        pointer-events: none !important;

        transform:
          translate(-50%, -50%) scale(.65);

        animation:
          imip-tap-v24 320ms ease-out forwards;
      }

      @keyframes imip-tap-v24 {
        0% {
          opacity: 1;
          transform:
            translate(-50%, -50%) scale(.65);
        }

        100% {
          opacity: 0;
          transform:
            translate(-50%, -50%) scale(1.28);
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .imip-tap-ring {
          animation-duration: 100ms;
        }
      }
    `;

    document.head.appendChild(style);
  }


  // ================================================
  // 2. LINGKARAN PENANDA SENTUHAN
  // ================================================

  function ring(x, y) {

    const dot = document.createElement("span");

    dot.className = "imip-tap-ring";

    dot.style.left = `${x}px`;
    dot.style.top = `${y}px`;

    document.body.appendChild(dot);

    dot.addEventListener(
      "animationend",
      () => dot.remove(),
      { once: true }
    );

    setTimeout(() => dot.remove(), 450);
  }


  // ================================================
  // 3. MENGUBAH WARNA TOMBOL SEMENTARA
  // ================================================

  function flashColor(
    element,
    highlight = "#FFD37A"
  ) {

    if (!element) return;

    const original =
      element.getAttribute("color");

    element.setAttribute(
      "color",
      highlight
    );

    setTimeout(() => {

      if (!element.isConnected) return;

      const current =
        element.getAttribute("color");

      // Jangan menimpa warna yang sudah
      // diperbarui oleh jawaban kuis.
      if (
        typeof current === "string" &&
        current.toLowerCase() ===
          highlight.toLowerCase()
      ) {

        if (original != null) {
          element.setAttribute(
            "color",
            original
          );
        }
      }

    }, 170);
  }


  // ================================================
  // 4. EFEK UNTUK HITBOX TRANSPARAN
  // ================================================

  function flashTransparentHit(element) {

    if (!element) return;

    const material =
      element.getAttribute("material");

    if (!material) return;

    const originalColor = material.color;
    const originalOpacity = material.opacity;

    // Bidang tombol yang tadinya transparan
    // terlihat oranye selama ditekan.
    element.setAttribute(
      "material",
      "color",
      "#FD9802"
    );

    element.setAttribute(
      "material",
      "opacity",
      0.25
    );

    setTimeout(() => {

      if (!element.isConnected) return;

      const current =
        element.getAttribute("material");

      if (
        current &&
        Math.abs(
          Number(current.opacity) - 0.25
        ) < 0.001
      ) {

        element.setAttribute(
          "material",
          "color",
          originalColor || "#FFFFFF"
        );

        element.setAttribute(
          "material",
          "opacity",
          originalOpacity == null
            ? 0
            : originalOpacity
        );
      }

    }, 170);
  }


  // ================================================
  // 5. EFEK SESUAI MODUL YANG DIBUKA
  // ================================================

  function flash3D(element, screen) {

    if (!element) return;


    // --------------------------------------------
    // KUIS K3 DAN KUIS PERATURAN PERUSAHAAN
    // --------------------------------------------

    if (screen === "quiz3d") {

      const id = element.id || "";

      // Pilihan jawaban A, B, C, D.
      if (
        id.startsWith("imipChoiceHit")
      ) {

        const number =
          id.replace("imipChoiceHit", "");

        flashColor(
          get(`imipChoiceFace${number}`),
          "#FDCA67"
        );
      }

      // Tombol MENU dalam kuis.
      else if (id === "imipQuizHomeHit") {

        const face =
          get("imipQuizHomeGroup")
            ?.querySelector("a-box");

        flashColor(
          face,
          "#C6F48D"
        );
      }

      // Tombol SOAL LANJUT / LIHAT HASIL.
      else if (id === "imipQuizNextHit") {

        const face =
          get("imipQuizNextFace");

        // Abu-abu berarti belum ada
        // jawaban yang dipilih.
        if (
          face?.getAttribute("color") !==
          "#C9CFCA"
        ) {

          flashColor(
            face,
            "#FFBE57"
          );
        }
      }

      return;
    }


    // --------------------------------------------
    // BELAJAR ALAT INDUSTRI IMIP
    // --------------------------------------------

    if (screen === "alat3d") {

      const action =
        element.dataset.action;

      flashColor(
        element,
        action === "alat-next"
          ? "#FFBD59"
          : "#C7F39A"
      );

      return;
    }


    // --------------------------------------------
    // WELCOME DAN EMPAT MENU UTAMA
    // --------------------------------------------

    if (
      screen === "menu" ||
      screen === "welcome"
    ) {

      flashTransparentHit(element);

      return;
    }


    // --------------------------------------------
    // TOMBOL KONTEN LAMA, JIKA DIGUNAKAN
    // --------------------------------------------

    if (element.hasAttribute("color")) {

      flashColor(element);

    } else {

      flashTransparentHit(element);
    }
  }


  // ================================================
  // 6. CEK ELEMEN TERLIHAT DI PAPAN AR
  // ================================================

  function visibleWithParents(element) {

    for (
      let node = element;
      node;
      node = node.parentElement
    ) {

      if (
        node.object3D &&
        !node.object3D.visible
      ) {
        return false;
      }

      if (node.id === "imipTarget") {
        break;
      }
    }

    return true;
  }


  // ================================================
  // 7. DETEKSI TOMBOL 3D YANG DITEKAN
  // ================================================

  function find3DTarget(scene, x, y) {

    const canvas = scene.canvas;

    if (
      !canvas ||
      !scene.camera
    ) {
      return null;
    }

    const rect =
      canvas.getBoundingClientRect();

    if (
      !rect.width ||
      !rect.height
    ) {
      return null;
    }

    const THREE =
      window.AFRAME?.THREE;

    if (!THREE) return null;

    const screen = state.screen;

    let candidates = [];


    // =====================================
    // WELCOME - MULAI
    // =====================================

    if (screen === "welcome") {

      candidates = [
        ...document.querySelectorAll(
          "#welcome3d .clickable[data-action]"
        )
      ];
    }


    // =====================================
    // EMPAT KARTU MENU UTAMA
    // =====================================

    else if (screen === "menu") {

      candidates = [
        ...document.querySelectorAll(
          "#menu3d .clickable[data-action]"
        )
      ];
    }


    // =====================================
    // BELAJAR ALAT INDUSTRI
    // =====================================

    else if (screen === "alat3d") {

      candidates = [
        ...document.querySelectorAll(
          '#imipAlatBoard .clickable[data-action^="alat-"]'
        )
      ];
    }


    // =====================================
    // KUIS PP / KUIS K3
    // =====================================

    else if (screen === "quiz3d") {

      candidates = [

        ...[0, 1, 2, 3].map(
          i => get(`imipChoiceHit${i}`)
        ),

        get("imipQuizHomeHit"),

        get("imipQuizNextHit")

      ].filter(Boolean);
    }


    // =====================================
    // KONTEN LEGACY (JIKA ADA)
    // =====================================

    else if (screen !== "learn") {

      candidates = [
        ...document.querySelectorAll(
          "#content3d .clickable[data-action]"
        )
      ];
    }


    // Hanya proses tombol yang aktif.
    const elements = candidates.filter(
      element => {

        if (
          !element.getObject3D?.("mesh") ||
          !visibleWithParents(element)
        ) {
          return false;
        }

        // Pada kuis, LANJUT baru aktif
        // setelah peserta memilih jawaban.
        if (
          screen === "quiz3d" &&
          element.id === "imipQuizNextHit" &&
          get("imipQuizNextFace")
            ?.getAttribute("color") === "#C9CFCA"
        ) {
          return false;
        }

        return true;
      }
    );

    if (!elements.length) {
      return null;
    }


    // =====================================
    // RAYCASTING DARI TITIK JARI
    // =====================================

    scene.object3D.updateMatrixWorld(
      true
    );

    scene.camera.updateMatrixWorld(
      true
    );

    const raycaster =
      new THREE.Raycaster();

    const pointer =
      new THREE.Vector2(

        ((x - rect.left) / rect.width)
          * 2 - 1,

        -((y - rect.top) / rect.height)
          * 2 + 1
      );

    raycaster.setFromCamera(
      pointer,
      scene.camera
    );


    const meshes = elements.map(
      element =>
        element.getObject3D("mesh")
    );

    const hits =
      raycaster.intersectObjects(
        meshes,
        false
      );

    if (!hits.length) {
      return null;
    }


    return elements.find(
      element =>
        element.getObject3D("mesh") ===
        hits[0].object
    ) || null;
  }


  // ================================================
  // 8. AKTIFKAN EFEK UNTUK SELURUH APLIKASI
  // ================================================

  function setup() {

    installStyle();


    // Cukup satu listener. Tombol HTML dan
    // objek AR yang dibuat kemudian juga
    // langsung mendapat efek.
    document.addEventListener(
      "pointerdown",
      event => {

        // Abaikan klik kanan mouse.
        if (
          event.pointerType === "mouse" &&
          event.button !== 0
        ) {
          return;
        }


        // ------------------------------------
        // TOMBOL HTML
        // ------------------------------------

        const button =
          event.target?.closest?.("button");

        if (
          button &&
          !button.disabled
        ) {

          button.classList.add(
            "imip-pressing"
          );

          ring(
            event.clientX,
            event.clientY
          );

          setTimeout(() => {

            button.classList.remove(
              "imip-pressing"
            );

          }, 175);

          return;
        }


        // ------------------------------------
        // BELAJAR K3 SUDAH MENGGUNAKAN V32
        // ------------------------------------

        if (
          !state.markerFound ||
          (
            state.screen === "learn" &&
            state.category === "k3"
          )
        ) {
          return;
        }


        // ------------------------------------
        // TOMBOL PADA KANVAS AR
        // ------------------------------------

        const scene =
          get("arScene");

        if (
          !scene ||
          event.target !== scene.canvas
        ) {
          return;
        }

        const hit =
          find3DTarget(
            scene,
            event.clientX,
            event.clientY
          );

        if (!hit) return;


        // Ubah warna tombol sebentar.
        flash3D(
          hit,
          state.screen
        );


        // Lingkaran sebagai konfirmasi
        // visual bahwa tombol tersentuh.
        ring(
          event.clientX,
          event.clientY
        );

      },
      {
        capture: true,
        passive: true
      }
    );
  }


  // ================================================
  // 20. INISIALISASI
  // ================================================

  if (
    document.readyState === "loading"
  ) {

    document.addEventListener(
      "DOMContentLoaded",
      setup
    );

  } else {

    setup();
  }

})();
