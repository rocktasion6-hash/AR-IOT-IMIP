"use strict";

// =====================================================
// IMIP QUIZ V43
// KUIS K3 DAN ALAT INDUSTRI
//
// - 8 SOAL K3
// - 10 SOAL ALAT INDUSTRI
// - LATAR PUTIH SOLID
// - MODEL 3D LEBIH KECIL
// - SEBELUM / MENU / SESUDAH
// - NILAI TIDAK DIHITUNG GANDA
// - HASIL TANPA MODEL 3D
// =====================================================

(function () {

  if (window.IMIPQuizV43Loaded) return;

  window.IMIPQuizV43Loaded = true;

  const $ = id =>
    document.getElementById(id);

  const THREE =
    window.AFRAME?.THREE;

  if (!THREE) {

    console.error(
      "IMIP QUIZ V43: A-Frame belum dimuat."
    );

    return;
  }


  // ===================================================
  // 1. BANK SOAL
  // ===================================================

  const DATA = {

    // ================================================
    // KUIS K3 - 8 SOAL
    // ================================================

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
          "Ukuran paling besar"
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


    // ================================================
    // KUIS ALAT INDUSTRI - 10 SOAL
    // ================================================

    pp: [

      {
        model: "excavator",

        question:
          "Apa fungsi utama excavator pada pekerjaan industri?",

        options: [
          "Menggali dan memindahkan material",
          "Mengukur suhu motor",
          "Menyaring gas buang",
          "Memotong lembaran baja"
        ],

        correct: 0
      },

      {
        model: "conveyor",

        question:
          "Bagian conveyor manakah yang perlu dihindari saat beroperasi?",

        options: [
          "Permukaan label alat",
          "Titik jepit dan bagian sabuk bergerak",
          "Panel petunjuk tertutup",
          "Rangka yang sudah diisolasi"
        ],

        correct: 1
      },

      {
        model: "loader",

        question:
          "Apa bahaya yang perlu diperhatikan saat wheel loader bergerak?",

        options: [
          "Cahaya monitor",
          "Warna bucket",
          "Titik buta dan lintasan kendaraan",
          "Jumlah stiker unit"
        ],

        correct: 2
      },

      {
        model: "crane",

        question:
          "Ketika crane mengangkat beban, tindakan aman adalah ...",

        options: [
          "Berdiri di bawah beban",
          "Mendekati kait bergerak",
          "Melewati zona pengangkatan",
          "Menjauhi area di bawah beban tergantung"
        ],

        correct: 3
      },

      {
        model: "furnace",

        question:
          "Risiko utama di sekitar tungku industri adalah ...",

        options: [
          "Panas ekstrem dan percikan",
          "Kebisingan keyboard",
          "Perubahan warna label",
          "Getaran mouse"
        ],

        correct: 0
      },

      {
        model: "boomtruck",

        question:
          "Apa yang diperiksa sebelum boom truck mengangkat beban?",

        options: [
          "Warna kabin",
          "Penopang dan area pengangkatan",
          "Jumlah kaca spion saja",
          "Merek ban semata"
        ],

        correct: 1
      },

      {
        model: "cerobong",

        question:
          "Apa fungsi utama cerobong asap pada fasilitas industri?",

        options: [
          "Menaikkan RPM conveyor",
          "Mengangkut bahan baku",
          "Menyalurkan gas buang ke titik pelepasan",
          "Menyimpan alat pengangkat"
        ],

        correct: 2
      },

      {
        model: "dumptruck",

        question:
          "Apa yang perlu diperhatikan saat dump truck menurunkan material?",

        options: [
          "Warna cat bak",
          "Jumlah roda cadangan",
          "Arah sinar lampu",
          "Kestabilan kendaraan dan area sekitar"
        ],

        correct: 3
      },

      {
        model: "forklift",

        question:
          "Apa pertimbangan penting saat forklift membawa muatan?",

        options: [
          "Kapasitas angkat dan kestabilan muatan",
          "Warna seragam pengemudi",
          "Jenis wallpaper kabin",
          "Jumlah aksesori pada forklift"
        ],

        correct: 0
      },

      {
        model: "bulldozer",

        question:
          "Saat bulldozer bekerja, bahaya yang perlu diperhatikan adalah ...",

        options: [
          "Jumlah tulisan unit",
          "Titik buta dan kondisi lereng",
          "Warna pegangan pintu",
          "Merek monitor operator"
        ],

        correct: 1
      }
    ]

  };


  // ===================================================
  // 2. STATE KUIS
  // ===================================================

  const quiz = {

    category: null,

    index: 0,

    answers: [],

    phase: "off"

  };


  let lastTouchAt = 0;

  let lastTouchAction = "";


  // ===================================================
  // 3. FUNGSI BANTUAN
  // ===================================================

  function visible(id, show) {

    const el = $(id);

    if (el) {

      el.setAttribute(
        "visible",
        !!show
      );
    }
  }


  function txt(id, value) {

    const el = $(id);

    if (el) {

      el.setAttribute(
        "value",
        String(value)
      );
    }
  }


  function color(id, value) {

    const el = $(id);

    if (el) {

      el.setAttribute(
        "color",
        value
      );
    }
  }


  function currentData() {

    return DATA[quiz.category] || [];
  }


  function selected() {

    return quiz.answers[quiz.index] ?? null;
  }


  // Hitung nilai dari jawaban terakhir setiap soal.
  // Aman saat pengguna kembali dan mengubah jawaban.

  function score() {

    return currentData().reduce(
      (sum, item, i) => {

        return sum + (
          quiz.answers[i] === item.correct
            ? 1
            : 0
        );

      },
      0
    );
  }


  function updateAppState() {

    if (
      typeof state === "undefined"
    ) {
      return;
    }

    state.screen = "quiz3d";

    state.category = quiz.category;

    state.questionIndex = quiz.index;

    state.selectedAnswer = selected();

    state.score = score();
  }


  // ===================================================
  // 4. TEMPLATE TOMBOL NAVIGASI
  // ===================================================

  function navButton(
    id,
    x,
    label,
    bg,
    fg
  ) {

    return `

      <a-entity
        id="${id}Group"
        position="${x} -0.770 0"
      >

        <a-box
          id="${id}Face"
          position="0 0 0.120"
          width="0.425"
          height="0.178"
          depth="0.024"
          color="${bg}"
        ></a-box>

        <a-text
          id="${id}Label"
          value="${label}"
          position="0 -0.010 0.156"
          align="center"
          anchor="center"
          baseline="center"
          width="0.43"
          wrap-count="14"
          color="${fg}"
        ></a-text>

        <a-plane
          id="${id}Hit"
          position="0 0 0.197"
          width="0.445"
          height="0.204"

          material="
            shader: flat;
            transparent: true;
            opacity: 0.001;
            depthWrite: false;
            side: double
          "
        ></a-plane>

      </a-entity>

    `;
  }


  // ===================================================
  // 5. MEMBUAT PAPAN KUIS
  // ===================================================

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


    // =========================================
    // PILIHAN JAWABAN A, B, C, D
    // =========================================

    const choices = [0, 1, 2, 3]
      .map(i => {

        const x =
          i % 2 === 0
            ? -0.355
            : 0.355;

        const y =
          i < 2
            ? -0.306
            : -0.520;


        return `

          <a-entity
            id="imipChoice${i}"
            position="${x} ${y} 0"
          >

            <a-box
              id="imipChoiceFace${i}"
              position="0 0 0.112"
              width="0.672"
              height="0.182"
              depth="0.012"
              color="#F0F6F1"
            ></a-box>

            <a-text
              id="imipChoiceLetter${i}"
              value="${"ABCD"[i]}"

              position="-0.285 0 0.141"

              align="center"
              baseline="center"

              width="0.25"
              color="#2A6545"
            ></a-text>

            <a-text
              id="imipChoiceText${i}"
              value="Jawaban"

              position="-0.230 0 0.142"

              align="left"
              anchor="left"
              baseline="center"

              width="0.50"
              wrap-count="23"

              color="#244936"
            ></a-text>

            <a-plane
              id="imipChoiceHit${i}"

              position="0 0 0.193"

              width="0.690"
              height="0.204"

              material="
                shader: flat;
                transparent: true;
                opacity: 0.001;
                depthWrite: false;
                side: double
              "
            ></a-plane>

          </a-entity>

        `;
      })
      .join("");


    // =========================================
    // HTML PAPAN KUIS 3D
    // =========================================

    board.innerHTML = `

      <a-entity id="imipQuizFloat">

        <!-- LATAR PUTIH SOLID -->

        <a-plane
          id="imipQuizWhite"

          position="0 0 0.025"

          width="1.49"
          height="1.84"

          material="
            shader: flat;
            color: #FFFFFF;
            transparent: false;
            side: double
          "
        ></a-plane>

        <!-- BINGKAI TIPIS -->

        <a-plane
          position="0 0 0.024"

          width="1.52"
          height="1.87"

          material="
            shader: flat;
            color: #315E45;
            side: double
          "
        ></a-plane>


        <!-- HEADER -->

        <a-box
          position="0 0.750 0.056"

          width="1.43"
          height="0.155"
          depth="0.020"

          color="#285440"
        ></a-box>

        <a-text
          id="imipQuizHeading"

          value="LATIHAN SOAL"

          position="0 0.728 0.085"

          align="center"

          width="1.18"
          color="#FFFFFF"
        ></a-text>

        <a-text
          id="imipQuizCount"

          value="SOAL 1 / 8"

          position="0 0.616 0.090"

          align="center"

          width="0.78"
          color="#2C6244"
        ></a-text>


        <!-- =================================
             ISI SOAL
        ================================= -->

        <a-entity id="imipQuestionGroup">

          <!-- PANEL MODEL -->

          <a-plane
            position="-0.355 0.205 0.051"

            width="0.665"
            height="0.625"

            color="#F3F7F4"
          ></a-plane>

          <!-- PANEL PERTANYAAN -->

          <a-plane
            position="0.355 0.205 0.051"

            width="0.665"
            height="0.625"

            color="#F3F7F4"
          ></a-plane>

          <!-- GARIS AKSEN -->

          <a-plane
            position="0.018 0.205 0.060"

            width="0.012"
            height="0.53"

            color="#85C650"
          ></a-plane>


          <!-- =================================
               MODEL 3D K3
          ================================= -->

          <a-entity
            id="imipQuizAPDGroup"

            position="-0.355 0.215 0.105"

            scale="0.90 0.90 0.90"
          >

            <a-entity
              animation__turn="
                property: rotation;
                from: 0 0 0;
                to: 0 360 0;
                dur: 13000;
                loop: true;
                easing: linear
              "
            >

              <a-entity
                id="imipQuizAPD"

                k3-apd-model="type: helmet"
              ></a-entity>

            </a-entity>

          </a-entity>


          <!-- =================================
               MODEL 3D ALAT INDUSTRI
          ================================= -->

          <a-entity
            id="imipQuizAlatGroup"

            position="-0.355 0.215 0.105"

            scale="0.96 0.96 0.96"

            visible="false"
          >

            <a-entity
              animation__turn="
                property: rotation;
                from: 0 0 0;
                to: 0 360 0;
                dur: 16000;
                loop: true;
                easing: linear
              "
            >

              <a-entity
                id="imipQuizAlat"

                imip-alat-glb="type: excavator"
              ></a-entity>

            </a-entity>

          </a-entity>


          <!-- NAMA MODEL -->

          <a-text
            id="imipQuizObjectName"

            value="MODEL 3D"

            position="-0.355 -0.139 0.090"

            align="center"

            width="0.56"
            wrap-count="24"

            color="#285440"
          ></a-text>


          <!-- KATEGORI -->

          <a-text
            id="imipQuizCategory"

            value="KESELAMATAN KERJA"

            position="0.092 0.449 0.090"

            align="left"
            anchor="left"
            baseline="top"

            width="0.56"
            wrap-count="21"

            color="#285440"
          ></a-text>


          <!-- PERTANYAAN -->

          <a-text
            id="imipQuizQuestion3d"

            value="Pertanyaan tampil di sini"

            position="0.092 0.322 0.091"

            align="left"
            anchor="left"
            baseline="top"

            width="0.56"
            wrap-count="24"

            color="#244936"
          ></a-text>


          <!-- PILIHAN A / B / C / D -->

          ${choices}


          <!-- INFORMASI JAWABAN -->

          <a-text
            id="imipQuizNotice"

            value="PILIH JAWABAN A - D"

            position="0 -0.648 0.091"

            align="center"

            width="1.25"

            color="#426650"
          ></a-text>

        </a-entity>


        <!-- =================================
             HASIL KUIS TANPA MODEL 3D
        ================================= -->

        <a-entity
          id="imipResultGroup"
          visible="false"
        >

          <a-text
            value="LATIHAN SELESAI"

            position="0 0.425 0.105"

            align="center"

            width="1.08"

            color="#285440"
          ></a-text>

          <a-text
            id="imipResultType"

            value="HASIL KUIS"

            position="0 0.275 0.105"

            align="center"

            width="1.02"

            color="#426650"
          ></a-text>

          <a-text
            id="imipResultScore"

            value="0"

            position="0 0.060 0.105"

            align="center"

            width="1.55"

            color="#285440"
          ></a-text>

          <a-text
            id="imipResultCorrect"

            value="BENAR 0 DARI 8"

            position="0 -0.170 0.105"

            align="center"

            width="1.10"

            color="#285440"
          ></a-text>

          <a-text
            id="imipResultWrong"

            value="SALAH 0"

            position="0 -0.310 0.105"

            align="center"

            width="1.00"

            color="#A45D18"
          ></a-text>

          <a-text
            value="Periksa kembali jawaban sebelum mengulang."

            position="0 -0.480 0.105"

            align="center"

            width="1.00"

            color="#426650"
          ></a-text>

        </a-entity>


        <!-- =================================
             NAVIGASI TIGA TOMBOL
        ================================= -->

        ${navButton(
          "imipQuizPrev",
          -0.48,
          "SEBELUM",
          "#E8F1EA",
          "#285440"
        )}

        ${navButton(
          "imipQuizHome",
          0,
          "MENU",
          "#86D101",
          "#164B20"
        )}

        ${navButton(
          "imipQuizNext",
          0.48,
          "SESUDAH",
          "#FD9802",
          "#FFFFFF"
        )}

      </a-entity>

    `;


    target.appendChild(board);
  }


  // ===================================================
  // 6. MENAMPILKAN SOAL
  // ===================================================

  function renderQuestion() {

    const item =
      currentData()[quiz.index];


    if (
      !item ||
      quiz.phase !== "question"
    ) {
      return;
    }


    // Tampilkan isi soal.
    // Hasil sebelumnya disembunyikan.

    visible(
      "imipQuestionGroup",
      true
    );

    visible(
      "imipResultGroup",
      false
    );

    // V37: kembalikan nama objek ketika masuk soal lagi.
    visible("imipQuizObjectName", true);



    // =========================================
    // JUDUL DAN COUNTER
    // =========================================

    txt(
      "imipQuizHeading",

      quiz.category === "k3"
        ? "LATIHAN SOAL K3"
        : "LATIHAN ALAT INDUSTRI"
    );


    txt(
      "imipQuizCount",

      `SOAL ${quiz.index + 1} / ${currentData().length}`
    );


    txt(
      "imipQuizCategory",

      quiz.category === "k3"
        ? "KESELAMATAN KERJA"
        : "ALAT INDUSTRI IMIP"
    );


    txt(
      "imipQuizQuestion3d",
      item.question
    );


    // =========================================
    // MODEL 3D SESUAI JENIS KUIS
    // =========================================

    const k3 =
      quiz.category === "k3";


    visible(
      "imipQuizAPDGroup",
      k3
    );

    visible(
      "imipQuizAlatGroup",
      !k3
    );


    if (k3) {

      $("imipQuizAPD")?.setAttribute(
        "k3-apd-model",
        "type",
        item.model
      );


      const found =
        (window.IMIP_K3_ITEMS || [])
          .find(
            x => x.type === item.model
          );


      txt(
        "imipQuizObjectName",

        found?.name ||
        item.model.toUpperCase()
      );

    } else {

      $("imipQuizAlat")?.setAttribute(
        "imip-alat-glb",
        "type",
        item.model
      );


      const found =
        (window.IMIP_ALAT_ITEMS || [])
          .find(
            x => x.type === item.model
          );


      txt(
        "imipQuizObjectName",

        found?.name ||
        item.model.toUpperCase()
      );
    }


    // =========================================
    // OPSI JAWABAN
    // =========================================

    const value =
      selected();


    for (let i = 0; i < 4; i++) {

      txt(
        `imipChoiceText${i}`,
        item.options[i]
      );


      color(
        `imipChoiceFace${i}`,

        value === i
          ? "#FFEBBF"
          : "#F0F6F1"
      );


      color(
        `imipChoiceLetter${i}`,

        value === i
          ? "#A65C04"
          : "#2A6545"
      );
    }


    // =========================================
    // INFORMASI JAWABAN
    // =========================================

    txt(
      "imipQuizNotice",

      value === null
        ? "SENTUH JAWABAN A - D"
        : `JAWABAN ${"ABCD"[value]} DIPILIH`
    );


    // =========================================
    // TOMBOL NAVIGASI
    // =========================================

    txt(
      "imipQuizPrevLabel",
      "SEBELUM"
    );


    txt(
      "imipQuizNextLabel",

      quiz.index === currentData().length - 1
        ? "HASIL"
        : "SESUDAH"
    );


    // Tombol SEBELUM nonaktif di soal pertama.

    color(
      "imipQuizPrevFace",

      quiz.index === 0
        ? "#CED5D0"
        : "#E8F1EA"
    );


    // Tombol SESUDAH aktif setelah memilih jawaban.

    color(
      "imipQuizNextFace",

      value === null
        ? "#C5C9C6"
        : "#FD9802"
    );


    updateAppState();
  }


  // ===================================================
  // 7. MENAMPILKAN HASIL
  // ===================================================

  function renderResult() {

    quiz.phase = "result";


    const total =
      currentData().length;


    const correct =
      score();


    const percent =
      Math.round(
        correct / total * 100
      );


    // =========================================
    // SEMBUNYIKAN SEMUA KONTEN SOAL
    // TERMASUK GAMBAR 3D
    // =========================================

    visible(
      "imipQuestionGroup",
      false
    );


    visible(
      "imipResultGroup",
      true
    );

    // V37: pastikan keduanya mati, bukan hanya panel soal.
    // Tanpa animasi atau model 3D pada halaman hasil.
    visible("imipQuizAPDGroup", false);
    visible("imipQuizAlatGroup", false);
    visible("imipQuizObjectName", false);
    // V38: jangan tinggalkan objek 3D dari pemuatan GLB asinkron.
    for (const id of ["imipQuizAPDGroup", "imipQuizAlatGroup"]) {
      const el = $(id);
      if (el && el.object3D) el.object3D.visible = false;
    }




    // =========================================
    // ISI HASIL
    // =========================================

    txt(
      "imipQuizHeading",
      "HASIL LATIHAN"
    );


    txt(
      "imipQuizCount",
      "LATIHAN SELESAI"
    );


    txt(
      "imipResultType",

      quiz.category === "k3"
        ? "KUIS KESELAMATAN KERJA"
        : "KUIS ALAT INDUSTRI IMIP"
    );


    txt(
      "imipResultScore",
      `${percent} / 100`
    );


    txt(
      "imipResultCorrect",
      `BENAR ${correct} DARI ${total}`
    );


    txt(
      "imipResultWrong",
      `SALAH ${total - correct}`
    );


    // =========================================
    // TOMBOL PADA HASIL
    // =========================================

    txt(
      "imipQuizPrevLabel",
      "SEBELUM"
    );


    txt(
      "imipQuizNextLabel",
      "ULANGI"
    );


    color(
      "imipQuizPrevFace",
      "#E8F1EA"
    );


    color(
      "imipQuizNextFace",
      "#FD9802"
    );


    updateAppState();
  }


  // ===================================================
  // 8. MENJAWAB SOAL
  // ===================================================

  function answer(index) {

    if (
      quiz.phase !== "question" ||
      !Number.isInteger(index)
    ) {
      return;
    }


    if (
      index < 0 ||
      index > 3
    ) {
      return;
    }


    // Simpan jawaban berdasarkan nomor soal.
    // Bisa diganti tanpa menambah skor dua kali.

    quiz.answers[quiz.index] = index;


    renderQuestion();
  }


  // ===================================================
  // 9. TOMBOL SESUDAH
  // ===================================================

  function next() {

    // Jika sedang di halaman hasil,
    // tombol kanan berarti ULANGI.

    if (
      quiz.phase === "result"
    ) {

      start(
        quiz.category
      );

      return;
    }


    if (
      quiz.phase !== "question" ||
      selected() === null
    ) {
      return;
    }


    // Masih ada soal berikutnya.

    if (
      quiz.index <
      currentData().length - 1
    ) {

      quiz.index++;

      renderQuestion();

    } else {

      // Soal terakhir selesai.

      renderResult();
    }
  }


  // ===================================================
  // 10. TOMBOL SEBELUM
  // ===================================================

  function previous() {

    // Dari hasil kembali ke soal terakhir.

    if (
      quiz.phase === "result"
    ) {

      quiz.phase = "question";

      quiz.index =
        currentData().length - 1;

      renderQuestion();

      return;
    }


    if (
      quiz.phase !== "question" ||
      quiz.index === 0
    ) {
      return;
    }


    quiz.index--;

    renderQuestion();
  }


  // ===================================================
  // 11. KEMBALI KE MENU
  // ===================================================

  function exit() {

    if (
      quiz.phase === "off"
    ) {
      return;
    }


    quiz.phase = "off";

    quiz.category = null;


    visible(
      "imipQuiz3d",
      false
    );


    if (
      typeof goHome === "function"
    ) {

      goHome();
    }
  }


  // ===================================================
  // 12. MEMULAI KUIS
  // ===================================================

  function start(category) {

    // Kompatibilitas menu lama:
    // "pp" tetap digunakan untuk Alat Industri.

    const normalized =
      category === "alat"
        ? "pp"
        : category;


    if (
      !DATA[normalized] ||
      typeof state === "undefined" ||
      !state.started
    ) {
      return;
    }


    if (
      !$("imipQuiz3d")
    ) {

      buildBoard();
    }


    if (
      !$("imipQuiz3d")
    ) {
      return;
    }


    // Reset kuis.

    quiz.category = normalized;

    quiz.phase = "question";

    quiz.index = 0;

    quiz.answers = [];


    // Sembunyikan modul lain.

    [
      "welcome3d",
      "menu3d",
      "content3d",
      "k3Learn3d",
      "imipAlatBoard",
      "quiz3d"
    ].forEach(
      id => visible(id, false)
    );


    // Tampilkan kuis.

    visible(
      "imipQuiz3d",
      true
    );


    // Sembunyikan panel HTML cadangan.

    [
      "quizControls",
      "imipQuizOverlay",
      "touchDock",
      "startBackup"
    ].forEach(id => {

      const el = $(id);

      if (el) {

        el.hidden = true;
      }
    });


    renderQuestion();
  }


  // ===================================================
  // 13. SISTEM SENTUH LANGSUNG DI PAPAN AR
  // ===================================================

  function installTouch() {

    const scene =
      $("arScene");


    if (!scene) {
      return;
    }


    function attach() {

      const canvas =
        scene.canvas;


      if (
        !canvas ||
        canvas.dataset.imipQuizTouchV36
      ) {
        return;
      }


      canvas.dataset.imipQuizTouchV36 =
        "1";


      const raycaster =
        new THREE.Raycaster();


      const point =
        new THREE.Vector2();


      let down = null;


      const targets = [

        ...[0, 1, 2, 3].map(
          i => ({

            id: `imipChoiceHit${i}`,

            action: `answer-${i}`

          })
        ),

        {
          id: "imipQuizPrevHit",
          action: "previous"
        },

        {
          id: "imipQuizHomeHit",
          action: "home"
        },

        {
          id: "imipQuizNextHit",
          action: "next"
        }

      ];


      // =======================================
      // POINTER DOWN
      // =======================================

      canvas.addEventListener(
        "pointerdown",
        event => {

          down = {

            id: event.pointerId,

            x: event.clientX,

            y: event.clientY

          };
        },

        { passive: true }
      );


      canvas.addEventListener(
        "pointercancel",
        () => {

          down = null;
        },

        { passive: true }
      );


      // =======================================
      // POINTER UP
      // =======================================

      canvas.addEventListener(
        "pointerup",
        event => {

          if (
            quiz.phase === "off" ||
            !scene.camera ||
            !$("imipQuiz3d")
              ?.object3D.visible
          ) {
            return;
          }


          if (
            typeof state !== "undefined" &&
            !state.markerFound
          ) {
            return;
          }


          if (
            event.pointerType === "mouse" &&
            event.button !== 0
          ) {
            return;
          }


          // Abaikan gerakan menggeser layar.

          if (
            down &&
            down.id === event.pointerId
          ) {

            const distance =
              Math.hypot(

                event.clientX - down.x,

                event.clientY - down.y

              );


            if (
              distance > 25
            ) {

              down = null;

              return;
            }
          }


          down = null;


          const rect =
            canvas.getBoundingClientRect();


          if (
            !rect.width ||
            !rect.height
          ) {
            return;
          }


          // =====================================
          // KONVERSI POSISI SENTUH KE RAYCAST
          // =====================================

          point.x =
            2 *
            (
              event.clientX - rect.left
            ) /
            rect.width - 1;


          point.y =
            1 -
            2 *
            (
              event.clientY - rect.top
            ) /
            rect.height;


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


          // =====================================
          // DAFTAR BIDANG SENTUH
          // =====================================

          const meshes = [];

          const actions =
            new Map();


          targets.forEach(
            ({ id, action }) => {

              // Di halaman hasil, pilihan A-D
              // tidak boleh diproses.

              if (
                quiz.phase === "result" &&
                action.startsWith("answer-")
              ) {
                return;
              }


              const el = $(id);

              const mesh =
                el?.getObject3D("mesh");


              if (
                !mesh
              ) {
                return;
              }


              meshes.push(
                mesh
              );


              actions.set(
                mesh.uuid,
                action
              );
            }
          );


          const hit =
            raycaster.intersectObjects(
              meshes,
              false
            )[0];


          if (
            !hit
          ) {
            return;
          }


          const action =
            actions.get(
              hit.object.uuid
            );


          if (
            !action
          ) {
            return;
          }


          // =====================================
          // CEGAH DOUBLE TAP
          // =====================================

          const now =
            performance.now();


          if (
            now - lastTouchAt < 260 &&
            action === lastTouchAction
          ) {
            return;
          }


          lastTouchAt = now;

          lastTouchAction = action;


          // =====================================
          // JALANKAN AKSI
          // =====================================

          if (
            action.startsWith("answer-")
          ) {

            answer(
              Number(
                action.split("-")[1]
              )
            );

          } else if (
            action === "previous"
          ) {

            previous();

          } else if (
            action === "home"
          ) {

            exit();

          } else if (
            action === "next"
          ) {

            next();
          }

        },

        { passive: true }
      );
    }


    // Tunggu canvas A-Frame siap.

    if (
      scene.canvas
    ) {

      attach();

    } else {

      scene.addEventListener(
        "renderstart",
        attach,
        { once: true }
      );
    }
  }


  // ===================================================
  // 14. AKSES DARI APP.JS
  // ===================================================

  window.IMIPQuiz3D = {

    start,

    exit,

    previous,

    next

  };


  // ===================================================
  // 15. INISIALISASI
  // ===================================================

  function setup() {

    buildBoard();

    installTouch();

    console.log(
      "IMIP QUIZ V43 siap"
    );
  }


  if (
    document.readyState === "loading"
  ) {

    document.addEventListener(
      "DOMContentLoaded",
      setup,
      { once: true }
    );

  } else {

    setup();
  }

})();