
"use strict";

// ==============================================
// IMIP QUIZ V25 - BELAJAR ALAT INDUSTRI IMIP
// Navigasi seperti Belajar K3
// MENU / SEBELUMNYA / LANJUT di layar HP
// ==============================================

(function () {

  // ==========================================
  // 1. DATA ALAT INDUSTRI
  // ==========================================

  const ITEMS = [
    {
      type: "excavator",
      name: "EXCAVATOR",
      use:
        "Menggali, memindahkan, dan memuat " +
        "material dengan boom, arm, serta bucket.",
      safety:
        "Kenali radius ayun, titik buta, dan " +
        "larangan mendekati alat yang bergerak."
    },
    {
      type: "conveyor",
      name: "CONVEYOR",
      use:
        "Mengangkut material secara berkelanjutan " +
        "melalui sabuk atau sistem pemindah.",
      safety:
        "Jauhi titik jepit dan bagian bergerak; " +
        "jangan membersihkan saat mesin berjalan."
    },
    {
      type: "loader",
      name: "WHEEL LOADER",
      use:
        "Mengambil material menggunakan bucket " +
        "lalu memuatnya ke truk atau area tujuan.",
      safety:
        "Perhatikan jalur kendaraan, titik buta, " +
        "serta posisi bucket."
    },
    {
      type: "crane",
      name: "CRANE",
      use:
        "Mengangkat dan memindahkan beban " +
        "dengan sistem pengangkat dan pengait.",
      safety:
        "Jangan berada di bawah beban tergantung; " +
        "area angkat harus dikendalikan."
    },
    {
      type: "furnace",
      name: "TUNGKU / FURNACE",
      use:
        "Unit proses bersuhu tinggi untuk pemanasan " +
        "atau peleburan material industri.",
      safety:
        "Waspadai panas ekstrem, percikan, gas, " +
        "dan pembatasan akses area."
    },
    {
      type: "boomtruck",
      name: "BOOM TRUCK",
      use:
        "Kendaraan dengan lengan pengangkat " +
        "untuk menangani material atau peralatan.",
      safety:
        "Periksa zona kerja, penopang kendaraan, " +
        "dan risiko kontak jaringan listrik."
    },
    {
      type: "skimmertapper",
      name: "SKIMMER & TAPPER",
      use:
        "Peralatan yang berkaitan dengan penanganan " +
        "terak dan proses tapping pada tungku.",
      safety:
        "Zona logam cair sangat berbahaya; hanya " +
        "petugas berwenang yang boleh mengoperasikan."
    },
    {
      type: "dumptruck",
      name: "DUMP TRUCK",
      use:
        "Mengangkut material curah dan menurunkannya " +
        "menggunakan bak jungkit.",
      safety:
        "Perhatikan jarak aman, area mundur, " +
        "dan kondisi permukaan saat dumping."
    },
    {
      type: "forklift",
      name: "FORKLIFT",
      use:
        "Mengangkat dan memindahkan barang " +
        "menggunakan garpu dan mast.",
      safety:
        "Jaga kestabilan muatan, kapasitas angkat, " +
        "dan jalur pejalan kaki."
    },
    {
      type: "bulldozer",
      name: "BULLDOZER",
      use:
        "Mendorong, meratakan, dan membentuk " +
        "permukaan material menggunakan blade.",
      safety:
        "Waspadai titik buta, lereng, dan orang " +
        "yang berada di lintasan alat."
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


  // ==========================================
  // 2. MATERIAL DAN BENTUK 3D
  // ==========================================

  function material(color) {
    return new THREE.MeshStandardMaterial({
      color: color,
      metalness: 0.28,
      roughness: 0.65
    });
  }

  function box(g, w, h, d, x, y, z, color, rz = 0) {
    const m = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      material(color)
    );

    m.position.set(x, y, z);
    m.rotation.z = rz;

    g.add(m);
    return m;
  }

  function cylinder(g, r, h, x, y, z, color, rx = 0) {
    const m = new THREE.Mesh(
      new THREE.CylinderGeometry(r, r, h, 18),
      material(color)
    );

    m.position.set(x, y, z);
    m.rotation.x = rx;

    g.add(m);
    return m;
  }

  function beam(g, from, to, radius, color) {
    const a = new THREE.Vector3(...from);
    const b = new THREE.Vector3(...to);

    const d = b.clone().sub(a);

    const m = new THREE.Mesh(
      new THREE.CylinderGeometry(
        radius,
        radius,
        d.length(),
        12
      ),
      material(color)
    );

    m.position.copy(a)
      .add(b)
      .multiplyScalar(0.5);

    m.quaternion.setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      d.normalize()
    );

    g.add(m);
    return m;
  }

  function wheel(g, x, y, z) {
    cylinder(
      g, 0.115, 0.06,
      x, y, z,
      C.rubber,
      Math.PI / 2
    );

    cylinder(
      g, 0.05, 0.067,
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


  // ==========================================
  // 3. MEMBUAT MODEL 3D ALAT INDUSTRI
  // ==========================================

  function buildShape(type) {

    const g = new THREE.Group();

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

    } else if (type === "conveyor") {

      [-.38, .30].forEach(x => {
        box(g, .045, .36, .04, x, -.13, 0, C.steel);
      });

      box(g, .91, .095, .37, -.02, .09, 0, C.dark, .12);
      box(g, .86, .022, .29, -.02, .15, 0, C.brown, .12);

      [-.30, .05, .31].forEach(x => {
        box(g, .11, .10, .15, x, .24 + x * .12, 0, C.brown);
      });

      [-.45, .43].forEach(x => {
        cylinder(
          g, .09, .37,
          x, .09 + x * .12, 0,
          C.steel,
          Math.PI / 2
        );
      });

    } else if (type === "loader") {

      box(g, .64, .26, .36, -.09, -.07, 0, C.yellow);
      box(g, .24, .33, .32, -.18, .18, 0, C.yellow);
      box(g, .20, .19, .02, -.18, .21, .17, C.gray);

      [-.28, .25].forEach(x => {
        wheel(g, x, -.24, .20);
      });

      beam(g, [.20, -.02, .08], [.48, .11, .08], .045, C.yellow);

      box(g, .29, .16, .40, .60, .01, 0, C.steel, -.15);

    } else if (type === "crane") {

      truck(g, C.orange);

      box(g, .23, .12, .28, .03, 0, 0, C.yellow);

      beam(g, [.08, .05, 0], [.37, .67, 0], .063, C.yellow);
      beam(g, [.37, .67, 0], [.51, .83, 0], .034, C.steel);
      beam(g, [.51, .83, 0], [.51, .19, 0], .006, C.dark);

      box(g, .08, .07, .075, .51, .14, 0, C.steel);

    } else if (type === "furnace") {

      cylinder(g, .30, .72, 0, 0, 0, C.steel);
      cylinder(g, .316, .065, 0, -.28, 0, C.dark);
      cylinder(g, .306, .045, 0, .29, 0, C.dark);

      box(g, .29, .17, .06, 0, -.08, .30, C.orange);

      beam(g, [.15, .28, 0], [.38, .55, 0], .07, C.gray);

      box(g, .20, .09, .07, 0, -.10, .345, 0xff6f00);

    } else if (type === "boomtruck") {

      truck(g, C.yellow);

      box(g, .20, .13, .30, .12, .01, 0, C.steel);

      beam(g, [.13, .10, 0], [.49, .62, 0], .050, C.yellow);
      beam(g, [.49, .62, 0], [.61, .75, 0], .025, C.steel);
      beam(g, [.61, .75, 0], [.61, .27, 0], .006, C.dark);

      box(g, .07, .06, .06, .61, .23, 0, C.dark);

    } else if (type === "skimmertapper") {

      cylinder(g, .25, .43, -.15, -.09, 0, C.steel);
      cylinder(g, .265, .055, -.15, .15, 0, C.dark);

      box(g, .25, .10, .05, -.15, -.07, .258, 0xff6f00);
      box(g, .24, .09, .29, .40, -.16, 0, C.dark);

      beam(g, [.35, -.10, .03], [.02, .21, .03], .036, C.yellow);
      box(g, .16, .04, .21, -.03, .23, .03, C.gray);

      beam(g, [.41, -.07, -.10], [.01, -.04, -.10], .020, C.steel);

    } else if (type === "dumptruck") {

      truck(g, C.orange);

      box(g, .49, .25, .38, .17, .11, 0, C.yellow, .19);
      box(g, .45, .04, .40, .20, -.015, 0, C.dark, .19);

    } else if (type === "forklift") {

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

    } else if (type === "bulldozer") {

      box(g, .62, .22, .36, -.08, -.06, 0, C.yellow);

      [-.28, .18].forEach(x => {
        box(g, .28, .16, .44, x, -.24, 0, C.rubber);
      });

      box(g, .23, .30, .30, -.21, .19, 0, C.yellow);
      box(g, .17, .15, .02, -.20, .23, .17, C.gray);
      box(g, .095, .32, .60, .47, -.12, 0, C.steel, -.16);
    }

    // Samakan ukuran model
    g.updateMatrixWorld(true);

    const bounds = new THREE.Box3().setFromObject(g);

    if (!bounds.isEmpty()) {
      const size = bounds.getSize(new THREE.Vector3());
      const center = bounds.getCenter(new THREE.Vector3());

      const factor = 0.51 / Math.max(
        size.x, size.y, size.z
      );

      g.scale.setScalar(factor);
      g.position.copy(center.multiplyScalar(-factor));
    }

    return g;
  }


  // ==========================================
  // 4. KOMPONEN A-FRAME MODEL BERPUTAR
  // ==========================================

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
            if (obj.geometry) obj.geometry.dispose();
            if (obj.material) obj.material.dispose();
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


  // ==========================================
  // 5. MEMBUAT PAPAN BELAJAR ALAT INDUSTRI
  // ==========================================

  function buildBoard() {

    const target = $("imipTarget");

    if (!target || $("imipAlatBoard")) return;

    const board = document.createElement("a-entity");

    board.id = "imipAlatBoard";

    board.setAttribute(
      "position",
      "0 0 0.14"
    );

    board.setAttribute(
      "visible",
      "false"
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

        <!-- PAPAN HIJAU -->
        <a-box
          position="0 -0.012 -0.032"
          width="1.52"
          height="1.42"
          depth="0.085"
          color="#045B12">
        </a-box>

        <!-- BINGKAI ORANYE -->
        <a-box
          position="0 0 -0.002"
          width="1.48"
          height="1.38"
          depth="0.047"
          color="#FD9802">
        </a-box>

        <!-- LATAR PUTIH -->
        <a-plane
          position="0 0 0.027"
          width="1.43"
          height="1.33"
          color="#FFFFFF">
        </a-plane>

        <!-- HEADER -->
        <a-box
          position="0 0.548 0.061"
          width="1.42"
          height="0.17"
          depth="0.036"
          color="#058901">
        </a-box>

        <a-text
          value="BELAJAR ALAT INDUSTRI IMIP"
          position="0 0.528 0.091"
          align="center"
          width="1.25"
          color="#FFFFFF">
        </a-text>

        <a-text
          id="alatCounter"
          value="ALAT 1 / 10"
          position="0 0.410 0.068"
          align="center"
          width="0.68"
          color="#058901">
        </a-text>

        <!-- AREA MODEL -->
        <a-box
          position="-0.35 0 0.050"
          width="0.65"
          height="0.69"
          depth="0.035"
          color="#E5F5DB">
        </a-box>

        <a-plane
          position="-0.35 -0.286 0.074"
          width="0.53"
          height="0.030"
          color="#86D101">
        </a-plane>

        <a-entity
          id="alatObject"
          imip-alat-model="type: excavator"
          position="-0.35 0.020 0.222">
        </a-entity>

        <a-text
          value="OBJEK BERPUTAR OTOMATIS"
          position="-0.35 -0.374 0.080"
          align="center"
          width="0.58"
          color="#43774B">
        </a-text>

        <!-- AREA PENJELASAN -->
        <a-plane
          position="0.37 0.005 0.054"
          width="0.66"
          height="0.70"
          color="#F7FFF2">
        </a-plane>

        <a-plane
          position="0.067 0.005 0.065"
          width="0.013"
          height="0.62"
          color="#86D101">
        </a-plane>

        <a-text
          id="alatTitle"
          value="EXCAVATOR"
          position="0.09 0.284 0.082"
          align="left"
          anchor="left"
          baseline="top"
          width="0.56"
          wrap-count="18"
          color="#058901">
        </a-text>

        <a-text
          id="alatFunction"
          value=""
          position="0.09 0.130 0.082"
          align="left"
          anchor="left"
          baseline="top"
          width="0.57"
          wrap-count="24"
          color="#184C2B">
        </a-text>

        <a-text
          id="alatSafety"
          value=""
          position="0.09 -0.190 0.082"
          align="left"
          anchor="left"
          baseline="top"
          width="0.57"
          wrap-count="26"
          color="#A85C00">
        </a-text>

        <a-text
          value="GUNAKAN TOMBOL NAVIGASI DI BAWAH LAYAR"
          position="0 -0.570 0.090"
          align="center"
          width="1.14"
          color="#43774B">
        </a-text>

      </a-entity>
    `;

    target.appendChild(board);
  }


  // ==========================================
  // 6. MEMBUAT NAVIGASI TETAP DI LAYAR
  // ==========================================

  function buildNav() {

    if (!$("alatNavStyleV25")) {

      const style = document.createElement("style");

      style.id = "alatNavStyleV25";

      style.textContent = `

        #alatNav {
          position: fixed;
          z-index: 100005;

          bottom: max(
            14px,
            env(safe-area-inset-bottom)
          );

          left: 10px;
          right: 10px;

          width: min(
            560px,
            calc(100% - 20px)
          );

          margin: 0 auto;

          display: grid;
          grid-template-columns: .85fr 1.25fr 1.1fr;
          gap: 8px;
        }

        #alatNav[hidden] {
          display: none !important;
        }

        #alatNav button {
          min-height: 66px;
          padding: 10px 4px;

          border: 2px solid transparent;
          border-radius: 14px;

          font-family: Arial, sans-serif;
          font-size: clamp(12px, 3.6vw, 17px);
          line-height: 1.15;
          font-weight: 800;
          text-align: center;

          cursor: pointer;
          touch-action: manipulation;

          -webkit-tap-highlight-color: transparent;

          box-shadow:
            0 5px 0 rgba(4, 75, 18, .42),
            0 8px 18px rgba(0, 0, 0, .22);
        }

        #alatNav .alat-menu {
          background: #86D101;
          color: #164B20;
        }

        #alatNav .alat-prev {
          background: #E8F6DF;
          color: #166127;
          border-color: #A8D994;
        }

        #alatNav .alat-next {
          background: #FD9802;
          color: #FFFFFF;
        }

        #alatNav button:disabled {
          opacity: .48;
          box-shadow: none;
        }

        #alatNav button:active:not(:disabled) {
          transform: translateY(3px);
        }

        #alatNav button:focus-visible {
          outline: 3px solid #058901;
          outline-offset: 3px;
        }

        @media (max-height: 480px)
          and (orientation: landscape) {

          #alatNav {
            bottom: 6px;
          }

          #alatNav button {
            min-height: 46px;
            padding: 6px 3px;
          }
        }
      `;

      document.head.appendChild(style);
    }

    let nav = $("alatNav");

    if (!nav) {
      nav = document.createElement("nav");
      nav.id = "alatNav";
      document.body.appendChild(nav);
    }

    nav.setAttribute(
      "aria-label",
      "Navigasi Belajar Alat Industri IMIP"
    );

    nav.hidden = true;

    nav.innerHTML = `

      <button
        type="button"
        class="alat-menu"
        data-action="home">
        MENU
      </button>

      <button
        type="button"
        class="alat-prev"
        data-action="prev">
        SEBELUMNYA
      </button>

      <button
        type="button"
        class="alat-next"
        data-action="next">
        LANJUT
      </button>
    `;

    // ======================================
    // INTERAKSI TOMBOL NAVIGASI
    // ======================================

    nav.addEventListener("click", event => {

      if (!active) return;

      const button =
        event.target.closest("button");

      if (
        !button ||
        !nav.contains(button) ||
        button.disabled
      ) {
        return;
      }

      const action = button.dataset.action;

      if (action === "home") {

        exit();

      } else if (action === "prev") {

        if (index > 0) {
          index--;
          render();
        }

      } else if (action === "next") {

        if (index < ITEMS.length - 1) {

          index++;
          render();

        } else {

          exit();

        }
      }
    });
  }


  // ==========================================
  // 7. MEMPERBARUI KONTEN
  // ==========================================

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

    setText(
      "alatCounter",
      `ALAT ${index + 1} / ${ITEMS.length}`
    );

    setText(
      "alatTitle",
      item.name
    );

    setText(
      "alatFunction",
      item.use
    );

    setText(
      "alatSafety",
      `PERHATIKAN: ${item.safety}`
    );

    const model = $("alatObject");

    if (model) {
      model.setAttribute(
        "imip-alat-model",
        "type",
        item.type
      );
    }

    const nav = $("alatNav");

    if (nav) {

      const prev = nav.querySelector(".alat-prev");
      const next = nav.querySelector(".alat-next");

      if (prev) {
        prev.disabled = index === 0;
      }

      if (next) {
        next.textContent =
          index === ITEMS.length - 1
            ? "SELESAI"
            : "LANJUT";
      }
    }
  }


  // ==========================================
  // 8. MEMULAI PEMBELAJARAN
  // ==========================================

  function start() {

    if (
      typeof state === "undefined" ||
      !state.started ||
      !$("imipAlatBoard")
    ) {
      return;
    }

    index = 0;
    active = true;

    state.screen = "alat3d";
    state.category = "pp";

    // Sembunyikan halaman lain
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

    // Tampilkan papan alat industri
    $("imipAlatBoard").setAttribute(
      "visible",
      true
    );

    // Sembunyikan kontrol halaman lain
    [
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

    // Tampilkan navigasi alat industri
    if ($("alatNav")) {
      $("alatNav").hidden = false;
    }

    render();
  }


  // ==========================================
  // 9. KEMBALI KE MENU
  // ==========================================

  function exit() {

    if (!active) return;

    active = false;

    if ($("alatNav")) {
      $("alatNav").hidden = true;
    }

    const board = $("imipAlatBoard");

    if (board) {
      board.setAttribute(
        "visible",
        false
      );
    }

    if (typeof goHome === "function") {
      goHome();
    }
  }


  // ==========================================
  // 10. INISIALISASI
  // ==========================================

  window.IMIPAlat3D = {
    start,
    exit,
    items: ITEMS
  };

  function setup() {

    buildBoard();
    buildNav();

    console.log(
      "IMIP ALAT V25: Navigasi siap"
    );
  }

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      setup
    );

  } else {

    setup();
  }

})();
