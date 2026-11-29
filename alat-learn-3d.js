
"use strict";

// ====================================================
// IMIP QUIZ V26 - BELAJAR ALAT INDUSTRI IMIP
// PAPAN DAN TOMBOL MENGIKUTI BELAJAR K3
// ====================================================

(function () {

  // ================================================
  // 1. DATA ALAT INDUSTRI
  // ================================================

  const ITEMS = [
    {
      type: "excavator",
      name: "EXCAVATOR",
      use: "Menggali, memindahkan, dan memuat material dengan boom, arm, serta bucket.",
      safety: "Kenali radius ayun, titik buta, dan larangan mendekati alat yang bergerak."
    },
    {
      type: "conveyor",
      name: "CONVEYOR",
      use: "Mengangkut material secara berkelanjutan melalui sabuk atau sistem pemindah.",
      safety: "Jauhi titik jepit dan bagian bergerak; jangan membersihkan saat mesin berjalan."
    },
    {
      type: "loader",
      name: "WHEEL LOADER",
      use: "Mengambil material menggunakan bucket lalu memuatnya ke truk atau area tujuan.",
      safety: "Perhatikan jalur kendaraan, titik buta, serta posisi bucket."
    },
    {
      type: "crane",
      name: "CRANE",
      use: "Mengangkat dan memindahkan beban dengan sistem pengangkat dan pengait.",
      safety: "Jangan berada di bawah beban tergantung; area angkat harus dikendalikan."
    },
    {
      type: "furnace",
      name: "TUNGKU / FURNACE",
      use: "Unit proses bersuhu tinggi untuk pemanasan atau peleburan material industri.",
      safety: "Waspadai panas ekstrem, percikan, gas, dan pembatasan akses area."
    },
    {
      type: "boomtruck",
      name: "BOOM TRUCK",
      use: "Kendaraan dengan lengan pengangkat untuk menangani material atau peralatan.",
      safety: "Periksa zona kerja, penopang kendaraan, dan risiko kontak jaringan listrik."
    },
    {
      type: "skimmertapper",
      name: "SKIMMER & TAPPER",
      use: "Peralatan yang berkaitan dengan penanganan terak dan proses tapping pada tungku.",
      safety: "Zona logam cair sangat berbahaya; hanya petugas berwenang yang boleh mengoperasikan."
    },
    {
      type: "dumptruck",
      name: "DUMP TRUCK",
      use: "Mengangkut material curah dan menurunkannya menggunakan bak jungkit.",
      safety: "Perhatikan jarak aman, area mundur, dan kondisi permukaan saat dumping."
    },
    {
      type: "forklift",
      name: "FORKLIFT",
      use: "Mengangkat dan memindahkan barang menggunakan garpu dan mast.",
      safety: "Jaga kestabilan muatan, kapasitas angkat, dan jalur pejalan kaki."
    },
    {
      type: "bulldozer",
      name: "BULLDOZER",
      use: "Mendorong, meratakan, dan membentuk permukaan material menggunakan blade.",
      safety: "Waspadai titik buta, lereng, dan orang yang berada di lintasan alat."
    }
  ];

  window.IMIP_ALAT_ITEMS = ITEMS;

  const $ = id => document.getElementById(id);

  if (!window.AFRAME) {
    console.error("A-Frame belum dimuat.");
    return;
  }

  const THREE = AFRAME.THREE;

  const C = {
    yellow: 0xf5bd24,
    orange: 0xfd9802,
    dark: 0x23352b,
    steel: 0x717d82,
    gray: 0xc3cace,
    rubber: 0x252c30,
    brown: 0x89613d
  };

  let index = 0;
  let active = false;

  // ================================================
  // 2. MEMBUAT BENTUK 3D
  // ================================================

  function material(color) {
    return new THREE.MeshStandardMaterial({
      color,
      metalness: 0.28,
      roughness: 0.65
    });
  }

  function box(g, w, h, d, x, y, z, color, rz = 0) {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      material(color)
    );

    mesh.position.set(x, y, z);
    mesh.rotation.z = rz;

    g.add(mesh);
    return mesh;
  }

  function cylinder(
    g, r, h, x, y, z, color, rx = 0
  ) {
    const mesh = new THREE.Mesh(
      new THREE.CylinderGeometry(r, r, h, 18),
      material(color)
    );

    mesh.position.set(x, y, z);
    mesh.rotation.x = rx;

    g.add(mesh);
    return mesh;
  }

  function beam(g, from, to, radius, color) {
    const a = new THREE.Vector3(...from);
    const b = new THREE.Vector3(...to);

    const direction = b.clone().sub(a);

    const mesh = new THREE.Mesh(
      new THREE.CylinderGeometry(
        radius,
        radius,
        direction.length(),
        12
      ),
      material(color)
    );

    mesh.position.copy(a)
      .add(b)
      .multiplyScalar(0.5);

    mesh.quaternion.setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      direction.normalize()
    );

    g.add(mesh);

    return mesh;
  }

  function wheel(g, x, y, z) {
    cylinder(
      g, 0.115, 0.06,
      x, y, z,
      C.rubber,
      Math.PI / 2
    );

    cylinder(
      g, 0.050, 0.067,
      x, y, z + 0.005,
      C.steel,
      Math.PI / 2
    );
  }

  function truck(g, color = C.yellow) {
    box(g, .85, .13, .35, 0, -.17, 0, C.dark);
    box(g, .25, .30, .32, -.31, .04, 0, color);
    box(g, .18, .12, .025, -.32, .11, .175, C.gray);

    [-.29, .29].forEach(x => {
      wheel(g, x, -.25, .20);
    });
  }

  // ================================================
  // 3. MODEL UNTUK 10 ALAT INDUSTRI
  // ================================================

  function buildShape(type) {

    const g = new THREE.Group();

    // EXCAVATOR
    if (type === "excavator") {

      box(g, .62, .14, .41, -.08, -.22, 0, C.rubber);

      [-.29, .14].forEach(x => {
        box(g, .24, .11, .46, x, -.25, 0, C.dark);
      });

      box(g, .52, .20, .40, -.08, -.06, 0, C.yellow);
      box(g, .25, .31, .31, -.25, .17, -.02, C.yellow);
      box(g, .17, .18, .018, -.26, .20, .17, C.gray);

      beam(g, [.08, .03, 0], [.43, .43, 0], .045, C.yellow);
      beam(g, [.43, .43, 0], [.62, .09, 0], .033, C.yellow);

      box(g, .21, .13, .32, .68, .01, 0, C.steel, -.35);

    }

    // CONVEYOR
    else if (type === "conveyor") {

      [-.38, .30].forEach(x => {
        box(g, .045, .36, .04, x, -.13, 0, C.steel);
      });

      box(g, .91, .095, .37, -.02, .09, 0, C.dark, .12);
      box(g, .86, .022, .29, -.02, .15, 0, C.brown || 0x89613d, .12);

      [-.30, .05, .31].forEach(x => {
        box(
          g, .11, .10, .15,
          x, .24 + x * .12, 0,
          0x89613d
        );
      });

      [-.45, .43].forEach(x => {
        cylinder(
          g, .09, .37,
          x, .09 + x * .12, 0,
          C.steel,
          Math.PI / 2
        );
      });

    }

    // WHEEL LOADER
    else if (type === "loader") {

      box(g, .64, .26, .36, -.09, -.07, 0, C.yellow);
      box(g, .24, .33, .32, -.18, .18, 0, C.yellow);
      box(g, .20, .19, .02, -.18, .21, .17, C.gray);

      [-.28, .25].forEach(x => {
        wheel(g, x, -.24, .20);
      });

      beam(
        g, [.20, -.02, .08],
        [.48, .11, .08],
        .045, C.yellow
      );

      box(g, .29, .16, .40, .60, .01, 0, C.steel, -.15);

    }

    // CRANE
    else if (type === "crane") {

      truck(g, C.orange);

      box(g, .23, .12, .28, .03, 0, 0, C.yellow);

      beam(g, [.08, .05, 0], [.37, .67, 0], .063, C.yellow);
      beam(g, [.37, .67, 0], [.51, .83, 0], .034, C.steel);
      beam(g, [.51, .83, 0], [.51, .19, 0], .006, C.dark);

      box(g, .08, .07, .075, .51, .14, 0, C.steel);

    }

    // TUNGKU
    else if (type === "furnace") {

      cylinder(g, .30, .72, 0, 0, 0, C.steel);
      cylinder(g, .316, .065, 0, -.28, 0, C.dark);
      cylinder(g, .306, .045, 0, .29, 0, C.dark);

      box(g, .29, .17, .06, 0, -.08, .30, C.orange);

      beam(g, [.15, .28, 0], [.38, .55, 0], .07, C.gray);

      box(g, .20, .09, .07, 0, -.10, .345, 0xff6f00);

    }

    // BOOM TRUCK
    else if (type === "boomtruck") {

      truck(g, C.yellow);

      box(g, .20, .13, .30, .12, .01, 0, C.steel);

      beam(g, [.13, .10, 0], [.49, .62, 0], .050, C.yellow);
      beam(g, [.49, .62, 0], [.61, .75, 0], .025, C.steel);
      beam(g, [.61, .75, 0], [.61, .27, 0], .006, C.dark);

      box(g, .07, .06, .06, .61, .23, 0, C.dark);

    }

    // SKIMMER & TAPPER
    else if (type === "skimmertapper") {

      cylinder(g, .25, .43, -.15, -.09, 0, C.steel);
      cylinder(g, .265, .055, -.15, .15, 0, C.dark);

      box(g, .25, .10, .05, -.15, -.07, .258, 0xff6f00);
      box(g, .24, .09, .29, .40, -.16, 0, C.dark);

      beam(g, [.35, -.10, .03], [.02, .21, .03], .036, C.yellow);
      box(g, .16, .04, .21, -.03, .23, .03, C.gray);
      beam(g, [.41, -.07, -.10], [.01, -.04, -.10], .020, C.steel);

    }

    // DUMP TRUCK
    else if (type === "dumptruck") {

      truck(g, C.orange);

      box(g, .49, .25, .38, .17, .11, 0, C.yellow, .19);
      box(g, .45, .04, .40, .20, -.015, 0, C.dark, .19);

    }

    // FORKLIFT
    else if (type === "forklift") {

      box(g, .58, .16, .37, -.12, -.17, 0, C.yellow);
      box(g, .26, .28, .32, -.25, .05, 0, C.yellow);

      [-.29, .13].forEach(x => {
        wheel(g, x, -.27, .20);
      });

      [-.04, .22].forEach(y => {
        box(g, .05, .08, .04, .28, y, 0, C.dark);
      });

      box(g, .07, .63, .35, .34, .16, 0, C.steel);
      box(g, .32, .035, .08, .50, -.13, .10, C.steel);
      box(g, .32, .035, .08, .50, -.13, -.10, C.steel);

      beam(g, [-.22, .05, -.14], [-.22, .45, -.14], .014, C.dark);
      beam(g, [.08, .05, -.14], [.08, .45, -.14], .014, C.dark);

      box(g, .36, .04, .32, -.07, .46, -.14, C.dark);

    }

    // BULLDOZER
    else if (type === "bulldozer") {

      box(g, .62, .22, .36, -.08, -.06, 0, C.yellow);

      [-.28, .18].forEach(x => {
        box(g, .28, .16, .44, x, -.24, 0, C.rubber);
      });

      box(g, .23, .30, .30, -.21, .19, 0, C.yellow);
      box(g, .17, .15, .02, -.20, .23, .17, C.gray);
      box(g, .095, .32, .60, .47, -.12, 0, C.steel, -.16);

    }

    // ======================================
    // SESUAIKAN UKURAN MODEL
    // ======================================

    g.updateMatrixWorld(true);

    const bounds = new THREE.Box3().setFromObject(g);

    if (!bounds.isEmpty()) {

      const size = bounds.getSize(new THREE.Vector3());
      const center = bounds.getCenter(new THREE.Vector3());

      const factor = 0.51 / Math.max(
        size.x,
        size.y,
        size.z
      );

      g.scale.setScalar(factor);

      g.position.copy(
        center.multiplyScalar(-factor)
      );
    }

    return g;
  }


  // ================================================
  // 4. KOMPONEN MODEL 3D BERPUTAR
  // ================================================

  if (!AFRAME.components["imip-alat-model"]) {

    AFRAME.registerComponent("imip-alat-model", {

      schema: {
        type: {
          type: "string",
          default: "excavator"
        }
      },

      init() {

        this.pivot = new THREE.Group();

        this.el.object3D.add(this.pivot);
      },

      update() {

        if (!this.pivot) return;

        for (const child of [...this.pivot.children]) {

          this.pivot.remove(child);

          child.traverse(obj => {

            if (obj.geometry) {
              obj.geometry.dispose();
            }

            if (obj.material) {
              obj.material.dispose();
            }

          });
        }

        this.pivot.rotation.set(0, 0, 0);

        this.pivot.add(
          buildShape(this.data.type)
        );
      },

      tick(time, delta) {

        if (!active || !this.pivot) return;

        this.pivot.rotation.y +=
          Math.min(delta || 16, 50) * 0.00045;

        this.pivot.position.y =
          0.006 * Math.sin(time * 0.0015);
      },

      remove() {

        if (this.pivot) {
          this.el.object3D.remove(this.pivot);
        }
      }
    });
  }


  // ================================================
  // 5. SALIN PAPAN BELAJAR K3
  // ================================================

  function renameId(root, oldId, newId) {

    const element = root.querySelector(`#${oldId}`);

    if (element) {
      element.id = newId;
    }

    return element;
  }


  function buildBoard() {

    const target = $("imipTarget");

    // Ini adalah papan K3 yang sudah berhasil.
    const k3Board = $("k3Learn3d");

    if (!target) return;

    // Jika masih ada papan V24/V25,
    // ganti dengan struktur papan K3.
    const existing = $("imipAlatBoard");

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
        "Papan k3Learn3d tidak ditemukan."
      );

      return;
    }

    // Salin keseluruhan papan Belajar K3.
    // Termasuk tiga tombol navigasi.
    const board = k3Board.cloneNode(true);

    board.id = "imipAlatBoard";

    board.setAttribute(
      "visible",
      "false"
    );


    // ======================================
    // GANTI ID AGAR TIDAK BENTROK
    // ======================================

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


    // ======================================
    // GANTI MODEL APD KE MODEL ALAT INDUSTRI
    // ======================================

    const model = renameId(
      board,
      "k3Model3d",
      "alatObject"
    );

    if (model) {

      model.removeAttribute(
        "k3-apd-model"
      );

      model.setAttribute(
        "imip-alat-model",
        "type: excavator"
      );
    }


    // ======================================
    // GANTI JUDUL PAPAN
    // ======================================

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


    // ======================================
    // GANTI AKSI TOMBOL K3 MENJADI AKSI ALAT
    // ======================================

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

      button.setAttribute(
        "data-action",
        replacement
      );

      // Click dari sistem A-Frame,
      // sama seperti Belajar K3.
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

    target.appendChild(board);

    console.log(
      "Papan alat industri menggunakan desain Belajar K3."
    );
  }


  // ================================================
  // 6. NAVIGASI MENU / SEBELUMNYA / LANJUT
  // ================================================

  let lastAction = "";
  let lastActionAt = 0;

  function runAction(action) {

    if (!active) return;

    // Hindari satu sentuhan menjalankan
    // dua kali perintah navigasi.
    const now = Date.now();

    if (
      action === lastAction &&
      now - lastActionAt < 280
    ) {
      return;
    }

    lastAction = action;
    lastActionAt = now;


    // MENU
    if (action === "alat-home") {

      exit();

    }

    // SEBELUMNYA
    else if (action === "alat-prev") {

      if (index > 0) {

        index--;

        render();
      }

    }

    // LANJUT / SELESAI
    else if (action === "alat-next") {

      if (
        index <
        ITEMS.length - 1
      ) {

        index++;

        render();

      } else {

        exit();

      }
    }
  }


  // ================================================
  // 7. SENTUH CADANGAN UNTUK HP
  // ================================================

  function installTouchFallback() {

    const scene = $("arScene");

    if (!scene) return;

    function attach() {

      const canvas = scene.canvas;

      if (
        !canvas ||
        canvas.dataset.alatV26Touch
      ) {
        return;
      }

      canvas.dataset.alatV26Touch = "1";

      const raycaster =
        new THREE.Raycaster();

      const pointer =
        new THREE.Vector2();

      let pointerDown = null;


      // Catat posisi awal jari.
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


      // Deteksi sentuhan tombol AR.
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

          const board = $("imipAlatBoard");

          if (
            !board ||
            !board.object3D.visible ||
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


          // Hindari salah tekan saat layar digeser.
          if (
            pointerDown &&
            pointerDown.id === event.pointerId
          ) {

            const distance = Math.hypot(
              event.clientX - pointerDown.x,
              event.clientY - pointerDown.y
            );

            pointerDown = null;

            if (distance > 25) {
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


          // Ubah titik sentuh ke koordinat 3D.
          pointer.x =
            ((event.clientX - rect.left) / rect.width)
            * 2 - 1;

          pointer.y =
            -((event.clientY - rect.top) / rect.height)
            * 2 + 1;


          scene.object3D.updateMatrixWorld(true);
          scene.camera.updateMatrixWorld(true);

          raycaster.setFromCamera(
            pointer,
            scene.camera
          );


          // Cari tiga tombol dari papan alat.
          const targets =
            board.querySelectorAll(
              '.clickable[data-action^="alat-"]'
            );

          const meshes = [];
          const actions = new Map();

          targets.forEach(element => {

            const action =
              element.getAttribute(
                "data-action"
              );

            // Pada alat pertama tombol
            // SEBELUMNYA belum aktif.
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

              actions.set(
                mesh.uuid,
                action
              );
            }
          });


          // Tentukan tombol yang disentuh.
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


  // ================================================
  // 8. PERBARUI KONTEN
  // ================================================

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

    if (!item) return;


    // Nomor alat.
    setText(
      "alatCounter",
      `ALAT ${index + 1} / ${ITEMS.length}`
    );


    // Nama alat.
    setText(
      "alatTitle",
      item.name
    );


    // Fungsi alat.
    setText(
      "alatFunction",
      item.use
    );


    // Keselamatan.
    setText(
      "alatSafety",
      `PERHATIKAN: ${item.safety}`
    );


    // Ubah tulisan tombol terakhir.
    setText(
      "alatNextLabel",
      index === ITEMS.length - 1
        ? "SELESAI"
        : "LANJUT"
    );


    // Ganti model 3D.
    const model = $("alatObject");

    if (model) {

      model.setAttribute(
        "imip-alat-model",
        "type",
        item.type
      );
    }


    // Tampilkan SEBELUMNYA setelah alat pertama.
    const prev = $("alatPrevGroup");

    if (prev) {

      prev.setAttribute(
        "visible",
        index > 0
      );
    }
  }


  // ================================================
  // 9. MEMULAI BELAJAR ALAT INDUSTRI
  // ================================================

  function start() {

    if (
      typeof state === "undefined" ||
      !state.started
    ) {
      return;
    }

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


    // Sembunyikan halaman AR lain.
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


    // Tampilkan papan alat industri.
    $("imipAlatBoard").setAttribute(
      "visible",
      true
    );


    // Sembunyikan kontrol HTML lama.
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


  // ================================================
  // 10. KEMBALI KE MENU UTAMA
  // ================================================

  function exit() {

    if (!active) return;

    active = false;

    const board = $("imipAlatBoard");

    if (board) {

      board.setAttribute(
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


  // ================================================
  // 11. INISIALISASI
  // ================================================

  window.IMIPAlat3D = {
    start,
    exit,
    items: ITEMS
  };


  function setup() {

    buildBoard();

    installTouchFallback();

    console.log(
      "IMIP ALAT V26: navigasi mengikuti Belajar K3"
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
