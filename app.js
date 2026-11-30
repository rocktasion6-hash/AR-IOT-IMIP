
"use strict";

// =====================================================
// IMIP QUIZ - MINDAR app.js V25
// =====================================================
// 1. Welcome 3D
// 2. Menu Utama 3D
// 3. Belajar Alat Industri IMIP
// 4. Belajar K3 (8 model GLB APD)
// 5. Kuis Alat Industri (10 soal)
// 6. Kuis K3 (8 soal)
// 7. Efek tombol ditekan
//
// Materi adalah contoh pembelajaran akademik,
// bukan SOP resmi PT IRNC.
// =====================================================


// =====================================================
// 1. DATA MODUL LAMA
// Dipertahankan untuk kompatibilitas.
// Kuis yang aktif menggunakan quiz-3d.js V33.
// =====================================================

const modules = {

  pp: {
    name: "Peraturan Perusahaan",

    lessons: [
      {
        title: "Pengenalan PP",
        body:
          "Peraturan Perusahaan berisi ketentuan kerja, " +
          "hak, dan kewajiban yang perlu dipahami karyawan."
      },
      {
        title: "Kedisiplinan",
        body:
          "Karyawan perlu mengikuti aturan kehadiran, " +
          "waktu kerja, dan tata tertib yang berlaku."
      },
      {
        title: "Pelaporan",
        body:
          "Ketika terjadi kendala pekerjaan, laporkan " +
          "melalui jalur komunikasi yang telah ditetapkan."
      }
    ],

    questions: [
      {
        question: "Apa tujuan Peraturan Perusahaan?",
        options: [
          "Mengatur hak dan kewajiban",
          "Menghilangkan keselamatan",
          "Mengabaikan kedisiplinan"
        ],
        correct: 0
      },
      {
        question: "Apa yang dilakukan jika berhalangan hadir?",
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
          "Keselamatan dan Kesehatan Kerja bertujuan " +
          "membantu mencegah kecelakaan dan risiko kerja."
      },
      {
        title: "Penggunaan APD",
        body:
          "Gunakan Alat Pelindung Diri sesuai bahaya " +
          "dan jenis pekerjaan, serta periksa kondisinya."
      },
      {
        title: "Respons Alarm",
        body:
          "Saat alarm bahaya aktif, ikuti prosedur " +
          "darurat dan arahan petugas berwenang."
      }
    ],

    questions: [
      {
        question: "Apa tujuan penerapan K3?",
        options: [
          "Mempercepat pekerjaan saja",
          "Mencegah risiko kecelakaan",
          "Mengurangi penggunaan APD"
        ],
        correct: 1
      },
      {
        question:
          "Sebelum masuk area berbahaya, karyawan harus?",
        options: [
          "Memakai APD yang sesuai",
          "Mengabaikan risiko",
          "Melepas perlindungan"
        ],
        correct: 0
      },
      {
        question:
          "Saat alarm darurat aktif, apa tindakan yang tepat?",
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


// =====================================================
// 2. STATUS APLIKASI
// =====================================================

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


// =====================================================
// 3. FUNGSI BANTUAN
// =====================================================

const $ = id => document.getElementById(id);

function setText(id, value) {
  const el = $(id);

  if (el) {
    el.setAttribute("value", String(value));
  }
}

function setVisible(id, visible) {
  const el = $(id);

  if (el) {
    el.setAttribute("visible", Boolean(visible));
  }
}

function setDockOpen(open) {
  const dock = $("touchDock");
  const toggle = $("toggleDock");

  if (dock) {
    dock.classList.toggle("collapsed", !open);
  }

  if (toggle) {
    toggle.textContent = open ? "−" : "+";
  }
}

function clearButtons() {
  $("touchActions")?.replaceChildren();
}

function addButton(
  text,
  callback,
  primary = false,
  selected = false
) {
  const button = document.createElement("button");

  button.type = "button";
  button.textContent = text;

  if (primary) {
    button.classList.add("primary");
  }

  if (selected) {
    button.classList.add("selected");
  }

  button.addEventListener("click", callback);

  $("touchActions")?.append(button);

  return button;
}

function describe(text) {
  const el = $("dockDescription");

  if (el) {
    el.textContent = text;
  }
}


// =====================================================
// 4. MEMULAI PENGALAMAN AR
// =====================================================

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

  const status = $("markerStatus");

  if (status) {
    status.textContent = "Pilih menu IMIP QUIZ";
  }

  syncStartBackup();
}


// =====================================================
// 5. MEMBUKA MODUL
// =====================================================

function openModule(screen, category) {

  if (
    !state.started ||
    !modules[category] ||
    !["learn", "quiz"].includes(screen)
  ) {
    return;
  }


  // ===========================================
  // BELAJAR ALAT INDUSTRI
  // Aksi lama learn-pp tetap dipertahankan.
  // ===========================================

  if (
    screen === "learn" &&
    category === "pp"
  ) {

    if (
      typeof window.IMIPAlat3D?.start === "function"
    ) {

      window.IMIPAlat3D.start();

    } else {

      console.error(
        "alat-learn-3d.js belum dimuat. " +
        "Periksa index.html."
      );
    }

    return;
  }


  // ===========================================
  // KUIS ALAT INDUSTRI DAN KUIS K3
  //
  // quiz-pp tetap dipakai sebagai routing.
  // quiz-3d.js V33 mengubah pp menjadi alat.
  // ===========================================

  if (screen === "quiz") {

    if (
      typeof window.IMIPQuiz3D?.start === "function"
    ) {

      window.IMIPQuiz3D.start(category);

    } else {

      console.error(
        "quiz-3d.js V33 belum dimuat. " +
        "Periksa index.html."
      );
    }

    return;
  }


  // ===========================================
  // BELAJAR K3
  // ===========================================

  state.screen = screen;
  state.category = category;

  state.lessonIndex = 0;
  state.questionIndex = 0;

  state.selectedAnswer = null;
  state.score = 0;

  setDockOpen(
    !(screen === "learn" && category === "k3")
  );

  render();
}


// =====================================================
// 6. KEMBALI KE MENU UTAMA
// =====================================================

function goHome() {

  if (!state.started) {
    return;
  }

  // Sembunyikan modul tambahan.
  setVisible("imipAlatBoard", false);
  setVisible("imipQuiz3d", false);

  const alatNav = $("alatNav");

  if (alatNav) {
    alatNav.hidden = true;
  }

  const quizOverlay = $("imipQuizOverlay");

  if (quizOverlay) {
    quizOverlay.hidden = true;
  }

  // Reset data.
  state.screen = "menu";
  state.category = null;

  state.lessonIndex = 0;
  state.questionIndex = 0;

  state.selectedAnswer = null;
  state.score = 0;

  setDockOpen(false);

  render();
}


// =====================================================
// 7. JAWABAN KUIS LAMA
// Hanya untuk kompatibilitas.
// =====================================================

function chooseAnswer(index) {

  if (
    state.screen !== "quiz" ||
    state.selectedAnswer !== null
  ) {
    return;
  }

  const question =
    modules[state.category]
      ?.questions[state.questionIndex];

  if (
    !question ||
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


// =====================================================
// 8. PINDAH KE MATERI ATAU SOAL BERIKUTNYA
// =====================================================

function nextStep() {

  const mod = modules[state.category];

  if (!mod) {
    return;
  }


  // ===========================================
  // BELAJAR K3: 8 MODEL APD
  // ===========================================

  if (
    state.screen === "learn" &&
    state.category === "k3"
  ) {

    const count =
      (window.IMIP_K3_ITEMS || []).length;

    if (!count) {
      return;
    }

    if (state.lessonIndex < count - 1) {

      state.lessonIndex++;
      render();

    } else {

      // Setelah APD terakhir masuk kuis K3.
      openModule("quiz", "k3");

    }

    return;
  }


  // ===========================================
  // MATERI LEGACY
  // ===========================================

  if (state.screen === "learn") {

    if (
      state.lessonIndex <
      mod.lessons.length - 1
    ) {

      state.lessonIndex++;
      render();

    } else {

      openModule("quiz", state.category);

    }
  }


  // ===========================================
  // KUIS LEGACY
  // ===========================================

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


  // ===========================================
  // HASIL KUIS LEGACY
  // ===========================================

  else if (state.screen === "result") {

    openModule("quiz", state.category);

  }
}


// =====================================================
// 9. AKSI TOMBOL AR
// =====================================================

function handleAction(action) {

  // Tombol mulai.
  if (action === "start") {
    startExperience();
    return;
  }

  if (
    !state.started ||
    typeof action !== "string"
  ) {
    return;
  }


  // ===========================================
  // ROUTING EMPAT MENU UTAMA
  // ===========================================

  const menu = {
    "learn-pp": ["learn", "pp"],
    "learn-k3": ["learn", "k3"],

    // Routing lama tetap untuk kompatibilitas.
    "quiz-pp": ["quiz", "pp"],

    "quiz-k3": ["quiz", "k3"]
  };


  if (menu[action]) {

    if (state.screen === "menu") {
      openModule(...menu[action]);
    }

    return;
  }


  // ===========================================
  // KEMBALI KE MENU
  // ===========================================

  if (action === "home") {
    goHome();
    return;
  }


  // ===========================================
  // TOMBOL SEBELUMNYA BELAJAR K3
  // ===========================================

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


  // ===========================================
  // TOMBOL LANJUT
  // ===========================================

  if (action === "next") {
    nextStep();
    return;
  }


  // ===========================================
  // JAWABAN KUIS LEGACY
  // ===========================================

  if (action.startsWith("answer-")) {

    chooseAnswer(
      Number(action.slice(7))
    );
  }
}


// =====================================================
// 10. MENU UTAMA
// =====================================================

function renderMenu() {

  const title = $("dockTitle");

  if (title) {
    title.textContent = "Menu IMIP QUIZ";
  }

  describe(
    "Sentuh salah satu dari empat menu " +
    "pada logo IMIP, atau gunakan kontrol ini."
  );


  // MENU 1
  // BELAJAR ALAT INDUSTRI

  addButton(
    "Belajar Alat Industri IMIP",
    () => openModule("learn", "pp")
  );


  // MENU 2
  // BELAJAR K3

  addButton(
    "Belajar Keselamatan Kerja (K3)",
    () => openModule("learn", "k3")
  );


  // MENU 3
  // KUIS ALAT INDUSTRI IMIP

  addButton(
    "Kuis Alat Industri IMIP",
    () => openModule("quiz", "pp")
  );


  // MENU 4
  // KUIS K3

  addButton(
    "Kuis K3",
    () => openModule("quiz", "k3")
  );
}


// =====================================================
// 11. MATERI LAMA
// =====================================================

function renderLearn() {

  const mod = modules[state.category];

  const lesson =
    mod?.lessons[state.lessonIndex];

  if (!lesson) {
    return;
  }

  const last =
    state.lessonIndex ===
    mod.lessons.length - 1;

  const title = $("dockTitle");

  if (title) {
    title.textContent = mod.name;
  }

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


// =====================================================
// 12. BELAJAR K3 - APD GLB
// =====================================================

function renderK3Learn() {

  const items =
    window.IMIP_K3_ITEMS || [];

  const item =
    items[state.lessonIndex];

  if (!item) {

    const title = $("dockTitle");

    if (title) {
      title.textContent = "Belajar K3";
    }

    describe(
      "Data APD belum dimuat. " +
      "Periksa k3-learn-3d.js."
    );

    return;
  }


  const last =
    state.lessonIndex ===
    items.length - 1;


  const title = $("dockTitle");

  if (title) {

    title.textContent =
      `${item.name} (${state.lessonIndex + 1}/${items.length})`;
  }


  // NOMOR APD
  setText(
    "k3Counter",
    `OBJEK ${state.lessonIndex + 1} / ${items.length}`
  );


  // JUDUL APD
  setText(
    "k3ItemTitle",
    item.name
  );


  // PENJELASAN
  setText(
    "k3ItemDescription",
    item.description
  );


  // PEMERIKSAAN
  setText(
    "k3ItemCheck",
    `PERIKSA: ${item.check}`
  );


  // LABEL TOMBOL LANJUT
  setText(
    "k3NextLabel",
    last ? "MULAI SOAL" : "LANJUT"
  );


  // TOMBOL SEBELUMNYA
  setVisible(
    "k3PrevGroup",
    state.lessonIndex > 0
  );


  // MODEL APD GLB
  const model = $("k3Model3d");

  if (model) {

    model.setAttribute(
      "k3-apd-model",
      "type",
      item.type
    );
  }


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


// =====================================================
// 13. KUIS LEGACY
// Kuis aktif menggunakan quiz-3d.js V33.
// =====================================================

function renderQuiz() {

  const mod = modules[state.category];

  const question =
    mod?.questions[state.questionIndex];

  if (!question) {
    return;
  }


  const answered =
    state.selectedAnswer !== null;

  const last =
    state.questionIndex ===
    mod.questions.length - 1;


  const title = $("dockTitle");

  if (title) {
    title.textContent = mod.name;
  }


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


  question.options.forEach(
    (option, i) => {

      setText(
        `optionText${i}`,
        `${"ABC"[i]}. ${option}`
      );

      const el = $(`option${i}`);

      if (el) {

        el.setAttribute(
          "color",
          state.selectedAnswer === i
            ? "#FFD28B"
            : "#EBF8DC"
        );
      }

      const button = addButton(
        `${"ABC"[i]}. ${option}`,
        () => chooseAnswer(i),
        false,
        state.selectedAnswer === i
      );

      button.disabled = answered;
    }
  );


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


// =====================================================
// 14. HASIL LATIHAN LEGACY
// =====================================================

function renderResult() {

  const mod = modules[state.category];

  if (!mod) {
    return;
  }

  const total =
    mod.questions.length;

  const correct =
    state.score;

  const score =
    Math.round(
      correct / total * 100
    );


  const title = $("dockTitle");

  if (title) {
    title.textContent = "Hasil Latihan";
  }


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


// =====================================================
// 15. RENDER UTAMA
// =====================================================

function render() {

  // Sembunyikan papan jika tidak aktif.
  if (state.screen !== "alat3d") {
    setVisible("imipAlatBoard", false);
  }

  if (state.screen !== "quiz3d") {
    setVisible("imipQuiz3d", false);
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


  const oldContent =
    (
      state.screen === "learn" &&
      state.category === "pp"
    ) ||
    quiz ||
    state.screen === "result";


  // WELCOME
  setVisible(
    "welcome3d",
    welcome
  );


  // MENU
  setVisible(
    "menu3d",
    menu
  );


  // BELAJAR K3
  setVisible(
    "k3Learn3d",
    k3Learn
  );


  // KONTEN LEGACY
  setVisible(
    "content3d",
    oldContent
  );


  setVisible(
    "worldChoices",
    quiz
  );


  setVisible(
    "nextGroup",
    !welcome && !menu && !quiz
  );


  // PANEL KONTROL
  const touchDock = $("touchDock");

  if (touchDock) {

    touchDock.hidden =
      welcome ||
      k3Learn ||
      state.screen === "alat3d" ||
      state.screen === "quiz3d";
  }


  syncStartBackup();
  clearButtons();


  // Render sesuai halaman.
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


// =====================================================
// 16. TOMBOL MULAI CADANGAN
// =====================================================

function syncStartBackup() {

  const button = $("startBackup");

  if (button) {

    button.hidden = !(
      state.markerFound &&
      state.screen === "welcome"
    );
  }
}


// =====================================================
// 17. FALLBACK SENTUH TOMBOL MULAI
// =====================================================

function installPointerFallback(scene) {

  function attach() {

    const canvas = scene.canvas;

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


        const hit = $("start3dHit");

        const camera = scene.camera;

        if (
          !hit?.object3D ||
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


        // Perbarui matriks objek.
        hit.object3D.updateWorldMatrix(
          true,
          false
        );

        camera.updateMatrixWorld(true);


        // Empat sudut tombol.
        const vertices = [
          [-width / 2, -height / 2],
          [width / 2, -height / 2],
          [-width / 2, height / 2],
          [width / 2, height / 2]
        ];


        // Proyeksikan ke layar HP.
        const points = vertices.map(
          ([x, y]) => {

            const p =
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
                ((p.x + 1) / 2) *
                rect.width,

              y:
                rect.top +
                ((1 - p.y) / 2) *
                rect.height
            };
          }
        );


        if (
          !points.every(
            p =>
              Number.isFinite(p.x) &&
              Number.isFinite(p.y)
          )
        ) {
          return;
        }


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
      { once: true }
    );
  }
}


// =====================================================
// 18. INISIALISASI MINDAR
// =====================================================

function initialize() {

  const scene = $("arScene");

  const target = $("imipTarget");

  const status = $("markerStatus");


  if (!scene || !target) {

    console.error(
      "IMIP QUIZ: arScene atau imipTarget " +
      "tidak ditemukan."
    );

    return;
  }


  // =========================================
  // KAMERA SIAP
  // =========================================

  scene.addEventListener(
    "arReady",
    () => {

      if (status) {

        if (!state.markerFound) {
          status.textContent = "Scan logo IMIP";
        }

        status.classList.remove("error");
      }
    }
  );


  // =========================================
  // KAMERA ERROR
  // =========================================

  scene.addEventListener(
    "arError",
    () => {

      if (status) {

        status.textContent =
          "Gagal membuka kamera / target";

        status.classList.remove("found");
        status.classList.add("error");
      }
    }
  );


  // =========================================
  // MARKER DITEMUKAN
  // =========================================

  target.addEventListener(
    "targetFound",
    () => {

      state.markerFound = true;

      if (status) {

        status.classList.add("found");

        status.textContent =
          state.started
            ? "Logo IMIP terdeteksi"
            : "Sentuh tombol MULAI";
      }

      syncStartBackup();
    }
  );


  // =========================================
  // MARKER HILANG
  // =========================================

  target.addEventListener(
    "targetLost",
    () => {

      state.markerFound = false;

      if (status) {

        status.classList.remove("found");

        status.textContent =
          "Arahkan ke logo IMIP";
      }

      syncStartBackup();
    }
  );


  // Tombol MULAI cadangan.
  const startBackup = $("startBackup");

  if (startBackup) {

    startBackup.addEventListener(
      "click",
      startExperience
    );
  }


  // Fallback tombol welcome.
  installPointerFallback(scene);


  // =========================================
  // TOMBOL AR
  // =========================================

  document.querySelectorAll(
    ".clickable[data-action]"
  ).forEach(element => {

    element.addEventListener(
      "click",
      () => {

        if (state.markerFound) {

          handleAction(
            element.dataset.action
          );
        }
      }
    );
  });


  // =========================================
  // TOGGLE PANEL KONTROL
  // =========================================

  const toggle = $("toggleDock");

  if (toggle) {

    toggle.addEventListener(
      "click",
      () => {

        if (state.started) {

          setDockOpen(
            $("touchDock")?.classList.contains(
              "collapsed"
            )
          );
        }
      }
    );
  }


  // Tampilan awal.
  render();
}


// =====================================================
// 19. MENJALANKAN APLIKASI
// =====================================================

if (document.readyState === "loading") {

  document.addEventListener(
    "DOMContentLoaded",
    initialize
  );

} else {

  initialize();
}


// =====================================================
// 20. EFEK SAAT SEMUA TOMBOL DITEKAN
// =====================================================
// Sama seperti efek V24 sebelumnya.
// Hanya mengubah visual, bukan fungsi tombol.
// Belajar K3 tetap memakai sistem touch V32.
// =====================================================

(function installIMIPPressFeedback() {

  if (window.IMIPPressFeedbackV24) {
    return;
  }

  window.IMIPPressFeedbackV24 = true;

  const get = id =>
    document.getElementById(id);


  // =========================================
  // STYLE EFEK TOMBOL
  // =========================================

  function installStyle() {

    if (get("imip-feedback-style-v24")) {
      return;
    }

    const style =
      document.createElement("style");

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


  // =========================================
  // LINGKARAN PENANDA SENTUHAN
  // =========================================

  function ring(x, y) {

    const dot =
      document.createElement("span");

    dot.className = "imip-tap-ring";

    dot.style.left = `${x}px`;
    dot.style.top = `${y}px`;

    document.body.appendChild(dot);

    dot.addEventListener(
      "animationend",
      () => dot.remove(),
      { once: true }
    );

    setTimeout(
      () => dot.remove(),
      450
    );
  }


  // =========================================
  // EFEK WARNA
  // =========================================

  function flashColor(
    element,
    highlight = "#FFD37A"
  ) {

    if (!element) {
      return;
    }

    const original =
      element.getAttribute("color");

    element.setAttribute(
      "color",
      highlight
    );


    setTimeout(() => {

      if (!element.isConnected) {
        return;
      }

      const current =
        element.getAttribute("color");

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


  // =========================================
  // EFEK HITBOX TRANSPARAN
  // =========================================

  function flashTransparentHit(element) {

    if (!element) {
      return;
    }

    const material =
      element.getAttribute("material");

    if (!material) {
      return;
    }

    const originalColor =
      material.color;

    const originalOpacity =
      material.opacity;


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

      if (!element.isConnected) {
        return;
      }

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


  // =========================================
  // EFEK SESUAI MODUL
  // =========================================

  function flash3D(element, screen) {

    if (!element) {
      return;
    }


    // =====================================
    // KUIS ALAT INDUSTRI DAN KUIS K3
    // =====================================

    if (screen === "quiz3d") {

      const id = element.id || "";


      // PILIHAN A B C D
      if (
        id.startsWith("imipChoiceHit")
      ) {

        const number =
          id.replace(
            "imipChoiceHit",
            ""
          );

        flashColor(
          get(`imipChoiceFace${number}`),
          "#FDCA67"
        );
      }


      // TOMBOL MENU
      else if (id === "imipQuizHomeHit") {

        const face =
          get("imipQuizHomeGroup")
            ?.querySelector("a-box");

        flashColor(
          face,
          "#C6F48D"
        );
      }


      // TOMBOL SOAL LANJUT
      else if (id === "imipQuizNextHit") {

        const face =
          get("imipQuizNextFace");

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


    // =====================================
    // BELAJAR ALAT INDUSTRI
    // =====================================

    if (screen === "alat3d") {

      flashColor(
        element,
        element.dataset.action === "alat-next"
          ? "#FFBD59"
          : "#C7F39A"
      );

      return;
    }


    // =====================================
    // WELCOME DAN MENU UTAMA
    // =====================================

    if (
      screen === "menu" ||
      screen === "welcome"
    ) {

      flashTransparentHit(element);
      return;
    }


    // =====================================
    // KONTEN LAIN
    // =====================================

    if (element.hasAttribute("color")) {

      flashColor(element);

    } else {

      flashTransparentHit(element);

    }
  }


  // =========================================
  // CEK VISIBILITAS OBJEK 3D
  // =========================================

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


  // =========================================
  // DETEKSI TOMBOL 3D
  // =========================================

  function find3DTarget(scene, x, y) {

    const canvas = scene.canvas;

    if (
      !canvas ||
      !scene.camera ||
      !window.AFRAME?.THREE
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
      window.AFRAME.THREE;

    const screen = state.screen;

    let candidates = [];


    // WELCOME
    if (screen === "welcome") {

      candidates = [
        ...document.querySelectorAll(
          "#welcome3d .clickable[data-action]"
        )
      ];
    }


    // MENU UTAMA
    else if (screen === "menu") {

      candidates = [
        ...document.querySelectorAll(
          "#menu3d .clickable[data-action]"
        )
      ];
    }


    // BELAJAR ALAT INDUSTRI
    else if (screen === "alat3d") {

      candidates = [
        ...document.querySelectorAll(
          '#imipAlatBoard .clickable[data-action^="alat-"]'
        )
      ];
    }


    // KUIS ALAT INDUSTRI DAN K3
    else if (screen === "quiz3d") {

      candidates = [

        ...[0, 1, 2, 3].map(
          i => get(`imipChoiceHit${i}`)
        ),

        get("imipQuizHomeHit"),

        get("imipQuizNextHit")

      ].filter(Boolean);
    }


    // KONTEN LEGACY
    else if (screen !== "learn") {

      candidates = [
        ...document.querySelectorAll(
          "#content3d .clickable[data-action]"
        )
      ];
    }


    // =====================================
    // FILTER TOMBOL AKTIF
    // =====================================

    const elements =
      candidates.filter(element => {

        if (
          !element.getObject3D?.("mesh") ||
          !visibleWithParents(element)
        ) {
          return false;
        }


        // Tombol lanjut kuis belum aktif
        // jika jawaban belum dipilih.
        if (
          screen === "quiz3d" &&
          element.id === "imipQuizNextHit" &&
          get("imipQuizNextFace")
            ?.getAttribute("color") === "#C9CFCA"
        ) {
          return false;
        }

        return true;
      });


    if (!elements.length) {
      return null;
    }


    // =====================================
    // PROYEKSI SENTUHAN KE AR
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


    const meshes =
      elements.map(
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


  // =========================================
  // AKTIFKAN EFEK
  // =========================================

  function setup() {

    installStyle();


    document.addEventListener(
      "pointerdown",
      event => {

        if (
          event.pointerType === "mouse" &&
          event.button !== 0
        ) {
          return;
        }


        // =================================
        // TOMBOL HTML
        // =================================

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


        // =================================
        // BELAJAR K3 V32
        // Sudah punya efek sentuh sendiri.
        // =================================

        if (
          !state.markerFound ||
          (
            state.screen === "learn" &&
            state.category === "k3"
          )
        ) {
          return;
        }


        // =================================
        // TOMBOL KANVAS AR
        // =================================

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

        if (!hit) {
          return;
        }


        // Efek warna tombol.
        flash3D(
          hit,
          state.screen
        );


        // Penanda lingkaran sentuhan.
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


  // =========================================
  // INISIALISASI EFEK
  // =========================================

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