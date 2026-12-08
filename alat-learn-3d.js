"use strict";

// =====================================================
// IMIP QUIZ V46
// BELAJAR 10 ALAT INDUSTRI
// MODEL GLB + NAVIGASI AR
// SELESAI BELAJAR -> KUIS ALAT INDUSTRI
// =====================================================

(function () {
  const ITEMS = [
    {
      type: "excavator",
      name: "EXCAVATOR",
      file: "excavator.glb",
      use: "Menggali dan memindahkan material menggunakan boom, arm, dan bucket.",
      safety: "Waspadai radius ayun, titik buta, dan area kerja alat.",
    },
    {
      type: "conveyor",
      name: "CONVEYOR",
      file: "conveyor-belt.glb",
      use: "Memindahkan material secara berkelanjutan menggunakan sistem sabuk.",
      safety:
        "Jauhi titik jepit dan bagian bergerak. Ikuti prosedur isolasi energi sebelum perawatan.",
    },
    {
      type: "loader",
      name: "WHEEL LOADER",
      file: "wheel-loader.glb",
      use: "Memuat serta memindahkan material menggunakan bucket di bagian depan.",
      safety: "Perhatikan jalur kendaraan, titik buta, dan posisi bucket.",
    },
    {
      type: "crane",
      name: "CRANE",
      file: "tower-crane.glb",
      use: "Mengangkat serta memindahkan beban menggunakan sistem pengangkat.",
      safety: "Jangan berada di bawah beban tergantung; jaga zona angkat.",
    },
    {
      type: "furnace",
      name: "TUNGKU / FURNACE",
      file: "blast-furnace.glb",
      use: "Digunakan pada proses pemanasan atau peleburan material bersuhu tinggi.",
      safety: "Waspadai panas ekstrem, percikan, gas, dan zona terbatas.",
    },
    {
      type: "boomtruck",
      name: "BOOM TRUCK",
      file: "crane-truck.glb",
      use: "Kendaraan dengan lengan pengangkat untuk pemindahan peralatan dan material.",
      safety:
        "Periksa penopang, area kerja, serta jarak aman dari kabel listrik.",
    },
    {
      type: "cerobong",
      name: "CEROBONG ASAP",
      file: "chimney-stack.glb",
      use: "Menyalurkan gas buang proses industri ke titik pelepasan yang dirancang.",
      safety:
        "Waspadai gas buang, panas, area terbatas, dan pekerjaan di ketinggian.",
    },
    {
      type: "dumptruck",
      name: "DUMP TRUCK",
      file: "dump-truck.glb",
      use: "Mengangkut dan menurunkan material curah dengan bak jungkit.",
      safety:
        "Perhatikan titik buta, jalur mundur, dan kestabilan saat dumping.",
    },
    {
      type: "forklift",
      name: "FORKLIFT",
      file: "forklift.glb",
      use: "Mengangkat serta memindahkan muatan menggunakan garpu dan mast.",
      safety:
        "Perhatikan kapasitas angkat, kestabilan muatan, dan pejalan kaki.",
    },
    {
      type: "bulldozer",
      name: "BULLDOZER",
      file: "bulldozer.glb",
      use: "Mendorong dan meratakan material menggunakan blade di depan kendaraan.",
      safety: "Waspadai lereng, titik buta, dan keberadaan orang di lintasan.",
    },
  ];

  window.IMIP_ALAT_ITEMS = ITEMS;

  const $ = (id) => document.getElementById(id);

  if (!window.AFRAME) {
    console.error("A-Frame belum dimuat.");
    return;
  }

  const THREE = AFRAME.THREE;
  const MODEL_FOLDER = "./models/alat/";
  const MODEL_SIZE = 0.5;

  let index = 0;
  let active = false;
  let lastAction = "";
  let lastActionAt = 0;

  // =====================================================
  // HITUNG BATAS MODEL GLB
  // =====================================================

  function getLocalBounds(root) {
    root.updateWorldMatrix(true, true);

    const inverseRoot = root.matrixWorld.clone().invert();
    const bounds = new THREE.Box3().makeEmpty();

    root.traverse((node) => {
      if (!node.isMesh || !node.geometry) return;

      if (!node.geometry.boundingBox) {
        node.geometry.computeBoundingBox();
      }

      if (!node.geometry.boundingBox) return;

      const box = node.geometry.boundingBox.clone();

      const relative = new THREE.Matrix4().multiplyMatrices(
        inverseRoot,
        node.matrixWorld,
      );

      bounds.union(box.applyMatrix4(relative));
    });

    return bounds;
  }

  // =====================================================
  // KOMPONEN PEMUAT MODEL GLB
  // =====================================================

  if (!AFRAME.components["imip-alat-glb"]) {
    AFRAME.registerComponent("imip-alat-glb", {
      schema: {
        type: {
          type: "string",
          default: "excavator",
        },
      },

      init() {
        this.modelEntity = null;

        this.pivotEl = document.createElement("a-entity");
        this.el.appendChild(this.pivotEl);

        this.statusEl = document.createElement("a-text");

        this.statusEl.setAttribute("align", "center");
        this.statusEl.setAttribute("baseline", "center");
        this.statusEl.setAttribute("width", "0.55");
        this.statusEl.setAttribute("wrap-count", "18");
        this.statusEl.setAttribute("position", "0 0 0.16");
        this.statusEl.setAttribute("color", "#285C37");

        this.el.appendChild(this.statusEl);
      },

      status(message, error = false) {
        if (!this.statusEl) return;

        this.statusEl.setAttribute("value", message);
        this.statusEl.setAttribute("visible", !!message);
        this.statusEl.setAttribute("color", error ? "#B45316" : "#285C37");
      },

      update() {
        if (!this.pivotEl || !this.statusEl) return;

        const item = ITEMS.find((x) => x.type === this.data.type);

        if (!item) {
          this.status("MODEL TIDAK DIKENAL", true);
          return;
        }

        if (this.modelEntity) {
          this.modelEntity.remove();
          this.modelEntity = null;
        }

        this.pivotEl.object3D.rotation.set(0, 0, 0);
        this.pivotEl.object3D.position.set(0, 0, 0);

        this.status("MEMUAT MODEL 3D...");

        const entity = document.createElement("a-entity");
        this.modelEntity = entity;

        const path = MODEL_FOLDER + encodeURIComponent(item.file);

        entity.addEventListener("model-loaded", () => {
          if (this.modelEntity !== entity) return;

          const mesh = entity.getObject3D("mesh");

          if (!mesh) {
            this.status("MODEL TIDAK TERBACA", true);
            return;
          }

          const root = entity.object3D;

          root.position.set(0, 0, 0);
          root.rotation.set(0, 0, 0);
          root.scale.setScalar(1);

          const bounds = getLocalBounds(root);

          if (bounds.isEmpty()) {
            this.status("UKURAN MODEL TIDAK TERBACA", true);
            return;
          }

          const dimensions = bounds.getSize(new THREE.Vector3());

          const center = bounds.getCenter(new THREE.Vector3());

          const longest = Math.max(dimensions.x, dimensions.y, dimensions.z);

          if (!Number.isFinite(longest) || longest <= 0) {
            this.status("UKURAN MODEL TIDAK VALID", true);
            return;
          }

          const factor = MODEL_SIZE / longest;

          root.scale.setScalar(factor);

          root.position.set(
            -center.x * factor,
            -center.y * factor,
            -center.z * factor,
          );

          this.status("");

          console.log("GLB berhasil dimuat:", item.file);
        });

        entity.addEventListener("model-error", (error) => {
          if (this.modelEntity !== entity) return;

          this.status("GAGAL MEMUAT GLB", true);

          console.error("Gagal memuat model:", path, error.detail);
        });

        this.pivotEl.appendChild(entity);

        entity.setAttribute("gltf-model", `url(${path})`);
      },

      tick(time, delta) {
        const panel = $("imipAlatBoard");

        if (
          !active ||
          !panel ||
          !panel.object3D.visible ||
          !this.pivotEl ||
          !this.modelEntity
        ) {
          return;
        }

        if (!this.modelEntity.getObject3D("mesh")) return;

        const pivot = this.pivotEl.object3D;

        pivot.rotation.y += Math.min(delta || 16, 50) * 0.00042;

        pivot.position.y = 0.008 * Math.sin(time * 0.0016);
      },

      remove() {
        if (this.modelEntity) this.modelEntity.remove();
        if (this.pivotEl) this.pivotEl.remove();
        if (this.statusEl) this.statusEl.remove();
      },
    });
  }

  // =====================================================
  // MEMBUAT PAPAN BELAJAR ALAT INDUSTRI
  // =====================================================

  function renameId(root, oldId, newId) {
    const element = root.querySelector(`#${oldId}`);

    if (element) element.id = newId;

    return element;
  }

  function buildBoard() {
    const target = $("imipTarget");
    const k3Board = $("k3Learn3d");

    if (!target) return;

    const existing = $("imipAlatBoard");

    if (existing) {
      if (existing.querySelector('.clickable[data-action="alat-next"]')) {
        return;
      }

      existing.remove();
    }

    if (!k3Board) {
      console.error("Papan Belajar K3 tidak ditemukan.");
      return;
    }

    const board = k3Board.cloneNode(true);

    board.id = "imipAlatBoard";
    board.setAttribute("visible", false);

    renameId(board, "k3BoardFloat", "alatBoardFloat");
    renameId(board, "k3Counter", "alatCounter");
    renameId(board, "k3ItemTitle", "alatTitle");
    renameId(board, "k3ItemDescription", "alatFunction");
    renameId(board, "k3ItemCheck", "alatSafety");
    renameId(board, "k3PrevGroup", "alatPrevGroup");
    renameId(board, "k3NextLabel", "alatNextLabel");

    // Ganti model K3 dengan alat industri

    const oldModel = board.querySelector("#k3Model3d");

    if (oldModel) {
      const model = document.createElement("a-entity");

      model.id = "alatObject";

      model.setAttribute("position", "-0.35 0.02 0.222");

      model.setAttribute("scale", "1 1 1");

      model.setAttribute("imip-alat-glb", "type: excavator");

      oldModel.replaceWith(model);
    }

    // Mengganti judul papan

    board.querySelectorAll("a-text").forEach((element) => {
      if (element.getAttribute("value") === "BELAJAR KESELAMATAN KERJA") {
        element.setAttribute("value", "BELAJAR ALAT INDUSTRI IMIP");
      }
    });

    // Mengubah aksi tombol agar tidak memakai aksi K3

    const buttons = board.querySelectorAll(".clickable[data-action]");

    buttons.forEach((button) => {
      const action = button.getAttribute("data-action");

      const replacement = {
        home: "alat-home",
        "k3-prev": "alat-prev",
        next: "alat-next",
      }[action];

      if (!replacement) return;

      button.setAttribute("data-action", replacement);

      button.addEventListener("click", () => {
        if (!active || typeof state === "undefined" || !state.markerFound) {
          return;
        }

        runAction(replacement);
      });
    });

    target.appendChild(board);

    console.log("Papan Belajar Alat Industri siap.");
  }

  // =====================================================
  // PINDAH DARI BELAJAR KE KUIS ALAT INDUSTRI
  // =====================================================

  function startAlatQuiz() {
    active = false;

    const board = $("imipAlatBoard");

    if (board) {
      board.setAttribute("visible", false);
    }

    // Kategori "pp" dipakai oleh quiz-3d.js
    // sebagai kategori kuis Alat Industri.

    if (window.IMIPQuiz3D?.start) {
      window.IMIPQuiz3D.start("pp");
      return;
    }

    if (typeof openModule === "function") {
      openModule("quiz", "pp");
      return;
    }

    console.error("Kuis Alat Industri belum tersedia.");

    if (typeof goHome === "function") {
      goHome();
    }
  }

  // =====================================================
  // NAVIGASI BELAJAR
  // =====================================================

  function runAction(action) {
    if (!active) return;

    const now = Date.now();

    if (action === lastAction && now - lastActionAt < 280) {
      return;
    }

    lastAction = action;
    lastActionAt = now;

    if (action === "alat-home") {
      exit();
      return;
    }

    if (action === "alat-prev") {
      if (index > 0) {
        index--;
        render();
      }
      return;
    }

    if (action === "alat-next") {
      if (index < ITEMS.length - 1) {
        index++;
        render();
      } else {
        startAlatQuiz();
      }
    }
  }

  // =====================================================
  // SISTEM SENTUH HP
  // =====================================================

  function installTouchFallback() {
    const scene = $("arScene");

    if (!scene) return;

    function attach() {
      const canvas = scene.canvas;

      if (!canvas || canvas.dataset.alatV46Touch) {
        return;
      }

      canvas.dataset.alatV46Touch = "1";

      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2();

      let pointerDown = null;

      canvas.addEventListener(
        "pointerdown",
        (event) => {
          pointerDown = {
            id: event.pointerId,
            x: event.clientX,
            y: event.clientY,
          };
        },
        { passive: true },
      );

      canvas.addEventListener(
        "pointercancel",
        () => {
          pointerDown = null;
        },
        { passive: true },
      );

      canvas.addEventListener(
        "pointerup",
        (event) => {
          if (
            !active ||
            typeof state === "undefined" ||
            !state.markerFound ||
            state.screen !== "alat3d"
          ) {
            return;
          }

          if (!$("imipAlatBoard")?.object3D.visible || !scene.camera) {
            return;
          }

          if (event.pointerType === "mouse" && event.button !== 0) {
            return;
          }

          if (pointerDown && pointerDown.id === event.pointerId) {
            const moved = Math.hypot(
              event.clientX - pointerDown.x,
              event.clientY - pointerDown.y,
            );

            pointerDown = null;

            if (moved > 25) return;
          }

          const rect = canvas.getBoundingClientRect();

          if (!rect.width || !rect.height) return;

          pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;

          pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

          scene.object3D.updateMatrixWorld(true);
          scene.camera.updateMatrixWorld(true);

          raycaster.setFromCamera(pointer, scene.camera);

          const targets = $("imipAlatBoard").querySelectorAll(
            '.clickable[data-action^="alat-"]',
          );

          const meshes = [];
          const byUuid = new Map();

          targets.forEach((element) => {
            const action = element.getAttribute("data-action");

            if (action === "alat-prev" && index === 0) {
              return;
            }

            const mesh = element.getObject3D("mesh");

            if (mesh) {
              meshes.push(mesh);
              byUuid.set(mesh.uuid, action);
            }
          });

          const hits = raycaster.intersectObjects(meshes, false);

          if (!hits.length) return;

          const action = byUuid.get(hits[0].object.uuid);

          if (action) runAction(action);
        },
        { passive: true },
      );
    }

    if (scene.canvas) {
      attach();
    } else {
      scene.addEventListener("renderstart", attach, { once: true });
    }
  }

  // =====================================================
  // MENAMPILKAN MATERI ALAT INDUSTRI
  // =====================================================

  function setText(id, value) {
    const element = $(id);

    if (element) {
      element.setAttribute("value", String(value));
    }
  }

  function render() {
    const item = ITEMS[index];

    if (!item) return;

    setText("alatCounter", `ALAT ${index + 1} / ${ITEMS.length}`);

    setText("alatTitle", item.name);
    setText("alatFunction", item.use);

    setText("alatSafety", `PERHATIKAN: ${item.safety}`);

    setText("alatNextLabel", index === ITEMS.length - 1 ? "SELESAI" : "LANJUT");

    const model = $("alatObject");

    if (model) {
      model.setAttribute("imip-alat-glb", "type", item.type);
    }

    const prev = $("alatPrevGroup");

    if (prev) {
      prev.setAttribute("visible", index > 0);
    }
  }

  // =====================================================
  // MEMBUKA BELAJAR ALAT INDUSTRI
  // =====================================================

  function start() {
    if (typeof state === "undefined" || !state.started) {
      return;
    }

    if (!$("imipAlatBoard")) {
      buildBoard();
    }

    if (!$("imipAlatBoard")) return;

    index = 0;
    active = true;

    lastAction = "";
    lastActionAt = 0;

    state.screen = "alat3d";
    state.category = "pp";

    [
      "welcome3d",
      "menu3d",
      "content3d",
      "k3Learn3d",
      "imipQuiz3d",
      "quiz3d",
    ].forEach((id) => {
      const element = $(id);

      if (element) {
        element.setAttribute("visible", false);
      }
    });

    $("imipAlatBoard").setAttribute("visible", true);

    [
      "alatNav",
      "touchDock",
      "startBackup",
      "k3FixedNav",
      "imipQuizOverlay",
      "quizControls",
    ].forEach((id) => {
      const element = $(id);

      if (element) element.hidden = true;
    });

    render();
  }

  // =====================================================
  // KEMBALI KE MENU
  // =====================================================

  function exit() {
    if (!active) return;

    active = false;

    const board = $("imipAlatBoard");

    if (board) {
      board.setAttribute("visible", false);
    }

    if (typeof goHome === "function") {
      goHome();
    }
  }

  // =====================================================
  // AKSES GLOBAL
  // =====================================================

  window.IMIPAlat3D = {
    start,
    exit,
    items: ITEMS,
  };

  // =====================================================
  // INISIALISASI
  // =====================================================

  function setup() {
    buildBoard();
    installTouchFallback();

    console.log("IMIP QUIZ V46: Belajar Alat Industri siap.");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setup, { once: true });
  } else {
    setup();
  }
})();
