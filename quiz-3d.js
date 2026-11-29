
"use strict";

// =========================================================
// IMIP QUIZ V19 - QUIZ 3D (FILE TERPISAH)
// Papan AR + model GLB + pilihan A/B/C/D di layar HP.
// Menggunakan A-Frame, MindAR, dan komponen k3-apd-model.
// Tidak mengubah menu, pembelajaran K3, atau k3-learn-3d.js.
// =========================================================

(function () {

  // ========================================
  // 1. DATA SOAL
  // ========================================

  const DATA = {

    k3: [
      {
        model: "helmet",
        question:
          "Apa yang diperiksa sebelum memakai helm keselamatan?",
        options: [
          "Retakan dan suspensi helm",
          "Warna cat helm saja",
          "Jumlah stiker pada helm",
          "Merek sarung tangan"
        ],
        correct: 0
      },

      {
        model: "harness",
        question:
          "Apa yang diperiksa sebelum menggunakan full-body harness?",
        options: [
          "Warna tali pengikat",
          "Webbing, jahitan, dan pengait",
          "Merek helm keselamatan",
          "Jumlah kantong rompi"
        ],
        correct: 1
      },

      {
        model: "goggles",
        question:
          "Kacamata pelindung dipilih berdasarkan apa?",
        options: [
          "Warna gagangnya saja",
          "Harga pembeliannya",
          "Jenis bahaya terhadap mata",
          "Warna sepatu pekerja"
        ],
        correct: 2
      },

      {
        model: "respirator",
        question:
          "Apa yang penting saat memilih respirator kerja?",
        options: [
          "Bentuk yang paling menarik",
          "Ukuran terbesar untuk semua orang",
          "Filter apa pun selalu cocok",
          "Jenis filter, paparan, dan kecocokan wajah"
        ],
        correct: 3
      },

      {
        model: "gloves",
        question:
          "Apa dasar memilih sarung tangan pelindung?",
        options: [
          "Risiko dan jenis pekerjaan",
          "Warna sarung tangan",
          "Harga yang paling rendah",
          "Ukuran yang paling besar"
        ],
        correct: 0
      },

      {
        model: "boots",
        question:
          "Apa yang perlu diperiksa pada sepatu keselamatan?",
        options: [
          "Kotak kemasannya",
          "Kondisi sol dan pelindung kaki",
          "Warna tali sepatu",
          "Jumlah tulisan pada sepatu"
        ],
        correct: 1
      },

      {
        model: "vest",
        question:
          "Apa fungsi utama pita reflektif pada rompi?",
        options: [
          "Menyaring debu kerja",
          "Mencegah benturan kepala",
          "Membantu pekerja terlihat",
          "Mengurangi kebisingan"
        ],
        correct: 2
      },

      {
        model: "earmuffs",
        question:
          "Bagaimana agar ear muff bekerja dengan baik?",
        options: [
          "Melepas bantalan telinga",
          "Menggunakan satu sisi saja",
          "Memilih berdasarkan warna",
          "Memilih tipe sesuai kebisingan dan memasangnya rapat"
        ],
        correct: 3
      }
    ],

    pp: [
      {
        question:
          "Apa fungsi utama Peraturan Perusahaan?",
        options: [
          "Mengatur hak dan kewajiban kerja",
          "Menentukan spesifikasi mesin",
          "Menggantikan seluruh prosedur K3",
          "Menetapkan harga produk"
        ],
        correct: 0
      },

      {
        question:
          "Jika berhalangan hadir, apa langkah yang tepat?",
        options: [
          "Meminta teman mengisi absensi",
          "Memberi kabar sesuai ketentuan",
          "Tidak memberi informasi",
          "Menunggu sampai ditegur"
        ],
        correct: 1
      },

      {
        question:
          "Jika ada kendala pekerjaan, sebaiknya karyawan?",
        options: [
          "Menyembunyikan kendala",
          "Mengabaikan masalah",
          "Melapor lewat jalur yang ditetapkan",
          "Mengubah prosedur tanpa izin"
        ],
        correct: 2
      }
    ]
  };


  // ========================================
  // 2. STATUS KUIS
  // ========================================

  const quiz = {
    category: null,
    index: 0,
    selected: null,
    score: 0,
    phase: "question"
  };


  // ========================================
  // 3. HELPER
  // ========================================

  const $ = (id) =>
    document.getElementById(id);

  const showAR = (id, value) => {
    const el = $(id);

    if (el) {
      el.setAttribute("visible", value);
    }
  };

  const textAR = (id, value) => {
    const el = $(id);

    if (el) {
      el.setAttribute("value", String(value));
    }
  };


  // ========================================
  // 4. MEMBUAT PAPAN KUIS 3D
  // ========================================

  function buildBoard() {

    const target = $("imipTarget");

    if (!target || $("imipQuiz3d")) {
      return;
    }

    const board =
      document.createElement("a-entity");

    board.id = "imipQuiz3d";

    board.setAttribute(
      "position",
      "0 0.23 0.14"
    );

    board.setAttribute(
      "visible",
      false
    );

    board.innerHTML = `

      <a-entity
        animation__float="
          property: position;
          from: 0 0 0;
          to: 0 0.012 0;
          dir: alternate;
          dur: 2700;
          loop: true;
          easing: easeInOutSine">

        <!-- PAPAN UTAMA HIJAU -->
        <a-box
          position="0 0 -0.035"
          width="1.52"
          height="1.23"
          depth="0.085"
          color="#045B12">
        </a-box>

        <!-- LAPISAN ORANYE -->
        <a-box
          position="0 0 -0.004"
          width="1.48"
          height="1.19"
          depth="0.047"
          color="#FD9802">
        </a-box>

        <!-- PERMUKAAN PUTIH -->
        <a-plane
          position="0 0 0.028"
          width="1.43"
          height="1.14"
          color="#FFFFFF">
        </a-plane>

        <!-- HEADER -->
        <a-box
          position="0 0.458 0.064"
          width="1.42"
          height="0.18"
          depth="0.035"
          color="#058901">
        </a-box>

        <a-text
          id="imipQuizHeading"
          value="LATIHAN SOAL K3"
          position="0 0.441 0.095"
          width="1.16"
          align="center"
          color="#FFFFFF">
        </a-text>

        <a-text
          id="imipQuizCount"
          value="SOAL 1 / 8"
          position="0 0.339 0.078"
          width="0.80"
          align="center"
          color="#058901">
        </a-text>

        <!-- AREA OBJEK KIRI -->
        <a-box
          position="-0.35 -0.047 0.052"
          width="0.65"
          height="0.66"
          depth="0.036"
          color="#E5F5DB">
        </a-box>

        <a-plane
          position="-0.35 -0.31 0.076"
          width="0.54"
          height="0.026"
          color="#86D101">
        </a-plane>

        <!-- OBJEK APD 3D REALISTIS -->
        <a-entity
          id="imipQuizAPDGroup"
          position="-0.35 -0.047 0.23">

          <a-entity
            animation__rotate="
              property: rotation;
              from: 0 0 0;
              to: 0 360 0;
              dur: 13000;
              loop: true;
              easing: linear">

            <a-entity
              id="imipQuizAPD"
              k3-apd-model="type: helmet">
            </a-entity>

          </a-entity>
        </a-entity>

        <!-- BUKU 3D UNTUK SOAL PP -->
        <a-entity
          id="imipQuizBook"
          position="-0.35 -0.047 0.23"
          visible="false"
          animation__rotate="
            property: rotation;
            from: 0 -15 0;
            to: 0 15 0;
            dir: alternate;
            dur: 2500;
            loop: true;
            easing: easeInOutSine">

          <a-box
            width="0.34"
            height="0.45"
            depth="0.075"
            color="#058901">
          </a-box>

          <a-box
            position="0.018 0 0.044"
            width="0.29"
            height="0.40"
            depth="0.012"
            color="#FFFFFF">
          </a-box>

          <a-box
            position="-0.15 0 0.053"
            width="0.023"
            height="0.45"
            depth="0.012"
            color="#FD9802">
          </a-box>

          <a-text
            value="PP"
            align="center"
            width="0.44"
            position="0 -0.04 0.064"
            color="#058901">
          </a-text>

        </a-entity>

        <!-- NAMA MODEL -->
        <a-text
          id="imipQuizObjectName"
          value="HELM KESELAMATAN"
          position="-0.35 -0.405 0.085"
          width="0.62"
          wrap-count="24"
          align="center"
          color="#376A3B">
        </a-text>

        <!-- PANEL PERTANYAAN KANAN -->
        <a-plane
          position="0.37 -0.047 0.055"
          width="0.66"
          height="0.66"
          color="#F7FFF2">
        </a-plane>

        <a-plane
          position="0.066 -0.047 0.067"
          width="0.013"
          height="0.56"
          color="#86D101">
        </a-plane>

        <a-text
          id="imipQuizCategory"
          value="KESELAMATAN KERJA"
          position="0.10 0.220 0.086"
          width="0.55"
          anchor="left"
          align="left"
          baseline="top"
          wrap-count="20"
          color="#058901">
        </a-text>

        <a-text
          id="imipQuizQuestion3d"
          value="Pertanyaan tampil di sini."
          position="0.10 0.108 0.087"
          width="0.55"
          anchor="left"
          align="left"
          baseline="top"
          wrap-count="24"
          color="#184C2B">
        </a-text>

        <!-- PETUNJUK -->
        <a-text
          value="PILIH JAWABAN A, B, C ATAU D DI LAYAR HP"
          position="0 -0.50 0.080"
          width="1.18"
          align="center"
          color="#367447">
        </a-text>

      </a-entity>
    `;

    target.appendChild(board);
  }


  // ========================================
  // 5. MEMBUAT TOMBOL JAWABAN HTML
  // ========================================

  function buildControls() {

    if ($("imipQuizOverlay")) {
      return;
    }

    const style =
      document.createElement("style");

    style.textContent = `

      #imipQuizOverlay {
        position: fixed;
        z-index: 100002;
        left: 10px;
        right: 10px;

        bottom: max(
          12px,
          env(safe-area-inset-bottom)
        );

        max-width: 570px;
        max-height: 52dvh;

        margin: 0 auto;
        overflow-y: auto;
        padding: 12px;

        box-sizing: border-box;
        border: 2px solid #FD9802;
        border-radius: 17px;

        background: rgba(
          255, 255, 255, 0.97
        );

        box-shadow:
          0 10px 30px rgba(0,0,0,0.24);

        color: #184C2B;

        font-family: Arial, sans-serif;
        pointer-events: auto;
      }

      #imipQuizOverlay[hidden],
      #imipQuizResult[hidden],
      #imipQuizAnswers[hidden] {
        display: none !important;
      }

      #imipQuizMobileQuestion {
        margin: 0 0 9px;

        font-size: 13px;
        font-weight: 700;
        line-height: 1.35;

        text-align: center;
        color: #184C2B;
      }

      #imipQuizAnswers {
        display: grid;

        grid-template-columns:
          repeat(2, minmax(0, 1fr));

        gap: 9px;
      }

      #imipQuizOverlay .imipAnswer {
        display: flex;
        align-items: center;
        gap: 7px;

        width: 100%;
        min-height: 72px;
        padding: 8px;

        box-sizing: border-box;
        background: #F5FFF0;

        border: 2px solid #C2DFAF;
        border-radius: 12px;

        color: #164B20;
        text-align: left;

        font: 700 clamp(
          12px,
          3.25vw,
          15px
        )/1.25 Arial, sans-serif;

        cursor: pointer;
        touch-action: manipulation;

        -webkit-tap-highlight-color:
          transparent;

        overflow-wrap: anywhere;
      }

      #imipQuizOverlay .imipAnswer .letter {
        display: inline-flex;
        flex: 0 0 30px;

        align-items: center;
        justify-content: center;

        height: 30px;

        border-radius: 8px;

        background: #058901;
        color: #FFFFFF;

        font-size: 17px;
      }

      #imipQuizOverlay
      .imipAnswer[aria-pressed="true"] {
        background: #FFF0C9;
        border-color: #FD9802;
      }

      #imipQuizOverlay
      .imipAnswer[aria-pressed="true"]
      .letter {
        background: #FD9802;
      }

      #imipQuizOverlay
      .imipAnswer:active:not(:disabled) {
        transform: scale(0.98);
      }

      #imipQuizOverlay
      .imipAnswer:disabled:not(
        [aria-pressed="true"]
      ) {
        opacity: 0.66;
      }

      #imipQuizFeedback {
        margin: 9px 0 0;

        text-align: center;
        color: #376A3B;

        font-size: 12px;
        font-weight: 700;
      }

      #imipQuizFooter {
        display: grid;

        grid-template-columns:
          .9fr 1.2fr;

        gap: 9px;
        margin-top: 10px;
      }

      #imipQuizFooter button {
        min-height: 54px;
        padding: 9px 6px;

        border: 0;
        border-radius: 12px;

        font: 800 14px Arial, sans-serif;

        cursor: pointer;
        touch-action: manipulation;
      }

      #imipQuizHome {
        background: #86D101;
        color: #164B20;
      }

      #imipQuizNext {
        background: #FD9802;
        color: #FFFFFF;
      }

      #imipQuizNext:disabled {
        opacity: 0.45;
        cursor: default;
      }

      #imipQuizOverlay button:focus-visible {
        outline: 3px solid #058901;
        outline-offset: 2px;
      }

      #imipQuizResult {
        padding: 10px 4px 4px;
        text-align: center;
      }

      #imipQuizResult strong {
        font-size: 28px;
        color: #058901;
      }

      #imipQuizResult p {
        margin: 6px 0;
        font-size: 14px;
      }

      @media (max-height: 480px)
        and (orientation: landscape) {

        #imipQuizOverlay {
          max-height: 72dvh;
          padding: 7px;
          bottom: 4px;
        }

        #imipQuizOverlay .imipAnswer {
          min-height: 46px;
          padding: 5px;
        }

        #imipQuizFooter button {
          min-height: 42px;
        }
      }
    `;

    document.head.appendChild(style);

    // ======================================
    // MEMBUAT PANEL JAWABAN
    // ======================================

    const overlay =
      document.createElement("section");

    overlay.id = "imipQuizOverlay";
    overlay.hidden = true;

    overlay.setAttribute(
      "aria-label",
      "Kuis IMIP 3D"
    );

    overlay.innerHTML = `

      <p id="imipQuizMobileQuestion"></p>

      <div id="imipQuizAnswers">

        ${["A", "B", "C", "D"].map(
          (letter, i) => `

            <button
              type="button"
              class="imipAnswer"
              data-choice="${i}"
              aria-pressed="false">

              <span class="letter">
                ${letter}
              </span>

              <span id="imipQuizOption${i}">
              </span>

            </button>

          `
        ).join("")}

      </div>

      <p
        id="imipQuizFeedback"
        aria-live="polite">
      </p>

      <div
        id="imipQuizResult"
        hidden>
      </div>

      <div id="imipQuizFooter">

        <button
          type="button"
          id="imipQuizHome">
          MENU
        </button>

        <button
          type="button"
          id="imipQuizNext"
          disabled>
          PILIH JAWABAN
        </button>

      </div>
    `;

    document.body.appendChild(overlay);

    // ======================================
    // EVENT EMPAT TOMBOL
    // ======================================

    overlay.querySelectorAll(
      ".imipAnswer"
    ).forEach(button => {

      button.addEventListener(
        "click",
        () => {
          answer(
            Number(button.dataset.choice)
          );
        }
      );

    });

    $("imipQuizHome").addEventListener(
      "click",
      exit
    );

    $("imipQuizNext").addEventListener(
      "click",
      next
    );
  }


  // ========================================
  // 6. MENAMPILKAN SOAL
  // ========================================

  function renderQuestion() {

    const questions =
      DATA[quiz.category];

    const item =
      questions[quiz.index];

    const answered =
      quiz.selected !== null;

    // Nomor soal dan judul
    textAR(
      "imipQuizHeading",
      quiz.category === "k3"
        ? "LATIHAN SOAL K3"
        : "LATIHAN SOAL PP"
    );

    textAR(
      "imipQuizCount",
      `SOAL ${quiz.index + 1} / ${questions.length}`
    );

    textAR(
      "imipQuizCategory",
      quiz.category === "k3"
        ? "KESELAMATAN KERJA"
        : "PERATURAN PERUSAHAAN"
    );

    textAR(
      "imipQuizQuestion3d",
      item.question
    );

    // ======================================
    // MENAMPILKAN OBJEK 3D
    // ======================================

    const usingAPD =
      quiz.category === "k3";

    showAR(
      "imipQuizAPDGroup",
      usingAPD
    );

    showAR(
      "imipQuizBook",
      !usingAPD
    );

    if (usingAPD) {

      const object =
        (window.IMIP_K3_ITEMS || [])
          .find(
            x => x.type === item.model
          );

      textAR(
        "imipQuizObjectName",
        object ? object.name : "OBJEK APD"
      );

      const model =
        $("imipQuizAPD");

      if (model) {

        model.setAttribute(
          "k3-apd-model",
          "type",
          item.model
        );
      }

    } else {

      textAR(
        "imipQuizObjectName",
        "PERATURAN PERUSAHAAN"
      );
    }

    // ======================================
    // PERTANYAAN PADA HP
    // ======================================

    $("imipQuizMobileQuestion").textContent =
      `Soal ${quiz.index + 1}/${questions.length}: ${item.question}`;

    $("imipQuizResult").hidden = true;

    $("imipQuizAnswers").hidden = false;

    // ======================================
    // PILIHAN A, B, C, D
    // ======================================

    $("imipQuizOverlay")
      .querySelectorAll(".imipAnswer")
      .forEach((button, i) => {

        $(`imipQuizOption${i}`).textContent =
          item.options[i];

        // Kunci semua pilihan jika
        // satu jawaban sudah dipilih.
        button.disabled = answered;

        button.setAttribute(
          "aria-pressed",
          String(quiz.selected === i)
        );

      });

    $("imipQuizFeedback").textContent =
      answered
        ? `Jawaban ${"ABCD"[quiz.selected]} tersimpan.`
        : "Pilih satu jawaban. Jawaban akan dikunci setelah ditekan.";

    // ======================================
    // TOMBOL SOAL BERIKUTNYA
    // ======================================

    $("imipQuizNext").disabled =
      !answered;

    $("imipQuizNext").textContent =
      !answered
        ? "PILIH JAWABAN"
        : quiz.index === questions.length - 1
          ? "LIHAT HASIL"
          : "SOAL BERIKUTNYA";

    $("imipQuizOverlay").scrollTop = 0;
  }


  // ========================================
  // 7. MEMILIH JAWABAN
  // ========================================

  function answer(index) {

    if (
      quiz.phase !== "question" ||
      quiz.selected !== null
    ) {
      return;
    }

    const item =
      DATA[quiz.category]?.[quiz.index];

    if (
      !item ||
      !Number.isInteger(index) ||
      index < 0 ||
      index > 3
    ) {
      return;
    }

    // Jawaban langsung dikunci.
    quiz.selected = index;

    // Hanya satu kali menambah skor.
    if (index === item.correct) {
      quiz.score++;
    }

    renderQuestion();
  }


  // ========================================
  // 8. LANJUT SOAL / ULANGI
  // ========================================

  function next() {

    // Ulangi kuis dari hasil
    if (quiz.phase === "result") {
      start(quiz.category);
      return;
    }

    if (
      quiz.phase !== "question" ||
      quiz.selected === null
    ) {
      return;
    }

    const questions =
      DATA[quiz.category];

    if (
      quiz.index < questions.length - 1
    ) {

      quiz.index++;
      quiz.selected = null;

      renderQuestion();

    } else {

      showResult();

    }
  }


  // ========================================
  // 9. HASIL KUIS
  // ========================================

  function showResult() {

    quiz.phase = "result";

    const total =
      DATA[quiz.category].length;

    const value = Math.round(
      quiz.score * 100 / total
    );

    textAR(
      "imipQuizCount",
      "HASIL LATIHAN"
    );

    textAR(
      "imipQuizCategory",
      "LATIHAN SELESAI"
    );

    textAR(
      "imipQuizQuestion3d",
      `NILAI ${value}. Jawaban benar ${quiz.score} dari ${total}.`
    );

    $("imipQuizMobileQuestion").textContent =
      "HASIL LATIHAN";

    $("imipQuizAnswers").hidden = true;

    $("imipQuizFeedback").textContent =
      "";

    $("imipQuizResult").hidden = false;

    $("imipQuizResult").innerHTML = `
      <strong>NILAI ${value}</strong>
      <p>Benar: ${quiz.score} dari ${total} soal</p>
      <p>Salah: ${total - quiz.score} soal</p>
    `;

    $("imipQuizNext").disabled = false;

    $("imipQuizNext").textContent =
      "ULANGI KUIS";
  }


  // ========================================
  // 10. MEMULAI KUIS
  // ========================================

  function start(category) {

    if (
      !DATA[category] ||
      typeof state === "undefined" ||
      !state.started
    ) {
      return;
    }

    if (
      !$("imipQuiz3d") ||
      !$("imipQuizOverlay")
    ) {
      return;
    }

    quiz.category = category;
    quiz.index = 0;
    quiz.score = 0;
    quiz.selected = null;
    quiz.phase = "question";

    // Screen khusus modul kuis baru.
    state.screen = "quiz3d";
    state.category = category;

    state.questionIndex = 0;
    state.selectedAnswer = null;
    state.score = 0;

    // ======================================
    // SEMBUNYIKAN HALAMAN LAIN
    // ======================================

    [
      "welcome3d",
      "menu3d",
      "k3Learn3d",
      "content3d",
      "quiz3d"
    ].forEach(id => {
      showAR(id, false);
    });

    showAR(
      "imipQuiz3d",
      true
    );

    // Jika sempat memakai HTML V18,
    // sembunyikan kontrol lama.
    const oldControls =
      $("quizControls");

    if (oldControls) {
      oldControls.hidden = true;
    }

    const dock =
      $("touchDock");

    if (dock) {
      dock.hidden = true;
    }

    const backup =
      $("startBackup");

    if (backup) {
      backup.hidden = true;
    }

    $("imipQuizOverlay").hidden = false;

    renderQuestion();
  }


  // ========================================
  // 11. KEMBALI KE MENU
  // ========================================

  function exit() {

    if (
      quiz.phase !== "question" &&
      quiz.phase !== "result"
    ) {
      return;
    }

    $("imipQuizOverlay").hidden = true;

    showAR(
      "imipQuiz3d",
      false
    );

    quiz.phase = "off";
    quiz.category = null;

    // Memakai fungsi menu app.js lama.
    if (typeof goHome === "function") {
      goHome();
    }
  }


  // ========================================
  // 12. INISIALISASI
  // ========================================

  function setup() {

    buildBoard();
    buildControls();

    console.log(
      "IMIP QUIZ V19: quiz-3d.js siap"
    );
  }

  // Dipanggil dari app.js
  window.IMIPQuiz3D = {
    start,
    exit
  };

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
