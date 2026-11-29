
"use strict";

// =====================================================
// IMIP QUIZ V20 - JAWABAN A B C D LANGSUNG DI PAPAN AR
// File baru: quiz-3d.js
// Welcome, menu, belajar K3, dan file GLB tidak diubah.
// =====================================================

(function () {

  // ================================================
  // 1. DATA SOAL K3 DAN PP
  // ================================================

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
          "Apa yang diperiksa sebelum memakai full-body harness?",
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
          "Jenis filter dan kecocokan wajah"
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
          "Harga paling rendah",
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
          "Apa fungsi pita reflektif pada rompi?",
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
          "Tipe sesuai kebisingan dan pas di telinga"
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
          "Jika ada kendala pekerjaan, karyawan sebaiknya?",
        options: [
          "Menyembunyikan kendala",
          "Mengabaikan masalah",
          "Melapor melalui jalur yang ditetapkan",
          "Mengubah prosedur tanpa izin"
        ],
        correct: 2
      }
    ]
  };


  // ================================================
  // 2. STATUS KUIS
  // ================================================

  const quiz = {
    category: null,
    index: 0,
    selected: null,
    score: 0,
    phase: "off"
  };


  // ================================================
  // 3. FUNGSI BANTUAN
  // ================================================

  const $ = id =>
    document.getElementById(id);

  const setVisible = (id, value) => {

    const element = $(id);

    if (element) {
      element.setAttribute(
        "visible",
        Boolean(value)
      );
    }
  };

  const setText = (id, value) => {

    const element = $(id);

    if (element) {
      element.setAttribute(
        "value",
        String(value)
      );
    }
  };


  // ================================================
  // 4. MEMBUAT PAPAN KUIS 3D
  // ================================================

  function buildBoard() {

    const target = $("imipTarget");

    if (
      !target ||
      $("imipQuiz3d")
    ) {
      return;
    }

    const board =
      document.createElement("a-entity");

    board.id = "imipQuiz3d";

    board.setAttribute(
      "position",
      "0 0.10 0.14"
    );

    board.setAttribute(
      "visible",
      "false"
    );

    board.innerHTML = `

      <a-entity
        id="imipQuizFloat"
        animation__float="
          property: position;
          from: 0 0 0;
          to: 0 0.010 0;
          dir: alternate;
          dur: 2600;
          loop: true;
          easing: easeInOutSine">

        <!-- PAPAN HIJAU -->
        <a-box
          position="0 0 -0.036"
          width="1.53"
          height="1.86"
          depth="0.080"
          color="#045B12">
        </a-box>

        <!-- BINGKAI ORANYE -->
        <a-box
          position="0 0 -0.003"
          width="1.49"
          height="1.82"
          depth="0.046"
          color="#FD9802">
        </a-box>

        <!-- DASAR PUTIH -->
        <a-plane
          position="0 0 0.029"
          width="1.44"
          height="1.77"
          color="#FFFFFF">
        </a-plane>


        <!-- =====================================
             HEADER KUIS
        ====================================== -->

        <a-box
          position="0 0.742 0.062"
          width="1.42"
          height="0.175"
          depth="0.035"
          color="#058901">
        </a-box>

        <a-text
          id="imipQuizHeading"
          value="LATIHAN SOAL K3"
          position="0 0.721 0.092"
          align="center"
          width="1.20"
          color="#FFFFFF">
        </a-text>

        <a-text
          id="imipQuizCount"
          value="SOAL 1 / 8"
          position="0 0.618 0.079"
          align="center"
          width="0.78"
          color="#058901">
        </a-text>


        <!-- =====================================
             AREA MODEL APD KIRI
        ====================================== -->

        <a-box
          position="-0.355 0.215 0.051"
          width="0.65"
          height="0.64"
          depth="0.034"
          color="#E5F5DB">
        </a-box>

        <a-plane
          position="-0.355 -0.034 0.075"
          width="0.54"
          height="0.024"
          color="#86D101">
        </a-plane>

        <!-- OBJEK APD GLB BERPUTAR -->
        <a-entity
          id="imipQuizAPDGroup"
          position="-0.355 0.215 0.222">

          <a-entity
            animation__turn="
              property: rotation;
              from: 0 0 0;
              to: 0 360 0;
              dur: 11000;
              loop: true;
              easing: linear">

            <a-entity
              id="imipQuizAPD"
              k3-apd-model="type: helmet">
            </a-entity>

          </a-entity>
        </a-entity>


        <!-- =====================================
             BUKU 3D UNTUK KUIS PP
        ====================================== -->

        <a-entity
          id="imipQuizBook"
          visible="false"
          position="-0.355 0.215 0.221"
          animation__turn="
            property: rotation;
            from: 0 -15 0;
            to: 0 15 0;
            dur: 2700;
            dir: alternate;
            loop: true;
            easing: easeInOutSine">

          <a-box
            width="0.35"
            height="0.45"
            depth="0.080"
            color="#058901">
          </a-box>

          <a-box
            position="0.024 0 0.045"
            width="0.29"
            height="0.40"
            depth="0.011"
            color="#FFFFFF">
          </a-box>

          <a-box
            position="-0.16 0 0.052"
            width="0.022"
            height="0.45"
            depth="0.015"
            color="#FD9802">
          </a-box>

          <a-text
            value="PP"
            align="center"
            width="0.40"
            position="0.025 -0.04 0.066"
            color="#058901">
          </a-text>

        </a-entity>


        <!-- NAMA MODEL 3D -->
        <a-text
          id="imipQuizObjectName"
          value="HELM KESELAMATAN"
          position="-0.355 -0.125 0.083"
          align="center"
          width="0.58"
          wrap-count="23"
          color="#376A3B">
        </a-text>


        <!-- =====================================
             AREA PERTANYAAN KANAN
        ====================================== -->

        <a-plane
          position="0.365 0.215 0.055"
          width="0.66"
          height="0.64"
          color="#F7FFF2">
        </a-plane>

        <a-plane
          position="0.065 0.215 0.068"
          width="0.013"
          height="0.55"
          color="#86D101">
        </a-plane>

        <a-text
          id="imipQuizCategory"
          value="KESELAMATAN KERJA"
          position="0.095 0.475 0.086"
          anchor="left"
          align="left"
          baseline="top"
          width="0.56"
          wrap-count="19"
          color="#058901">
        </a-text>

        <a-text
          id="imipQuizQuestion3d"
          value="Pertanyaan kuis tampil di sini."
          position="0.095 0.358 0.086"
          anchor="left"
          align="left"
          baseline="top"
          width="0.56"
          wrap-count="24"
          color="#184C2B">
        </a-text>


        <!-- =====================================
             PILIHAN A, B, C, D
             LANGSUNG DI PAPAN AR
        ====================================== -->

        ${[0, 1, 2, 3].map(i => {

          const x =
            (i % 2 === 0)
              ? -0.355
              : 0.355;

          const y =
            (i < 2)
              ? -0.295
              : -0.515;

          return `

            <a-entity
              id="imipChoice${i}"
              position="${x} ${y} 0">

              <!-- KARTU JAWABAN -->
              <a-box
                id="imipChoiceFace${i}"
                position="0 0 0.112"
                width="0.675"
                height="0.190"
                depth="0.017"
                color="#ECF9E6">
              </a-box>

              <!-- HURUF JAWABAN -->
              <a-text
                id="imipChoiceLetter${i}"
                value="${"ABCD"[i]}"
                position="-0.295 -0.008 0.138"
                align="center"
                baseline="center"
                width="0.27"
                color="#058901">
              </a-text>

              <!-- TEKS JAWABAN -->
              <a-text
                id="imipChoiceText${i}"
                value="Jawaban"
                position="-0.241 0 0.139"
                align="left"
                anchor="left"
                baseline="center"
                width="0.50"
                wrap-count="23"
                color="#184C2B">
              </a-text>

              <!-- AREA SENTUH LEBIH LUAS -->
              <a-plane
                id="imipChoiceHit${i}"
                position="0 0 0.176"
                width="0.692"
                height="0.205"
                material="
                  shader: flat;
                  color: #FFFFFF;
                  transparent: true;
                  opacity: 0.001;
                  depthWrite: false;
                  side: double">
              </a-plane>

            </a-entity>

          `;

        }).join("")}


        <!-- =====================================
             STATUS JAWABAN
        ====================================== -->

        <a-text
          id="imipQuizNotice"
          value="SENTUH SALAH SATU PILIHAN A - D"
          position="0 -0.660 0.086"
          align="center"
          width="1.30"
          wrap-count="48"
          color="#376A3B">
        </a-text>


        <!-- =====================================
             TOMBOL MENU
        ====================================== -->

        <a-entity
          id="imipQuizHomeGroup"
          position="-0.355 -0.772 0">

          <a-box
            position="0 0 0.116"
            width="0.670"
            height="0.178"
            depth="0.020"
            color="#86D101">
          </a-box>

          <a-text
            value="MENU"
            position="0 -0.012 0.143"
            align="center"
            baseline="center"
            width="0.55"
            color="#164B20">
          </a-text>

          <a-plane
            id="imipQuizHomeHit"
            position="0 0 0.178"
            width="0.692"
            height="0.196"
            material="
              shader: flat;
              transparent: true;
              opacity: 0.001;
              depthWrite: false;
              side: double">
          </a-plane>

        </a-entity>


        <!-- =====================================
             TOMBOL LANJUT
        ====================================== -->

        <a-entity
          id="imipQuizNextGroup"
          position="0.355 -0.772 0">

          <a-box
            id="imipQuizNextFace"
            position="0 0 0.116"
            width="0.670"
            height="0.178"
            depth="0.020"
            color="#C9CFCA">
          </a-box>

          <a-text
            id="imipQuizNextLabel"
            value="PILIH JAWABAN"
            position="0 -0.012 0.143"
            align="center"
            baseline="center"
            width="0.58"
            wrap-count="18"
            color="#FFFFFF">
          </a-text>

          <a-plane
            id="imipQuizNextHit"
            position="0 0 0.178"
            width="0.692"
            height="0.196"
            material="
              shader: flat;
              transparent: true;
              opacity: 0.001;
              depthWrite: false;
              side: double">
          </a-plane>

        </a-entity>

      </a-entity>
    `;

    target.appendChild(board);
  }


  // ================================================
  // 5. SISTEM SENTUH LANGSUNG PADA PAPAN AR
  // ================================================

  function installARTouch() {

    const scene = $("arScene");

    if (!scene) {
      return;
    }

    function attach() {

      const canvas = scene.canvas;

      if (
        !canvas ||
        canvas.dataset.imipQuizTouchV20
      ) {
        return;
      }

      canvas.dataset.imipQuizTouchV20 = "1";

      const raycaster =
        new AFRAME.THREE.Raycaster();

      const point =
        new AFRAME.THREE.Vector2();

      const targets = [
        ...[0, 1, 2, 3].map(i => ({
          id: `imipChoiceHit${i}`,
          action: i
        })),

        {
          id: "imipQuizHomeHit",
          action: "home"
        },

        {
          id: "imipQuizNextHit",
          action: "next"
        }
      ];


      // ======================================
      // EVENT SENTUH HP / KLIK MOUSE
      // ======================================

      canvas.addEventListener(
        "pointerup",
        (event) => {

          if (quiz.phase === "off") {
            return;
          }

          if (
            typeof state === "undefined" ||
            !state.markerFound
          ) {
            return;
          }

          if (
            !$("imipQuiz3d")?.object3D.visible
          ) {
            return;
          }

          if (
            event.pointerType === "mouse" &&
            event.button !== 0
          ) {
            return;
          }

          if (!scene.camera) {
            return;
          }

          const rect =
            canvas.getBoundingClientRect();

          if (
            !rect.width ||
            !rect.height
          ) {
            return;
          }

          // Mengubah koordinat sentuhan HP
          // menjadi koordinat raycaster 3D.

          point.x =
            ((event.clientX - rect.left) / rect.width)
            * 2 - 1;

          point.y =
            -((event.clientY - rect.top) / rect.height)
            * 2 + 1;


          // Perbarui matriks posisi objek AR
          // yang bergerak mengikuti logo IMIP.

          scene.object3D.updateMatrixWorld(true);

          scene.camera.updateMatrixWorld(true);

          raycaster.setFromCamera(
            point,
            scene.camera
          );


          // ==================================
          // KUMPULKAN BIDANG SENTUH
          // ==================================

          const meshes = [];

          const actions =
            new Map();

          targets.forEach(item => {

            const el = $(item.id);

            const mesh =
              el?.getObject3D("mesh");

            if (
              !mesh ||
              !el.object3D.visible
            ) {
              return;
            }

            meshes.push(mesh);

            actions.set(
              mesh.uuid,
              item.action
            );

          });


          // ==================================
          // CEK BIDANG YANG DISENTUH
          // ==================================

          const hits =
            raycaster.intersectObjects(
              meshes,
              false
            );

          if (!hits.length) {
            return;
          }

          const action =
            actions.get(
              hits[0].object.uuid
            );


          // ==================================
          // JALANKAN AKSI
          // ==================================

          if (Number.isInteger(action)) {

            answer(action);

          } else if (action === "home") {

            exit();

          } else if (action === "next") {

            next();

          }

        },
        {
          passive: true
        }
      );
    }


    // Jika kanvas sudah tersedia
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
  // 6. MENAMPILKAN PERTANYAAN
  // ================================================

  function renderQuestion() {

    const questions =
      DATA[quiz.category];

    const item =
      questions[quiz.index];

    const answered =
      quiz.selected !== null;


    // ======================================
    // JUDUL DAN NOMOR SOAL
    // ======================================

    setText(
      "imipQuizHeading",
      quiz.category === "k3"
        ? "LATIHAN SOAL K3"
        : "LATIHAN SOAL PP"
    );

    setText(
      "imipQuizCount",
      `SOAL ${quiz.index + 1} / ${questions.length}`
    );

    setText(
      "imipQuizCategory",
      quiz.category === "k3"
        ? "KESELAMATAN KERJA"
        : "PERATURAN PERUSAHAAN"
    );

    setText(
      "imipQuizQuestion3d",
      item.question
    );


    // ======================================
    // PERGANTIAN OBJEK 3D
    // ======================================

    const isK3 =
      quiz.category === "k3";

    setVisible(
      "imipQuizAPDGroup",
      isK3
    );

    setVisible(
      "imipQuizBook",
      !isK3
    );

    if (isK3) {

      const apd =
        (window.IMIP_K3_ITEMS || [])
          .find(
            x => x.type === item.model
          );

      setText(
        "imipQuizObjectName",
        apd
          ? apd.name
          : "OBJEK APD"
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

      setText(
        "imipQuizObjectName",
        "PERATURAN PERUSAHAAN"
      );

    }


    // ======================================
    // EMPAT PILIHAN JAWABAN
    // ======================================

    [0, 1, 2, 3].forEach(i => {

      setVisible(
        `imipChoice${i}`,
        true
      );

      setText(
        `imipChoiceText${i}`,
        item.options[i]
      );

      setText(
        `imipChoiceLetter${i}`,
        "ABCD"[i]
      );

      // Pilihan yang ditekan disorot oranye
      $("imipChoiceFace" + i).setAttribute(
        "color",
        quiz.selected === i
          ? "#FFE4A3"
          : "#ECF9E6"
      );

      $("imipChoiceLetter" + i).setAttribute(
        "color",
        quiz.selected === i
          ? "#AC5B00"
          : "#058901"
      );

    });


    // ======================================
    // STATUS JAWABAN
    // ======================================

    setText(
      "imipQuizNotice",
      answered
        ? `JAWABAN ${"ABCD"[quiz.selected]} TERSIMPAN`
        : "SENTUH SALAH SATU PILIHAN A - D"
    );


    // ======================================
    // TOMBOL LANJUT
    // ======================================

    setText(
      "imipQuizNextLabel",
      !answered
        ? "PILIH JAWABAN"
        : quiz.index === questions.length - 1
          ? "LIHAT HASIL"
          : "SOAL LANJUT"
    );

    $("imipQuizNextFace").setAttribute(
      "color",
      answered
        ? "#FD9802"
        : "#C9CFCA"
    );
  }


  // ================================================
  // 7. MEMILIH JAWABAN
  // ================================================

  function answer(index) {

    // Hanya boleh menjawab satu kali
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

    // Simpan jawaban
    quiz.selected = index;

    // Tambahkan skor hanya satu kali
    if (index === item.correct) {
      quiz.score++;
    }

    renderQuestion();
  }


  // ================================================
  // 8. LANJUT SOAL / ULANGI KUIS
  // ================================================

  function next() {

    // Pada hasil, tombol digunakan
    // untuk mengulangi kuis.

    if (quiz.phase === "result") {
      start(quiz.category);
      return;
    }

    // Tidak boleh lanjut tanpa menjawab
    if (
      quiz.phase !== "question" ||
      quiz.selected === null
    ) {
      return;
    }

    if (
      quiz.index <
      DATA[quiz.category].length - 1
    ) {

      quiz.index++;

      quiz.selected = null;

      renderQuestion();

    } else {

      showResult();

    }
  }


  // ================================================
  // 9. MENAMPILKAN HASIL KUIS
  // ================================================

  function showResult() {

    quiz.phase = "result";

    const total =
      DATA[quiz.category].length;

    const value = Math.round(
      (quiz.score / total) * 100
    );

    setText(
      "imipQuizHeading",
      "HASIL LATIHAN"
    );

    setText(
      "imipQuizCount",
      "LATIHAN SELESAI"
    );

    setText(
      "imipQuizCategory",
      "NILAI TES"
    );

    setText(
      "imipQuizQuestion3d",
      `NILAI ${value}. BENAR ${quiz.score} DARI ${total}.`
    );

    setText(
      "imipQuizObjectName",
      quiz.category === "k3"
        ? "HASIL KUIS K3"
        : "HASIL KUIS PP"
    );

    // Sembunyikan jawaban A-D
    [0, 1, 2, 3].forEach(i => {

      setVisible(
        `imipChoice${i}`,
        false
      );

    });

    setText(
      "imipQuizNotice",
      `BENAR ${quiz.score}  |  SALAH ${total - quiz.score}`
    );

    setText(
      "imipQuizNextLabel",
      "ULANGI KUIS"
    );

    $("imipQuizNextFace").setAttribute(
      "color",
      "#FD9802"
    );
  }


  // ================================================
  // 10. MEMULAI KUIS
  // ================================================

  function start(category) {

    if (
      !DATA[category] ||
      typeof state === "undefined" ||
      !state.started
    ) {
      return;
    }

    if (!$("imipQuiz3d")) {
      return;
    }

    quiz.category = category;

    quiz.index = 0;

    quiz.selected = null;

    quiz.score = 0;

    quiz.phase = "question";


    // Sinkronkan dengan aplikasi utama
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

      setVisible(
        id,
        false
      );

    });

    // Tampilkan papan kuis baru
    setVisible(
      "imipQuiz3d",
      true
    );

    // Sembunyikan kontrol kuis versi lama
    [
      "quizControls",
      "imipQuizOverlay",
      "touchDock",
      "startBackup"
    ].forEach(id => {

      const element = $(id);

      if (element) {
        element.hidden = true;
      }

    });

    renderQuestion();
  }


  // ================================================
  // 11. KEMBALI KE MENU
  // ================================================

  function exit() {

    if (quiz.phase === "off") {
      return;
    }

    quiz.phase = "off";

    quiz.category = null;

    setVisible(
      "imipQuiz3d",
      false
    );

    // Kembali menggunakan menu asli app.js
    if (
      typeof goHome === "function"
    ) {

      goHome();

    }
  }


  // ================================================
  // 12. INISIALISASI
  // ================================================

  function setup() {

    buildBoard();

    installARTouch();

    console.log(
      "IMIP QUIZ V20: Jawaban A-D tersedia langsung di papan AR"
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
