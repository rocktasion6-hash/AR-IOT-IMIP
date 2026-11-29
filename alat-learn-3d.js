
"use strict";

// ============================================================
// IMIP QUIZ V29 - BELAJAR ALAT INDUSTRI IMIP
// 10 MODEL GLB REALISTIS
// NAMA FILE SESUAI FOLDER ASLI PENGGUNA
// PAPAN DAN NAVIGASI MENGIKUTI BELAJAR K3
// ============================================================

(function () {

  // ========================================================
  // 1. DATA 10 ALAT INDUSTRI
  // ========================================================

  const ITEMS = [
    {
      type: "excavator",
      name: "EXCAVATOR",
      file: "excavator.glb",
      use:
        "Menggali dan memindahkan material " +
        "menggunakan boom, arm, dan bucket.",
      safety:
        "Waspadai radius ayun, titik buta, " +
        "dan area kerja alat."
    },

    {
      type: "conveyor",
      name: "CONVEYOR",
      file: "conveyor-belt.glb",
      use:
        "Memindahkan material secara berkelanjutan " +
        "menggunakan sistem sabuk.",
      safety:
        "Jauhi titik jepit dan bagian bergerak. " +
        "Ikuti prosedur isolasi energi sebelum perawatan."
    },

    {
      type: "loader",
      name: "WHEEL LOADER",
      file: "wheel-loader.glb",
      use:
        "Memuat serta memindahkan material " +
        "menggunakan bucket di bagian depan.",
      safety:
        "Perhatikan jalur kendaraan, titik buta, " +
        "dan posisi bucket."
    },

    {
      type: "crane",
      name: "CRANE",
      file: "tower-crane.glb",
      use:
        "Mengangkat serta memindahkan beban " +
        "menggunakan sistem pengangkat.",
      safety:
        "Jangan berada di bawah beban tergantung; " +
        "jaga zona angkat."
    },

    {
      type: "furnace",
      name: "TUNGKU / FURNACE",
      file: "blast-furnace.glb",
      use:
        "Digunakan pada proses pemanasan " +
        "atau peleburan material bersuhu tinggi.",
      safety:
        "Waspadai panas ekstrem, percikan, " +
        "gas, dan zona terbatas."
    },

    {
      type: "boomtruck",
      name: "BOOM TRUCK",
      file: "crane-truck.glb",
      use:
        "Kendaraan dengan lengan pengangkat " +
        "untuk pemindahan peralatan dan material.",
      safety:
        "Periksa penopang, area kerja, serta " +
        "jarak aman dari kabel listrik."
    },

    {
      type: "cerobong",
      name: "CEROBONG ASAP",
      file: "chimney-stack.glb",
      use:
        "Menyalurkan gas buang proses industri " +
        "ke titik pelepasan yang dirancang.",
      safety:
        "Waspadai gas buang, panas, area terbatas, " +
        "dan pekerjaan di ketinggian."
    },

    {
      type: "dumptruck",
      name: "DUMP TRUCK",
      file: "dump-truck.glb",
      use:
        "Mengangkut dan menurunkan material curah " +
        "dengan bak jungkit.",
      safety:
        "Perhatikan titik buta, jalur mundur, " +
        "dan kestabilan saat dumping."
    },

    {
      type: "forklift",
      name: "FORKLIFT",
      file: "forklift.glb",
      use:
        "Mengangkat serta memindahkan muatan " +
        "menggunakan garpu dan mast.",
      safety:
        "Perhatikan kapasitas angkat, " +
        "kestabilan muatan, dan pejalan kaki."
    },

    {
      type: "bulldozer",
      name: "BULLDOZER",
      file: "bulldozer.glb",
      use:
        "Mendorong dan meratakan material " +
        "menggunakan blade di depan kendaraan.",
      safety:
        "Waspadai lereng, titik buta, " +
        "dan keberadaan orang di lintasan."
    }
  ];

  window.IMIP_ALAT_ITEMS = ITEMS;

  const $ = id => document.getElementById(id);

  if (!window.AFRAME) {
    console.error(
      "ALAT V29: A-Frame belum dimuat."
    );
    return;
  }

  const THREE = AFRAME.THREE;


  // ========================================================
  // 2. KONFIGURASI GLB
  // ========================================================

  // Mengikuti struktur folder asli di VS Code.
  const MODEL_FOLDER = "./models/alat/";

  // Ukuran maksimal model di panel sebelah kiri.
  const MODEL_SIZE = 0.50;

  let index = 0;
  let active = false;


  // ========================================================
  // 3. MENGHITUNG UKURAN MODEL GLB
  // ========================================================

  function getLocalBounds(root) {

    root.updateWorldMatrix(true, true);

    const inverseRoot =
      root.matrixWorld.clone().invert();

    const bounds =
      new THREE.Box3().makeEmpty();

    root.traverse(node => {

      if (
        !node.isMesh ||
        !node.geometry
      ) {
        return;
      }

      if (!node.geometry.boundingBox) {
        node.geometry.computeBoundingBox();
      }

      if (!node.geometry.boundingBox) {
        return;
      }

      const box =
        node.geometry.boundingBox.clone();

      const relative =
        new THREE.Matrix4().multiplyMatrices(
          inverseRoot,
          node.matrixWorld
        );

      bounds.union(
        box.applyMatrix4(relative)
      );
    });

    return bounds;
  }


  // ========================================================
  // 4. KOMPONEN PEMUAT MODEL GLB
  // ========================================================

  if (!AFRAME.components["imip-alat-glb"]) {

    AFRAME.registerComponent("imip-alat-glb", {

      schema: {
        type: {
          type: "string",
          default: "excavator"
        }
      },


      // ================================================
      // INISIALISASI
      // ================================================

      init() {

        this.modelEntity = null;

        // Objek 3D akan berputar di dalam pivot.
        this.pivotEl =
          document.createElement("a-entity");

        this.el.appendChild(
          this.pivotEl
        );


        // Teks status berada di luar pivot
        // sehingga tidak ikut berputar.
        this.statusEl =
          document.createElement("a-text");

        this.statusEl.setAttribute(
          "align",
          "center"
        );

        this.statusEl.setAttribute(
          "baseline",
          "center"
        );

        this.statusEl.setAttribute(
          "width",
          "0.55"
        );

        this.statusEl.setAttribute(
          "wrap-count",
          "18"
        );

        this.statusEl.setAttribute(
          "position",
          "0 0 0.16"
        );

        this.statusEl.setAttribute(
          "color",
          "#285C37"
        );

        this.el.appendChild(
          this.statusEl
        );
      },


      // ================================================
      // MENAMPILKAN STATUS MODEL
      // ================================================

      status(message, error = false) {

        if (!this.statusEl) {
          return;
        }

        this.statusEl.setAttribute(
          "value",
          message
        );

        this.statusEl.setAttribute(
          "visible",
          !!message
        );

        this.statusEl.setAttribute(
          "color",
          error ? "#B45316" : "#285C37"
        );
      },


      // ================================================
      // MENGGANTI MODEL BERDASARKAN ALAT
      // ================================================

      update() {

        if (
          !this.pivotEl ||
          !this.statusEl
        ) {
          return;
        }

        const item = ITEMS.find(
          x => x.type === this.data.type
        );

        if (!item) {

          this.status(
            "MODEL TIDAK DIKENAL",
            true
          );

          return;
        }


        // Hapus model sebelumnya.
        if (this.modelEntity) {

          this.modelEntity.remove();

          this.modelEntity = null;
        }


        // Reset animasi.
        this.pivotEl.object3D.rotation.set(
          0, 0, 0
        );

        this.pivotEl.object3D.position.set(
          0, 0, 0
        );


        // Tampilkan status loading.
        this.status(
          "MEMUAT MODEL 3D..."
        );


        // Buat entity baru.
        const entity =
          document.createElement("a-entity");

        this.modelEntity = entity;


        // Path model sesuai nama file asli.
        const path =
          MODEL_FOLDER +
          encodeURIComponent(item.file);


        // ==========================================
        // MODEL BERHASIL DIMUAT
        // ==========================================

        entity.addEventListener(
          "model-loaded",
          () => {

            // Abaikan model lama ketika
            // pengguna cepat menekan LANJUT.
            if (
              this.modelEntity !== entity
            ) {
              return;
            }

            const mesh =
              entity.getObject3D("mesh");

            if (!mesh) {

              this.status(
                "MODEL TIDAK TERBACA",
                true
              );

              return;
            }

            const root =
              entity.object3D;


            // Reset transform sebelum
            // menghitung ukuran model.
            root.position.set(
              0, 0, 0
            );

            root.rotation.set(
              0, 0, 0
            );

            root.scale.setScalar(1);


            const bounds =
              getLocalBounds(root);

            if (bounds.isEmpty()) {

              this.status(
                "UKURAN MODEL TIDAK TERBACA",
                true
              );

              return;
            }


            const dimensions =
              bounds.getSize(
                new THREE.Vector3()
              );

            const center =
              bounds.getCenter(
                new THREE.Vector3()
              );

            const longest = Math.max(
              dimensions.x,
              dimensions.y,
              dimensions.z
            );


            if (
              !Number.isFinite(longest) ||
              longest <= 0
            ) {

              this.status(
                "UKURAN MODEL TIDAK VALID",
                true
              );

              return;
            }


            // ======================================
            // UKURAN OTOMATIS SEPERTI BELAJAR K3
            // ======================================

            const factor =
              MODEL_SIZE / longest;


            // Sesuaikan ukuran semua model.
            root.scale.setScalar(
              factor
            );


            // Pusatkan model di panel kiri.
            root.position.set(
              -center.x * factor,
              -center.y * factor,
              -center.z * factor
            );


            // Pertahankan warna dan tekstur
            // yang sudah ada pada file GLB.
            this.status("");


            console.log(
              "ALAT V29: GLB berhasil dimuat:",
              item.file
            );
          }
        );


        // ==========================================
        // MODEL GAGAL DIMUAT
        // ==========================================

        entity.addEventListener(
          "model-error",
          error => {

            if (
              this.modelEntity !== entity
            ) {
              return;
            }

            this.status(
              "GAGAL MEMUAT GLB",
              true
            );

            console.error(
              "ALAT V29: file GLB gagal:",
              path,
              error.detail
            );
          }
        );


        // Tambahkan ke pivot.
        this.pivotEl.appendChild(
          entity
        );


        // Muat GLB dari folder proyek.
        entity.setAttribute(
          "gltf-model",
          `url(${path})`
        );
      },


      // ================================================
      // ANIMASI MODEL BERPUTAR
      // ================================================

      tick(time, delta) {

        const panel =
          $("imipAlatBoard");

        if (
          !active ||
          !panel ||
          !panel.object3D.visible
        ) {
          return;
        }

        if (
          !this.pivotEl ||
          !this.modelEntity
        ) {
          return;
        }

        if (
          !this.modelEntity.getObject3D("mesh")
        ) {
          return;
        }


        const pivot =
          this.pivotEl.object3D;


        // Putar secara perlahan.
        pivot.rotation.y +=
          Math.min(
            delta || 16,
            50
          ) * 0.00042;


        // Gerakan naik turun halus.
        pivot.position.y =
          0.008 *
          Math.sin(time * 0.0016);
      },


      // ================================================
      // PEMBERSIHAN
      // ================================================

      remove() {

        if (this.modelEntity) {
          this.modelEntity.remove();
        }

        if (this.pivotEl) {
          this.pivotEl.remove();
        }

        if (this.statusEl) {
          this.statusEl.remove();
        }
      }

    });
  }


  // ========================================================
  // 5. MEMBUAT PAPAN DARI BELAJAR K3
  // ========================================================

  function renameId(root, oldId, newId) {

    const element =
      root.querySelector(`#${oldId}`);

    if (element) {
      element.id = newId;
    }

    return element;
  }


  function buildBoard() {

    const target =
      $("imipTarget");

    const k3Board =
      $("k3Learn3d");

    if (!target) {
      return;
    }


    // Periksa apakah papan industri
    // sebelumnya sudah tersedia.
    const existing =
      $("imipAlatBoard");

    if (existing) {

      if (
        existing.querySelector(
          '.clickable[data-action="alat-next"]'
        )
      ) {
        return;
      }

      existing.remove();
    }


    if (!k3Board) {

      console.error(
        "ALAT V29: papan k3Learn3d tidak ditemukan."
      );

      return;
    }


    // ==========================================
    // SALIN STRUKTUR PAPAN BELAJAR K3
    // ==========================================

    const board =
      k3Board.cloneNode(true);

    board.id = "imipAlatBoard";

    board.setAttribute(
      "visible",
      "false"
    );


    // ==========================================
    // GANTI ID AGAR TIDAK BENTROK
    // ==========================================

    renameId(
      board,
      "k3BoardFloat",
      "alatBoardFloat"
    );

    renameId(
      board,
      "k3Counter",
      "alatCounter"
    );

    renameId(
      board,
      "k3ItemTitle",
      "alatTitle"
    );

    renameId(
      board,
      "k3ItemDescription",
      "alatFunction"
    );

    renameId(
      board,
      "k3ItemCheck",
      "alatSafety"
    );

    renameId(
      board,
      "k3PrevGroup",
      "alatPrevGroup"
    );

    renameId(
      board,
      "k3NextLabel",
      "alatNextLabel"
    );


    // ==========================================
    // GANTI MODEL APD DENGAN MODEL INDUSTRI
    // ==========================================

    const oldModel =
      board.querySelector(
        "#k3Model3d"
      );

    if (oldModel) {

      const model =
        document.createElement("a-entity");

      model.id = "alatObject";

      model.setAttribute(
        "position",
        "-0.35 0.02 0.222"
      );

      model.setAttribute(
        "scale",
        "1 1 1"
      );

      model.setAttribute(
        "imip-alat-glb",
        "type: excavator"
      );


      // Buang komponen APD lama.
      oldModel.replaceWith(model);

    } else {

      console.error(
        "ALAT V29: objek k3Model3d tidak ditemukan."
      );
    }


    // ==========================================
    // JUDUL PAPAN
    // ==========================================

    board.querySelectorAll(
      "a-text"
    ).forEach(element => {

      if (
        element.getAttribute("value") ===
        "BELAJAR KESELAMATAN KERJA"
      ) {

        element.setAttribute(
          "value",
          "BELAJAR ALAT INDUSTRI IMIP"
        );
      }
    });


    // ==========================================
    // TOMBOL SAMA DENGAN BELAJAR K3
    // ==========================================

    const buttons =
      board.querySelectorAll(
        ".clickable[data-action]"
      );

    buttons.forEach(button => {

      const action =
        button.getAttribute(
          "data-action"
        );

      const replacement = {
        home: "alat-home",
        "k3-prev": "alat-prev",
        next: "alat-next"
      }[action];

      if (!replacement) {
        return;
      }


      // Ubah aksi tombol menjadi milik modul alat.
      button.setAttribute(
        "data-action",
        replacement
      );


      // Interaksi klik A-Frame.
      button.addEventListener(
        "click",
        () => {

          if (
            !active ||
            !state.markerFound
          ) {
            return;
          }

          runAction(replacement);
        }
      );
    });


    target.appendChild(
      board
    );

    console.log(
      "ALAT V29: papan K3 dan model GLB siap."
    );
  }


  // ========================================================
  // 6. NAVIGASI BELAJAR ALAT INDUSTRI
  // ========================================================

  let lastAction = "";
  let lastActionAt = 0;


  function runAction(action) {

    if (!active) {
      return;
    }


    // Mencegah satu sentuhan
    // menjalankan aksi dua kali.
    const now = Date.now();

    if (
      action === lastAction &&
      now - lastActionAt < 280
    ) {
      return;
    }

    lastAction = action;
    lastActionAt = now;


    // ==========================================
    // MENU
    // ==========================================

    if (action === "alat-home") {

      exit();
    }


    // ==========================================
    // SEBELUMNYA
    // ==========================================

    else if (action === "alat-prev") {

      if (index > 0) {

        index--;

        render();
      }
    }


    // ==========================================
    // LANJUT / SELESAI
    // ==========================================

    else if (action === "alat-next") {

      if (
        index < ITEMS.length - 1
      ) {

        index++;

        render();

      } else {

        exit();
      }
    }
  }


  // ========================================================
  // 7. SENTUH CADANGAN UNTUK LAYAR HP
  // ========================================================

  function installTouchFallback() {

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
        canvas.dataset.alatV29Touch
      ) {
        return;
      }

      canvas.dataset.alatV29Touch = "1";


      const raycaster =
        new THREE.Raycaster();

      const pointer =
        new THREE.Vector2();

      let pointerDown = null;


      // ======================================
      // SIMPAN POSISI AWAL JARI
      // ======================================

      canvas.addEventListener(
        "pointerdown",
        event => {

          pointerDown = {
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

          pointerDown = null;
        },
        { passive: true }
      );


      // ======================================
      // DETEKSI SENTUHAN TOMBOL
      // ======================================

      canvas.addEventListener(
        "pointerup",
        event => {

          if (
            !active ||
            !state.markerFound ||
            state.screen !== "alat3d"
          ) {
            return;
          }

          if (
            !$("imipAlatBoard")?.object3D.visible ||
            !scene.camera
          ) {
            return;
          }

          if (
            event.pointerType === "mouse" &&
            event.button !== 0
          ) {
            return;
          }


          // Hindari salah tekan saat
          // pengguna menggeser layar.
          if (
            pointerDown &&
            pointerDown.id === event.pointerId
          ) {

            const moved = Math.hypot(
              event.clientX - pointerDown.x,
              event.clientY - pointerDown.y
            );

            pointerDown = null;

            if (moved > 25) {
              return;
            }
          }


          const rect =
            canvas.getBoundingClientRect();

          if (
            !rect.width ||
            !rect.height
          ) {
            return;
          }


          // Koordinat sentuh layar ke AR.
          pointer.x =
            ((event.clientX - rect.left) / rect.width)
            * 2 - 1;

          pointer.y =
            -((event.clientY - rect.top) / rect.height)
            * 2 + 1;


          scene.object3D.updateMatrixWorld(
            true
          );

          scene.camera.updateMatrixWorld(
            true
          );

          raycaster.setFromCamera(
            pointer,
            scene.camera
          );


          // ======================================
          // DAFTAR TOMBOL DI PAPAN
          // ======================================

          const targets =
            $("imipAlatBoard").querySelectorAll(
              '.clickable[data-action^="alat-"]'
            );

          const meshes = [];
          const byUuid = new Map();


          targets.forEach(element => {

            const action =
              element.getAttribute(
                "data-action"
              );


            // Tombol sebelumnya belum aktif
            // saat menampilkan Excavator.
            if (
              action === "alat-prev" &&
              index === 0
            ) {
              return;
            }


            const mesh =
              element.getObject3D("mesh");

            if (mesh) {

              meshes.push(mesh);

              byUuid.set(
                mesh.uuid,
                action
              );
            }
          });


          // ======================================
          // TENTUKAN TOMBOL YANG DISENTUH
          // ======================================

          const hits =
            raycaster.intersectObjects(
              meshes,
              false
            );

          if (!hits.length) {
            return;
          }

          const action =
            byUuid.get(
              hits[0].object.uuid
            );

          if (action) {
            runAction(action);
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


  // ========================================================
  // 8. MENAMPILKAN DATA ALAT INDUSTRI
  // ========================================================

  function setText(id, value) {

    const element = $(id);

    if (element) {

      element.setAttribute(
        "value",
        String(value)
      );
    }
  }


  function render() {

    const item = ITEMS[index];

    if (!item) {
      return;
    }


    // NOMOR ALAT
    setText(
      "alatCounter",
      `ALAT ${index + 1} / ${ITEMS.length}`
    );


    // NAMA ALAT
    setText(
      "alatTitle",
      item.name
    );


    // FUNGSI ALAT
    setText(
      "alatFunction",
      item.use
    );


    // KESELAMATAN KERJA
    setText(
      "alatSafety",
      `PERHATIKAN: ${item.safety}`
    );


    // TOMBOL LANJUT / SELESAI
    setText(
      "alatNextLabel",
      index === ITEMS.length - 1
        ? "SELESAI"
        : "LANJUT"
    );


    // ======================================
    // GANTI MODEL GLB
    // ======================================

    const model =
      $("alatObject");

    if (model) {

      model.setAttribute(
        "imip-alat-glb",
        "type",
        item.type
      );
    }


    // ======================================
    // TOMBOL SEBELUMNYA
    // ======================================

    const prev =
      $("alatPrevGroup");

    if (prev) {

      prev.setAttribute(
        "visible",
        index > 0
      );
    }
  }


  // ========================================================
  // 9. MEMBUKA MODUL BELAJAR ALAT INDUSTRI
  // ========================================================

  function start() {

    if (
      typeof state === "undefined" ||
      !state.started
    ) {
      return;
    }


    // Buat papan jika belum ada.
    if (!$("imipAlatBoard")) {

      buildBoard();
    }

    if (!$("imipAlatBoard")) {
      return;
    }


    index = 0;
    active = true;

    lastAction = "";
    lastActionAt = 0;

    state.screen = "alat3d";
    state.category = "pp";


    // ======================================
    // SEMBUNYIKAN MODUL LAIN
    // ======================================

    [
      "welcome3d",
      "menu3d",
      "content3d",
      "k3Learn3d",
      "imipQuiz3d",
      "quiz3d"
    ].forEach(id => {

      const element = $(id);

      if (element) {

        element.setAttribute(
          "visible",
          false
        );
      }
    });


    // ======================================
    // TAMPILKAN PAPAN ALAT INDUSTRI
    // ======================================

    $("imipAlatBoard").setAttribute(
      "visible",
      true
    );


    // ======================================
    // SEMBUNYIKAN KONTROL HTML LAMA
    // ======================================

    [
      "alatNav",
      "touchDock",
      "startBackup",
      "k3FixedNav",
      "imipQuizOverlay",
      "quizControls"
    ].forEach(id => {

      const element = $(id);

      if (element) {
        element.hidden = true;
      }
    });


    render();
  }


  // ========================================================
  // 10. KEMBALI KE MENU UTAMA
  // ========================================================

  function exit() {

    if (!active) {
      return;
    }

    active = false;

    if ($("imipAlatBoard")) {

      $("imipAlatBoard").setAttribute(
        "visible",
        false
      );
    }


    if (
      typeof goHome === "function"
    ) {

      goHome();
    }
  }


  // ========================================================
  // 11. INISIALISASI
  // ========================================================

  window.IMIPAlat3D = {
    start,
    exit,
    items: ITEMS
  };


  function setup() {

    buildBoard();

    installTouchFallback();

    console.log(
      "IMIP ALAT V29: sistem GLB siap."
    );
  }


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