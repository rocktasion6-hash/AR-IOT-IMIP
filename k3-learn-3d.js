
"use strict";

// =======================================================
// IMIP QUIZ - BELAJAR K3 V32
// GLB tetap, tombol AR lebih mudah ditekan pada HP.
// Tidak mengubah index.html selain versi script.
// =======================================================

window.IMIP_K3_ITEMS = [
  {
    type: "helmet",
    name: "HELM KESELAMATAN",
    description: "Melindungi kepala terhadap risiko benturan dan benda jatuh sesuai jenis helm dan bahaya kerja.",
    check: "Periksa retak, suspensi, dan ukuran sebelum dipakai."
  },
  {
    type: "harness",
    name: "FULL-BODY HARNESS",
    description: "Bagian dari sistem perlindungan jatuh saat bekerja di ketinggian dan harus digunakan dengan sistem pendukung yang sesuai.",
    check: "Periksa webbing, jahitan, pengait, dan titik sambung."
  },
  {
    type: "goggles",
    name: "KACAMATA PELINDUNG",
    description: "Membantu melindungi mata dari partikel terbang. Pilih jenis pelindung yang sesuai dengan bahaya pekerjaan.",
    check: "Periksa lensa, bingkai, dan kecocokan saat dipakai."
  },
  {
    type: "respirator",
    name: "RESPIRATOR",
    description: "Respirator yang tepat dapat membantu melindungi pernapasan dari kontaminan tertentu, bergantung pada jenis dan filter yang dipakai.",
    check: "Pastikan filter sesuai bahaya, kondisi baik, dan seal wajah rapat."
  },
  {
    type: "gloves",
    name: "SARUNG TANGAN KERJA",
    description: "Membantu melindungi tangan dari bahaya tertentu. Pilih material sesuai risiko dan tugas pekerjaan.",
    check: "Periksa robekan, ukuran, dan kecocokan material."
  },
  {
    type: "boots",
    name: "SEPATU KESELAMATAN",
    description: "Alas kaki keselamatan membantu mengurangi risiko cedera kaki sesuai fitur perlindungan yang dimilikinya.",
    check: "Periksa pelindung jari, sol, dan kondisi sepatu."
  },
  {
    type: "vest",
    name: "ROMPI VISIBILITAS",
    description: "Warna mencolok dan material reflektif membantu pekerja lebih mudah terlihat dalam kondisi yang sesuai.",
    check: "Periksa pita reflektif, ukuran, dan bagian pengikat."
  },
  {
    type: "earmuffs",
    name: "PELINDUNG TELINGA",
    description: "Ear muff yang tepat membantu mengurangi paparan kebisingan ketika dipilih dan dikenakan dengan benar.",
    check: "Periksa bantalan telinga, headband, dan kerapatan pas."
  }
];

(function () {
  if (!window.AFRAME) {
    console.error("K3 V32: A-Frame belum dimuat.");
    return;
  }

  const THREE = AFRAME.THREE;
  const $ = id => document.getElementById(id);
  const MODEL_FOLDER = "./models/k3/";

  const MODEL_FILES = {
    helmet: "yellow-hard-hat.glb",
    harness: "fall-arrest-harness.glb",
    goggles: "safety-goggles.glb",
    respirator: "half-mask-respirator.glb",
    gloves: "leather-work-gloves.glb",
    boots: "steel-toe-work-boots.glb",
    vest: "hi-vis-vest-on-form (1).glb",
    earmuffs: "safety-ear-defenders.glb"
  };

  // =================================================
  // 1. MODEL GLB DAN PENGATURAN UKURAN OTOMATIS
  // =================================================

  function boundsInLocalCoordinates(root) {
    root.updateWorldMatrix(true, true);

    const inverse = root.matrixWorld.clone().invert();
    const bounds = new THREE.Box3().makeEmpty();

    root.traverse(node => {
      if (!node.isMesh || !node.geometry) return;

      if (!node.geometry.boundingBox) {
        node.geometry.computeBoundingBox();
      }

      if (!node.geometry.boundingBox) return;

      const relative = new THREE.Matrix4()
        .multiplyMatrices(inverse, node.matrixWorld);

      bounds.union(
        node.geometry.boundingBox
          .clone()
          .applyMatrix4(relative)
      );
    });

    return bounds;
  }

  if (!AFRAME.components["k3-apd-model"]) {
    AFRAME.registerComponent("k3-apd-model", {
      schema: {
        type: {
          type: "string",
          default: "helmet"
        }
      },

      init() {
        this.currentModel = null;

        this.pivotEl = document.createElement("a-entity");
        this.el.appendChild(this.pivotEl);

        this.statusEl = document.createElement("a-text");
        this.statusEl.setAttribute("align", "center");
        this.statusEl.setAttribute("baseline", "center");
        this.statusEl.setAttribute("width", "0.55");
        this.statusEl.setAttribute("wrap-count", "21");
        this.statusEl.setAttribute("position", "0 0 0.16");
        this.statusEl.setAttribute("color", "#285C37");

        this.el.appendChild(this.statusEl);
      },

      status(message, isError = false) {
        this.statusEl.setAttribute("value", message);
        this.statusEl.setAttribute("visible", Boolean(message));
        this.statusEl.setAttribute(
          "color",
          isError ? "#B45316" : "#285C37"
        );
      },

      update() {
        if (!this.pivotEl || !this.statusEl) return;

        const filename = MODEL_FILES[this.data.type];

        if (!filename) {
          return this.status("MODEL APD TIDAK DIKENAL", true);
        }

        if (this.currentModel) {
          this.currentModel.remove();
        }

        this.pivotEl.object3D.rotation.set(0, 0, 0);
        this.pivotEl.object3D.position.set(0, 0, 0);

        this.status("MEMUAT MODEL 3D...");

        const entity = document.createElement("a-entity");
        this.currentModel = entity;

        const path = MODEL_FOLDER +
          encodeURIComponent(filename).replace(
            /[()]/g,
            c => "%" + c.charCodeAt(0)
              .toString(16)
              .toUpperCase()
          );

        entity.addEventListener("model-loaded", () => {
          if (this.currentModel !== entity) return;

          const mesh = entity.getObject3D("mesh");

          if (!mesh) {
            return this.status("MODEL TIDAK TERBACA", true);
          }

          const root = entity.object3D;

          root.position.set(0, 0, 0);
          root.rotation.set(0, 0, 0);
          root.scale.setScalar(1);

          const bounds = boundsInLocalCoordinates(root);

          if (bounds.isEmpty()) {
            return this.status(
              "UKURAN MODEL TIDAK TERBACA",
              true
            );
          }

          const size = bounds.getSize(
            new THREE.Vector3()
          );

          const center = bounds.getCenter(
            new THREE.Vector3()
          );

          const longest = Math.max(
            size.x,
            size.y,
            size.z
          );

          if (!Number.isFinite(longest) || longest <= 0) {
            return this.status("UKURAN MODEL TIDAK VALID", true);
          }

          // Ukuran helm tetap lebih kecil.
          const factor = (
            this.data.type === "helmet" ? 0.36 : 0.54
          ) / longest;

          root.scale.setScalar(factor);

          root.position.set(
            -center.x * factor,
            -center.y * factor,
            -center.z * factor
          );

          this.status("");
        });

        entity.addEventListener("model-error", error => {
          if (this.currentModel !== entity) return;

          this.status("GAGAL MEMUAT MODEL", true);
          console.error("K3: gagal memuat", path, error.detail);
        });

        this.pivotEl.appendChild(entity);

        entity.setAttribute(
          "gltf-model",
          `url(${path})`
        );
      },

      tick(time, delta) {
        const board = $("k3Learn3d");

        if (
          !board ||
          !board.object3D.visible ||
          !this.currentModel
        ) return;

        if (!this.currentModel.getObject3D("mesh")) return;

        this.pivotEl.object3D.rotation.y +=
          Math.min(delta || 16, 50) * 0.00042;

        this.pivotEl.object3D.position.y =
          0.008 * Math.sin(time * 0.0016);
      },

      remove() {
        this.currentModel?.remove();
        this.pivotEl?.remove();
        this.statusEl?.remove();
      }
    });
  }

  // =================================================
  // 2. AREA SENTUH K3 MENGIKUTI PAPAN AR
  // =================================================

  function setupTouch() {
    const scene = $("arScene");
    const board = $("k3Learn3d");

    if (!scene || !board) return;
    if ($("imipK3TouchCoverV32")) return;

    const actions = ["home", "k3-prev", "next"];

    const colors = {
      home: "#86D101",
      "k3-prev": "#E8F6DF",
      next: "#FD9802"
    };

    // Lapisan transparan untuk menangkap sentuhan HP.
    // Tidak mengubah tampilan tombol AR.
    const cover = document.createElement("div");

    cover.id = "imipK3TouchCoverV32";

    cover.style.cssText =
      "position:fixed;" +
      "inset:0;" +
      "z-index:10020;" +
      "pointer-events:none;" +
      "display:none";

    const surface = document.createElement("div");

    surface.style.cssText =
      "position:absolute;" +
      "pointer-events:auto;" +
      "touch-action:manipulation;" +
      "background:rgba(0,0,0,.001);" +
      "border-radius:16px;" +
      "-webkit-tap-highlight-color:transparent";

    surface.setAttribute("aria-label", "Navigasi K3");

    cover.appendChild(surface);
    document.body.appendChild(cover);

    let areas = [];
    let lastAction = "";
    let lastTime = 0;

    function active() {
      return (
        typeof state !== "undefined" &&
        state.started &&
        state.markerFound &&
        state.screen === "learn" &&
        state.category === "k3" &&
        board.object3D &&
        board.object3D.visible
      );
    }

    // =================================================
    // 3. HITUNG POSISI TOMBOL PADA LAYAR HP
    // =================================================

    function getScreenArea(action, rect) {
      const el = board.querySelector(
        '.clickable[data-action="' + action + '"]'
      );

      if (!el || !el.getObject3D("mesh")) {
        return null;
      }

      // Jangan mendeteksi tombol yang disembunyikan.
      for (let e = el; e; e = e.parentElement) {
        if (e.object3D && !e.object3D.visible) {
          return null;
        }

        if (e === board) break;
      }

      const mesh = el.getObject3D("mesh");

      const w = Number(el.getAttribute("width"));
      const h = Number(el.getAttribute("height"));

      const z = (
        Number(el.getAttribute("depth")) || 0
      ) / 2;

      if (!(w > 0 && h > 0)) return null;

      mesh.updateWorldMatrix(true, false);

      // Titik sudut tombol diproyeksikan ke layar.
      const points = [
        [-w / 2, -h / 2],
        [w / 2, -h / 2],
        [-w / 2, h / 2],
        [w / 2, h / 2]
      ].map(([x, y]) => {
        const p = new THREE.Vector3(x, y, z)
          .applyMatrix4(mesh.matrixWorld)
          .project(scene.camera);

        return {
          x: rect.left + (p.x + 1) * rect.width / 2,
          y: rect.top + (1 - p.y) * rect.height / 2,
          z: p.z
        };
      });

      if (!points.every(p =>
        Number.isFinite(p.x) &&
        Number.isFinite(p.y) &&
        p.z >= -1 &&
        p.z <= 1
      )) {
        return null;
      }

      const xs = points.map(p => p.x);
      const ys = points.map(p => p.y);

      const cx = (
        Math.min(...xs) + Math.max(...xs)
      ) / 2;

      const cy = (
        Math.min(...ys) + Math.max(...ys)
      ) / 2;

      // Area tekan minimal 82 x 76 piksel.
      // Inilah perbaikan utama dari V31.
      const width = Math.max(
        82,
        Math.max(...xs) - Math.min(...xs) + 32
      );

      const height = Math.max(
        76,
        Math.max(...ys) - Math.min(...ys) + 36
      );

      return {
        el,
        action,
        cx,
        cy,
        left: cx - width / 2,
        right: cx + width / 2,
        top: cy - height / 2,
        bottom: cy + height / 2
      };
    }

    // =================================================
    // 4. POSISI AREA SENTUH MENGIKUTI MARKER
    // =================================================

    function reposition() {
      if (!active() || !scene.canvas || !scene.camera) {
        cover.style.display = "none";
        areas = [];
        return;
      }

      const rect = scene.canvas.getBoundingClientRect();

      if (!rect.width || !rect.height) {
        cover.style.display = "none";
        areas = [];
        return;
      }

      board.object3D.updateWorldMatrix(true, true);
      scene.camera.updateWorldMatrix(true, false);

      areas = actions
        .filter(action =>
          action !== "k3-prev" ||
          state.lessonIndex > 0
        )
        .map(action => getScreenArea(action, rect))
        .filter(Boolean);

      if (!areas.length) {
        cover.style.display = "none";
        return;
      }

      const left = Math.min(...areas.map(a => a.left));
      const right = Math.max(...areas.map(a => a.right));
      const top = Math.min(...areas.map(a => a.top));
      const bottom = Math.max(...areas.map(a => a.bottom));

      cover.style.display = "block";

      surface.style.left = left + "px";
      surface.style.top = top + "px";
      surface.style.width = right - left + "px";
      surface.style.height = bottom - top + "px";
    }

    // =================================================
    // 5. PILIH TOMBOL TERDEKAT DENGAN JARI
    // =================================================

    function closestButton(x, y) {
      let found = null;
      let distance = Infinity;

      for (const button of areas) {
        if (
          x < button.left ||
          x > button.right ||
          y < button.top ||
          y > button.bottom
        ) {
          continue;
        }

        const d = Math.hypot(
          x - button.cx,
          y - button.cy
        );

        if (d < distance) {
          found = button;
          distance = d;
        }
      }

      return found;
    }

    // =================================================
    // 6. AKSI MENU / SEBELUMNYA / LANJUT
    // =================================================

    function execute(action, element) {
      if (!active() || !actions.includes(action)) return;

      if (
        action === "k3-prev" &&
        state.lessonIndex === 0
      ) {
        return;
      }

      if (typeof handleAction !== "function") return;

      const now = performance.now();

      // Cegah dua event dari satu sentuhan.
      if (
        lastAction === action &&
        now - lastTime < 250
      ) {
        return;
      }

      lastAction = action;
      lastTime = now;

      // Efek warna sesaat saat ditekan.
      element?.setAttribute(
        "color",
        action === "next"
          ? "#FFB748"
          : "#C5ED8F"
      );

      setTimeout(() => {
        if (element?.isConnected) {
          element.setAttribute(
            "color",
            colors[action]
          );
        }
      }, 130);

      handleAction(action);
    }

    // =================================================
    // 7. SENTUH LANGSUNG VIA KONTROL TRANSPARAN
    // =================================================

    surface.addEventListener("pointerdown", event => {
      if (
        !active() ||
        (event.pointerType === "mouse" && event.button !== 0)
      ) {
        return;
      }

      reposition();

      const chosen = closestButton(
        event.clientX,
        event.clientY
      );

      if (!chosen) return;

      event.preventDefault();
      event.stopPropagation();

      execute(chosen.action, chosen.el);
    }, { passive: false });

    // Hindari klik tambahan ke kanvas A-Frame.
    surface.addEventListener("click", event => {
      event.preventDefault();
      event.stopPropagation();
    });

    // =================================================
    // 8. CADANGAN SENTUH LANGSUNG PADA KANVAS
    // =================================================

    function attachFallback() {
      const canvas = scene.canvas;

      if (
        !canvas ||
        canvas.dataset.imipK3TouchV32
      ) {
        return;
      }

      canvas.dataset.imipK3TouchV32 = "1";

      let down = null;

      canvas.addEventListener("pointerdown", event => {
        if (active()) {
          down = {
            id: event.pointerId,
            x: event.clientX,
            y: event.clientY
          };
        }
      }, { passive: true });

      canvas.addEventListener("pointerup", event => {
        if (
          !active() ||
          (event.pointerType === "mouse" && event.button !== 0)
        ) {
          return;
        }

        if (down && down.id === event.pointerId) {
          const moved = Math.hypot(
            event.clientX - down.x,
            event.clientY - down.y
          );

          down = null;

          if (moved > 25) return;
        }

        reposition();

        const chosen = closestButton(
          event.clientX,
          event.clientY
        );

        if (chosen) {
          execute(chosen.action, chosen.el);
        }
      }, { passive: true });

      canvas.addEventListener("pointercancel", () => {
        down = null;
      }, { passive: true });
    }

    if (scene.canvas) {
      attachFallback();
    } else {
      scene.addEventListener(
        "renderstart",
        attachFallback,
        { once: true }
      );
    }

    // =================================================
    // 9. MENCEGAH AKSI GANDA DARI A-FRAME
    // =================================================

    board.addEventListener("click", event => {
      if (
        !active() ||
        !(event.target instanceof Element)
      ) {
        return;
      }

      const el = event.target.closest(
        ".clickable[data-action]"
      );

      if (!el || !board.contains(el)) return;

      const action = el.getAttribute("data-action");

      if (!actions.includes(action)) return;

      event.stopImmediatePropagation();

      execute(action, el);
    }, true);

    // =================================================
    // 10. IKUTI GERAKAN MARKER AR
    // =================================================

    function frame() {
      reposition();
      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);

    console.log(
      "K3 V32: area sentuh navigasi besar aktif."
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      setupTouch
    );
  } else {
    setupTouch();
  }
})();
