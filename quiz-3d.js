
"use strict";

// =====================================================
// IMIP QUIZ V33
// KUIS ALAT INDUSTRI IMIP + KUIS K3
// Pilihan A/B/C/D langsung di papan AR.
// Jawaban dapat diganti sebelum SOAL LANJUT.
// =====================================================

(function () {

  // =================================================
  // 1. DATA SOAL
  // =================================================

  const DATA = {

    // KUIS K3 TETAP 8 SOAL
    k3: [
      {
        model: "helmet",
        question: "Apa yang diperiksa sebelum memakai helm keselamatan?",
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
        question: "Apa yang diperiksa sebelum memakai full-body harness?",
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
        question: "Kacamata pelindung dipilih berdasarkan apa?",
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
        question: "Apa yang penting saat memilih respirator kerja?",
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
        question: "Apa dasar memilih sarung tangan pelindung?",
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
        question: "Apa yang perlu diperiksa pada sepatu keselamatan?",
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
        question: "Apa fungsi pita reflektif pada rompi?",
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
        question: "Bagaimana agar ear muff bekerja dengan baik?",
        options: [
          "Melepas bantalan telinga",
          "Menggunakan satu sisi saja",
          "Memilih berdasarkan warna",
          "Tipe sesuai kebisingan dan pas di telinga"
        ],
        correct: 3
      }
    ],

    // KUIS ALAT INDUSTRI - 10 SOAL
    alat: [
      {
        model: "excavator",
        name: "EXCAVATOR",
        question: "Untuk pekerjaan apa excavator terutama digunakan?",
        options: [
          "Menggali dan memindahkan material",
          "Mengukur suhu tungku",
          "Mengangkut pekerja",
          "Menyalurkan gas buang"
        ],
        correct: 0
      },
      {
        model: "conveyor",
        name: "CONVEYOR",
        question: "Apa bahaya utama saat bekerja dekat conveyor bergerak?",
        options: [
          "Cahaya reflektor",
          "Terjepit bagian bergerak",
          "Beban tergantung",
          "Gas buang cerobong"
        ],
        correct: 1
      },
      {
        model: "loader",
        name: "WHEEL LOADER",
        question: "Alat apa pada wheel loader yang digunakan untuk memuat material?",
        options: [
          "Garpu forklift",
          "Kait derek",
          "Bucket depan",
          "Pipa cerobong"
        ],
        correct: 2
      },
      {
        model: "crane",
        name: "CRANE",
        question: "Tindakan aman saat crane mengangkat beban adalah?",
        options: [
          "Berjalan di bawah beban",
          "Menarik beban dengan tangan",
          "Masuk ke zona angkat",
          "Menjauhi beban tergantung"
        ],
        correct: 3
      },
      {
        model: "furnace",
        name: "TUNGKU / FURNACE",
        question: "Bahaya khas di sekitar tungku industri adalah?",
        options: [
          "Panas ekstrem dan percikan",
          "Tepi kertas tajam",
          "Terpeleset di salju",
          "Silau layar komputer"
        ],
        correct: 0
      },
      {
        model: "boomtruck",
        name: "BOOM TRUCK",
        question: "Apa yang perlu dipastikan sebelum boom truck mengangkat beban?",
        options: [
          "Warna kabin sudah dicuci",
          "Penopang dan area kerja aman",
          "Bak truk selalu terbuka",
          "Semua pekerja mendekat"
        ],
        correct: 1
      },
      {
        model: "cerobong",
        name: "CEROBONG ASAP",
        question: "Apa fungsi utama cerobong pada fasilitas industri?",
        options: [
          "Mengangkat material curah",
          "Memindahkan beban",
          "Menyalurkan gas buang",
          "Menyimpan APD"
        ],
        correct: 2
      },
      {
        model: "dumptruck",
        name: "DUMP TRUCK",
        question: "Saat dump truck menurunkan material, apa yang penting diperhatikan?",
        options: [
          "Warna cat kendaraan",
          "Jumlah lampu kabin",
          "Tinggi pintu gudang",
          "Kestabilan permukaan tanah"
        ],
        correct: 3
      },
      {
        model: "forklift",
        name: "FORKLIFT",
        question: "Apa yang harus diperhatikan ketika forklift mengangkat muatan?",
        options: [
          "Kapasitas dan kestabilan muatan",
          "Warna garpu forklift",
          "Jumlah kursi penumpang",
          "Panjang cerobong"
        ],
        correct: 0
      },
      {
        model: "bulldozer",
        name: "BULLDOZER",
        question: "Apa fungsi blade di bagian depan bulldozer?",
        options: [
          "Menyaring udara",
          "Mendorong dan meratakan material",
          "Mengangkat orang",
          "Mengukur suhu tungku"
        ],
        correct: 1
      }
    ]
  };


  // =================================================
  // 2. STATUS KUIS
  // =================================================

  const quiz = {
    category: null,
    index: 0,
    selected: null,
    score: 0,
    phase: "off"
  };

  const $ = id =>
    document.getElementById(id);

  function setVisible(id, value) {
    const element = $(id);

    if (element) {
      element.setAttribute(
        "visible",
        Boolean(value)
      );
    }
  }

  function setText(id, value) {
    const element = $(id);

    if (element) {
      element.setAttribute(
        "value",
        String(value)
      );
    }
  }


  // =================================================
  // 3. MEMBUAT PAPAN KUIS AR
  // =================================================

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

        <!-- LATAR PUTIH -->
        <a-plane
          position="0 0 0.029"
          width="1.44"
          height="1.77"
          color="#FFFFFF">
        </a-plane>

        <!-- HEADER -->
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


        <!-- AREA MODEL DI SEBELAH KIRI -->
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


        <!-- MODEL GLB KUIS K3 -->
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


        <!-- MODEL GLB KUIS ALAT INDUSTRI -->
        <a-entity
          id="imipQuizMachineGroup"
          visible="false"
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
              id="imipQuizMachine"
              imip-alat-glb="type: excavator">
            </a-entity>

          </a-entity>
        </a-entity>


        <!-- NAMA OBJEK -->
        <a-text
          id="imipQuizObjectName"
          value="HELM KESELAMATAN"
          position="-0.355 -0.125 0.083"
          align="center"
          width="0.58"
          wrap-count="23"
          color="#376A3B">
        </a-text>


        <!-- AREA PERTANYAAN -->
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


        <!-- PILIHAN JAWABAN A / B / C / D -->
        ${[0, 1, 2, 3].map(i => {

          const x =
            i % 2 === 0
              ? -0.355
              : 0.355;

          const y =
            i < 2
              ? -0.295
              : -0.515;

          return `

            <a-entity
              id="imipChoice${i}"
              position="${x} ${y} 0">

              <a-box
                id="imipChoiceFace${i}"
                position="0 0 0.112"
                width="0.675"
                height="0.190"
                depth="0.017"
                color="#ECF9E6">
              </a-box>

              <a-text
                id="imipChoiceLetter${i}"
                value="${"ABCD"[i]}"
                position="-0.295 -0.008 0.138"
                align="center"
                baseline="center"
                width="0.27"
                color="#058901">
              </a-text>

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


        <!-- INFORMASI PILIHAN -->
        <a-text
          id="imipQuizNotice"
          value="SENTUH SALAH SATU PILIHAN A - D"
          position="0 -0.660 0.086"
          align="center"
          width="1.30"
          wrap-count="48"
          color="#376A3B">
        </a-text>


        <!-- TOMBOL MENU -->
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


        <!-- TOMBOL SOAL LANJUT -->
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


  // =================================================
  // 4. SISTEM SENTUH PADA PAPAN AR
  // =================================================

  function installARTouch() {

    const scene = $("arScene");

    if (!scene) return;

    function attach() {

      const canvas = scene.canvas;

      if (
        !canvas ||
        canvas.dataset.imipQuizTouchV33
      ) {
        return;
      }

      canvas.dataset.imipQuizTouchV33 = "1";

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


      canvas.addEventListener(
        "pointerup",
        event => {

          if (quiz.phase === "off") return;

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

          if (!scene.camera) return;


          const rect =
            canvas.getBoundingClientRect();

          if (
            !rect.width ||
            !rect.height
          ) {
            return;
          }


          // POSISI SENTUHAN HP
          point.x =
            ((event.clientX - rect.left) / rect.width)
            * 2 - 1;

          point.y =
            -((event.clientY - rect.top) / rect.height)
            * 2 + 1;


          // UPDATE POSISI PAPAN YANG BERGERAK
          scene.object3D.updateMatrixWorld(
            true
          );

          scene.camera.updateMatrixWorld(
            true
          );

          raycaster.setFromCamera(
            point,
            scene.camera
          );


          const meshes = [];
          const actions = new Map();


          targets.forEach(item => {

            const element = $(item.id);

            const mesh =
              element?.getObject3D("mesh");

            if (
              !mesh ||
              !element.object3D.visible
            ) {
              return;
            }

            meshes.push(mesh);

            actions.set(
              mesh.uuid,
              item.action
            );
          });


          const hits =
            raycaster.intersectObjects(
              meshes,
              false
            );

          if (!hits.length) return;

          const action =
            actions.get(
              hits[0].object.uuid
            );


          // PILIH JAWABAN A B C D
          if (Number.isInteger(action)) {

            answer(action);

          }

          // KEMBALI KE MENU
          else if (action === "home") {

            exit();

          }

          // LANJUT ATAU LIHAT HASIL
          else if (action === "next") {

            next();

          }
        },
        { passive: true }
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


  // =================================================
  // 5. MENAMPILKAN SOAL
  // =================================================

  function renderQuestion() {

    const questions =
      DATA[quiz.category];

    const item =
      questions && questions[quiz.index];

    if (!item) return;

    const isK3 =
      quiz.category === "k3";

    const answered =
      quiz.selected !== null;


    // JUDUL KUIS
    setText(
      "imipQuizHeading",
      isK3
        ? "LATIHAN SOAL K3"
        : "KUIS ALAT INDUSTRI IMIP"
    );


    // NOMOR SOAL
    setText(
      "imipQuizCount",
      `SOAL ${quiz.index + 1} / ${questions.length}`
    );


    // KATEGORI
    setText(
      "imipQuizCategory",
      isK3
        ? "KESELAMATAN KERJA"
        : "ALAT INDUSTRI IMIP"
    );


    // PERTANYAAN
    setText(
      "imipQuizQuestion3d",
      item.question
    );


    // PILIH MODEL GLB SESUAI KUIS
    setVisible(
      "imipQuizAPDGroup",
      isK3
    );

    setVisible(
      "imipQuizMachineGroup",
      !isK3
    );


    if (isK3) {

      const apd =
        (window.IMIP_K3_ITEMS || []).find(
          x => x.type === item.model
        );

      setText(
        "imipQuizObjectName",
        apd ? apd.name : "OBJEK APD"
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
        item.name
      );

      const model =
        $("imipQuizMachine");

      if (model) {

        model.setAttribute(
          "imip-alat-glb",
          "type",
          item.model
        );
      }
    }


    // PILIHAN A B C D
    for (let i = 0; i < 4; i++) {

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


      // WARNA JAWABAN YANG DIPILIH
      $(`imipChoiceFace${i}`)
        ?.setAttribute(
          "color",
          quiz.selected === i
            ? "#FFE4A3"
            : "#ECF9E6"
        );

      $(`imipChoiceLetter${i}`)
        ?.setAttribute(
          "color",
          quiz.selected === i
            ? "#AC5B00"
            : "#058901"
        );
    }


    // PENANDA JAWABAN
    setText(
      "imipQuizNotice",
      answered
        ? `PILIHAN ${"ABCD"[quiz.selected]} - BOLEH DIGANTI`
        : "SENTUH SALAH SATU PILIHAN A - D"
    );


    // LABEL TOMBOL
    setText(
      "imipQuizNextLabel",
      !answered
        ? "PILIH JAWABAN"
        : quiz.index === questions.length - 1
          ? "LIHAT HASIL"
          : "SOAL LANJUT"
    );


    // TOMBOL LANJUT AKTIF SETELAH MEMILIH
    $("imipQuizNextFace")
      ?.setAttribute(
        "color",
        answered
          ? "#FD9802"
          : "#C9CFCA"
      );
  }


  // =================================================
  // 6. MEMILIH JAWABAN
  // =================================================

  function answer(choiceIndex) {

    if (quiz.phase !== "question") {
      return;
    }

    if (
      !Number.isInteger(choiceIndex) ||
      choiceIndex < 0 ||
      choiceIndex > 3
    ) {
      return;
    }

    if (
      !DATA[quiz.category]?.[quiz.index]
    ) {
      return;
    }


    // JAWABAN BISA DIGANTI
    // SAMPAI MENEKAN SOAL LANJUT
    quiz.selected = choiceIndex;

    if (typeof state !== "undefined") {
      state.selectedAnswer = choiceIndex;
    }

    renderQuestion();
  }


  // =================================================
  // 7. SOAL LANJUT
  // =================================================

  function next() {

    // JIKA SUDAH HASIL, MULAI ULANG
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

    const item =
      questions[quiz.index];


    // NILAI BARU DIHITUNG SETELAH
    // TOMBOL SOAL LANJUT DITEKAN
    if (
      quiz.selected === item.correct
    ) {
      quiz.score++;
    }

    if (typeof state !== "undefined") {
      state.score = quiz.score;
    }


    // MASIH ADA SOAL BERIKUTNYA
    if (
      quiz.index < questions.length - 1
    ) {

      quiz.index++;

      quiz.selected = null;

      if (typeof state !== "undefined") {

        state.questionIndex =
          quiz.index;

        state.selectedAnswer = null;
      }

      renderQuestion();

    } else {

      // SEMUA SOAL SELESAI
      showResult();

    }
  }


  // =================================================
  // 8. HASIL KUIS
  // =================================================

  function showResult() {

    quiz.phase = "result";

    const total =
      DATA[quiz.category].length;

    const value =
      Math.round(
        (quiz.score / total) * 100
      );

    const isK3 =
      quiz.category === "k3";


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
      isK3
        ? "HASIL KUIS K3"
        : "HASIL KUIS ALAT INDUSTRI"
    );


    // SEMBUNYIKAN PILIHAN
    for (let i = 0; i < 4; i++) {

      setVisible(
        `imipChoice${i}`,
        false
      );
    }


    setText(
      "imipQuizNotice",
      `BENAR ${quiz.score}  |  SALAH ${total - quiz.score}`
    );


    setText(
      "imipQuizNextLabel",
      "ULANGI KUIS"
    );


    $("imipQuizNextFace")
      ?.setAttribute(
        "color",
        "#FD9802"
      );
  }


  // =================================================
  // 9. MEMBUKA KUIS
  // =================================================

  function start(category) {

    // RUTE LAMA quiz-pp TETAP DIPAKAI
    // TETAPI ISINYA KUIS ALAT INDUSTRI
    const selectedCategory =
      category === "pp"
        ? "alat"
        : category;


    if (
      !DATA[selectedCategory] ||
      typeof state === "undefined" ||
      !state.started
    ) {
      return;
    }


    if (!$("imipQuiz3d")) {
      buildBoard();
    }

    if (!$("imipQuiz3d")) {
      return;
    }


    quiz.category =
      selectedCategory;

    quiz.index = 0;
    quiz.selected = null;
    quiz.score = 0;
    quiz.phase = "question";


    state.screen = "quiz3d";

    state.category =
      selectedCategory;

    state.questionIndex = 0;
    state.selectedAnswer = null;
    state.score = 0;


    // SEMBUNYIKAN MODUL LAIN
    [
      "welcome3d",
      "menu3d",
      "k3Learn3d",
      "imipAlatBoard",
      "content3d",
      "quiz3d"
    ].forEach(id => {

      setVisible(
        id,
        false
      );
    });


    // TAMPILKAN PAPAN KUIS
    setVisible(
      "imipQuiz3d",
      true
    );


    // SEMBUNYIKAN KONTROL HTML LAMA
    [
      "quizControls",
      "imipQuizOverlay",
      "touchDock",
      "startBackup",
      "alatNav"
    ].forEach(id => {

      const element = $(id);

      if (element) {
        element.hidden = true;
      }
    });


    renderQuestion();
  }


  // =================================================
  // 10. KEMBALI KE MENU
  // =================================================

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


    if (
      typeof goHome === "function"
    ) {

      goHome();
    }
  }


  // =================================================
  // 11. INISIALISASI
  // =================================================

  function setup() {

    buildBoard();

    installARTouch();

    console.log(
      "IMIP QUIZ V33: Kuis Alat Industri dan K3 siap."
    );
  }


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
