
"use strict";

// =====================================================
// IMIP QUIZ - BELAJAR K3 V31
// 8 MODEL APD GLB REALISTIS
// NAVIGASI SENTUH RESPONSIF SEPERTI BELAJAR ALAT
// =====================================================

// =====================================================
// 1. DATA PEMBELAJARAN K3
// =====================================================

window.IMIP_K3_ITEMS = [
  {
    type: "helmet",
    name: "HELM KESELAMATAN",
    description:
      "Melindungi kepala terhadap risiko " +
      "benturan dan benda jatuh sesuai " +
      "jenis helm dan bahaya kerja.",
    check:
      "Periksa retak, suspensi, dan ukuran " +
      "sebelum dipakai."
  },
  {
    type: "harness",
    name: "FULL-BODY HARNESS",
    description:
      "Bagian dari sistem perlindungan jatuh " +
      "saat bekerja di ketinggian dan harus " +
      "digunakan dengan sistem pendukung " +
      "yang sesuai.",
    check:
      "Periksa webbing, jahitan, pengait, " +
      "dan titik sambung."
  },
  {
    type: "goggles",
    name: "KACAMATA PELINDUNG",
    description:
      "Membantu melindungi mata dari partikel " +
      "terbang. Pilih jenis pelindung yang " +
      "sesuai dengan bahaya pekerjaan.",
    check:
      "Periksa lensa, bingkai, dan " +
      "kecocokan saat dipakai."
  },
  {
    type: "respirator",
    name: "RESPIRATOR",
    description:
      "Respirator yang tepat dapat membantu " +
      "melindungi pernapasan dari kontaminan " +
      "tertentu, bergantung pada jenis dan " +
      "filter yang dipakai.",
    check:
      "Pastikan filter sesuai bahaya, " +
      "kondisi baik, dan seal wajah rapat."
  },
  {
    type: "gloves",
    name: "SARUNG TANGAN KERJA",
    description:
      "Membantu melindungi tangan dari bahaya " +
      "tertentu. Pilih material sesuai risiko " +
      "dan tugas pekerjaan.",
    check:
      "Periksa robekan, ukuran, dan " +
      "kecocokan material."
  },
  {
    type: "boots",
    name: "SEPATU KESELAMATAN",
    description:
      "Alas kaki keselamatan membantu " +
      "mengurangi risiko cedera kaki sesuai " +
      "fitur perlindungan yang dimilikinya.",
    check:
      "Periksa pelindung jari, sol, " +
      "dan kondisi sepatu."
  },
  {
    type: "vest",
    name: "ROMPI VISIBILITAS",
    description:
      "Warna mencolok dan material reflektif " +
      "membantu pekerja lebih mudah terlihat " +
      "dalam kondisi yang sesuai.",
    check:
      "Periksa pita reflektif, ukuran, " +
      "dan bagian pengikat."
  },
  {
    type: "earmuffs",
    name: "PELINDUNG TELINGA",
    description:
      "Ear muff yang tepat membantu " +
      "mengurangi paparan kebisingan ketika " +
      "dipilih dan dikenakan dengan benar.",
    check:
      "Periksa bantalan telinga, headband, " +
      "dan kerapatan pas."
  }
];


// =====================================================
// 2. KOMPONEN MODEL APD GLB
// =====================================================

(function () {

  if (!window.AFRAME) {
    console.error("IMIP K3: A-Frame belum dimuat.");
    return;
  }

  const THREE = AFRAME.THREE;

  const MODEL_FOLDER = "./models/k3/";

  const MAX_SIZE = 0.54;

  // Nama file GLB sesuai proyek sebelumnya.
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
  // 3. MEMBUAT URL MODEL
  // =================================================

  function modelUrl(filename) {

    const encoded = encodeURIComponent(filename)
      .replace(/[()]/g, character => {

        return "%" +
          character.charCodeAt(0)
            .toString(16)
            .toUpperCase();
      });

    return MODEL_FOLDER + encoded;
  }


  // =================================================
  // 4. MENGHITUNG UKURAN MODEL GLB
  // =================================================

  function getLocalBounds(root) {

    root.updateWorldMatrix(true, true);

    const inverseRoot =
      root.matrixWorld.clone().invert();

    const bounds =
      new THREE.Box3().makeEmpty();

    root.traverse(node => {

      if (!node.isMesh || !node.geometry) {
        return;
      }

      if (!node.geometry.boundingBox) {
        node.geometry.computeBoundingBox();
      }

      if (!node.geometry.boundingBox) {
        return;
      }

      const localBox =
        node.geometry.boundingBox.clone();

      const relativeMatrix =
        new THREE.Matrix4().multiplyMatrices(
          inverseRoot,
          node.matrixWorld
        );

      localBox.applyMatrix4(relativeMatrix);

      bounds.union(localBox);
    });

    return bounds;
  }


  // =================================================
  // 5. REGISTER KOMPONEN A-FRAME
  // =================================================

  if (!AFRAME.components["k3-apd-model"]) {

    AFRAME.registerComponent("k3-apd-model", {

      schema: {
        type: {
          type: "string",
          default: "helmet"
        }
      },


      // =============================================
      // INISIALISASI MODEL
      // =============================================

      init() {

        this.modelEntity = null;

        this.pivotEl =
          document.createElement("a-entity");

        this.el.appendChild(this.pivotEl);


        // Status model tidak ikut berputar.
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
          "21"
        );

        this.statusEl.setAttribute(
          "position",
          "0 0 0.16"
        );

        this.statusEl.setAttribute(
          "color",
          "#285C37"
        );

        this.el.appendChild(this.statusEl);
      },


      // =============================================
      // MENAMPILKAN STATUS MODEL
      // =============================================

      showStatus(message, error = false) {

        if (!this.statusEl) return;

        this.statusEl.setAttribute(
          "value",
          message
        );

        this.statusEl.setAttribute(
          "visible",
          Boolean(message)
        );

        this.statusEl.setAttribute(
          "color",
          error ? "#B45316" : "#285C37"
        );
      },


      // =============================================
      // MEMUAT MODEL APD
      // =============================================

      update() {

        if (!this.pivotEl || !this.statusEl) {
          return;
        }

        const filename =
          MODEL_FILES[this.data.type];

        if (!filename) {

          this.showStatus(
            "JENIS APD TIDAK DIKENAL",
            true
          );

          return;
        }


        // Hapus model lama.
        if (this.modelEntity) {

          this.modelEntity.remove();

          this.modelEntity = null;
        }


        // Reset rotasi.
        this.pivotEl.object3D.rotation.set(
          0, 0, 0
        );

        this.pivotEl.object3D.position.set(
          0, 0, 0
        );

        this.showStatus(
          "MEMUAT MODEL 3D..."
        );


        const entity =
          document.createElement("a-entity");

        const path = modelUrl(filename);

        this.modelEntity = entity;


        // =========================================
        // MODEL BERHASIL DIMUAT
        // =========================================

        entity.addEventListener(
          "model-loaded",
          () => {

            if (this.modelEntity !== entity) {
              return;
            }

            const model =
              entity.getObject3D("mesh");

            if (!model) {

              this.showStatus(
                "MODEL TIDAK TERBACA",
                true
              );

              return;
            }


            const root = entity.object3D;

            root.position.set(0, 0, 0);
            root.rotation.set(0, 0, 0);
            root.scale.setScalar(1);


            // Hitung ukuran objek.
            const bounds = getLocalBounds(root);

            if (bounds.isEmpty()) {

              this.showStatus(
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

              this.showStatus(
                "UKURAN MODEL TIDAK VALID",
                true
              );

              return;
            }


            // Helm dibuat sedikit lebih kecil.
            const modelSize =
              this.data.type === "helmet"
                ? 0.36
                : MAX_SIZE;

            const factor =
              modelSize / longest;


            // Sesuaikan ukuran otomatis.
            root.scale.setScalar(factor);


            // Pusatkan model pada panel.
            root.position.set(
              -center.x * factor,
              -center.y * factor,
              -center.z * factor
            );


            // Pertahankan material asli GLB.
            this.showStatus("");

            console.log(
              "IMIP K3: berhasil memuat:",
              filename
            );
          }
        );


        // =========================================
        // MODEL GAGAL DIMUAT
        // =========================================

        entity.addEventListener(
          "model-error",
          error => {

            if (this.modelEntity !== entity) {
              return;
            }

            this.showStatus(
              "GAGAL MEMUAT MODEL",
              true
            );

            console.error(
              "IMIP K3: gagal memuat:",
              path,
              error.detail
            );
          }
        );


        this.pivotEl.appendChild(entity);

        entity.setAttribute(
          "gltf-model",
          `url(${path})`
        );
      },


      // =============================================
      // ANIMASI ROTASI 3D OTOMATIS
      // =============================================

      tick(time, delta) {

        const panel =
          document.getElementById("k3Learn3d");

        if (
          !panel ||
          !panel.object3D.visible ||
          !this.modelEntity ||
          !this.pivotEl
        ) {
          return;
        }

        const model =
          this.modelEntity.getObject3D("mesh");

        if (!model) {
          return;
        }

        const pivot =
          this.pivotEl.object3D;


        // Putar perlahan 360 derajat.
        pivot.rotation.y +=
          Math.min(delta || 16, 50) *
          0.00042;


        // Efek melayang halus.
        pivot.position.y =
          0.008 *
          Math.sin(time * 0.0016);
      },


      // =============================================
      // MEMBERSIHKAN MODEL
      // =============================================

      remove() {

        if (this.modelEntity) {
          this.modelEntity.remove();
        }

        if (this.statusEl) {
          this.statusEl.remove();
        }

        if (this.pivotEl) {
          this.pivotEl.remove();
        }

        this.modelEntity = null;
        this.statusEl = null;
        this.pivotEl = null;
      }

    });
  }

})();


// =====================================================
// 6. SISTEM NAVIGASI SENTUH K3 V31
// MENU / SEBELUMNYA / LANJUT
// =====================================================

(function () {

  // Hindari pemasangan event dua kali.
  if (window.IMIPK3TouchV31) {
    return;
  }

  window.IMIPK3TouchV31 = true;

  const get = id =>
    document.getElementById(id);

  const AKSI = new Set([
    "home",
    "k3-prev",
    "next"
  ]);

  let aksiTerakhir = "";
  let waktuTerakhir = 0;


  // =================================================
  // 7. INISIALISASI NAVIGASI
  // =================================================

  function setupSentuhK3() {

    const scene = get("arScene");

    const board = get("k3Learn3d");

    const THREE =
      window.AFRAME && window.AFRAME.THREE;

    if (!scene || !board || !THREE) {

      console.error(
        "K3 V31: scene atau papan K3 tidak ditemukan."
      );

      return;
    }


    // =============================================
    // CEK MODUL BELAJAR K3 SEDANG AKTIF
    // =============================================

    function sedangBelajarK3() {

      return (
        typeof state !== "undefined" &&
        state.started &&
        state.markerFound &&
        state.screen === "learn" &&
        state.category === "k3" &&
        !!board.object3D &&
        board.object3D.visible
      );
    }


    // =============================================
    // AMBIL TOMBOL YANG BISA DITEKAN
    // =============================================

    function tombolAktif() {

      return [
        ...board.querySelectorAll(
          ".clickable[data-action]"
        )
      ].filter(el => {

        const aksi =
          el.getAttribute("data-action");

        if (!AKSI.has(aksi)) {
          return false;
        }


        // Tombol sebelumnya tidak aktif
        // pada APD pertama.
        if (
          aksi === "k3-prev" &&
          state.lessonIndex === 0
        ) {
          return false;
        }

        return !!el.getObject3D("mesh");
      });
    }


    // =============================================
    // EFEK VISUAL TOMBOL DITEKAN
    // =============================================

    function beriEfekTekan(el) {

      if (!el) return;

      const warnaAwal =
        el.getAttribute("color");

      const warnaAktif =
        el.dataset.action === "next"
          ? "#FFB94D"
          : "#CFF094";

      el.setAttribute(
        "color",
        warnaAktif
      );


      // Kembalikan warna tombol.
      setTimeout(() => {

        if (el.isConnected) {

          el.setAttribute(
            "color",
            warnaAwal
          );
        }

      }, 140);
    }


    // =============================================
    // MENJALANKAN AKSI TOMBOL
    // =============================================

    function prosesAksi(aksi, el) {

      if (
        !sedangBelajarK3() ||
        !AKSI.has(aksi)
      ) {
        return;
      }

      if (
        aksi === "k3-prev" &&
        state.lessonIndex === 0
      ) {
        return;
      }

      if (
        typeof handleAction !== "function"
      ) {

        console.error(
          "K3 V31: handleAction tidak ditemukan."
        );

        return;
      }


      // =========================================
      // MENCEGAH KLIK GANDA
      // =========================================

      const sekarang = performance.now();

      if (
        aksi === aksiTerakhir &&
        sekarang - waktuTerakhir < 300
      ) {
        return;
      }

      aksiTerakhir = aksi;
      waktuTerakhir = sekarang;


      // Efek tekan.
      beriEfekTekan(el);


      // Pakai navigasi dari app.js
      // yang sudah berhasil.
      handleAction(aksi);
    }


    // =================================================
    // 8. INTERAKSI CLICK DARI A-FRAME
    // =================================================

    board.addEventListener(
      "click",
      event => {

        if (!sedangBelajarK3()) {
          return;
        }

        if (
          !(event.target instanceof Element)
        ) {
          return;
        }

        const el =
          event.target.closest(
            ".clickable[data-action]"
          );

        if (
          !el ||
          !board.contains(el)
        ) {
          return;
        }

        const aksi =
          el.getAttribute("data-action");

        if (!AKSI.has(aksi)) {
          return;
        }


        // Cegah listener lama menjalankan
        // satu aksi dua kali.
        event.stopImmediatePropagation();

        prosesAksi(aksi, el);
      },
      true
    );


    // =================================================
    // 9. SISTEM SENTUH LANGSUNG DI KAMERA HP
    // =================================================

    function pasangPadaKanvas() {

      const canvas = scene.canvas;

      if (
        !canvas ||
        canvas.dataset.imipK3V31
      ) {
        return;
      }

      canvas.dataset.imipK3V31 = "1";

      const raycaster =
        new THREE.Raycaster();

      const pointer =
        new THREE.Vector2();

      let awal = null;


      // =========================================
      // CATAT POSISI AWAL JARI
      // =========================================

      canvas.addEventListener(
        "pointerdown",
        event => {

          if (!sedangBelajarK3()) {
            return;
          }

          awal = {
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
          awal = null;
        },
        { passive: true }
      );


      // =========================================
      // SAAT JARI DIANGKAT
      // =========================================

      canvas.addEventListener(
        "pointerup",
        event => {

          if (
            !sedangBelajarK3() ||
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


          // Hindari salah tekan
          // ketika pengguna menggeser layar.
          if (
            awal &&
            awal.id === event.pointerId
          ) {

            const geser = Math.hypot(
              event.clientX - awal.x,
              event.clientY - awal.y
            );

            awal = null;

            if (geser > 25) {
              return;
            }
          }


          // =====================================
          // POSISI KANVAS
          // =====================================

          const rect =
            canvas.getBoundingClientRect();

          if (
            !rect.width ||
            !rect.height
          ) {
            return;
          }


          // =====================================
          // KONVERSI SENTUHAN KE KOORDINAT 3D
          // =====================================

          pointer.x =
            (
              (event.clientX - rect.left)
              / rect.width
            ) * 2 - 1;

          pointer.y =
            -(
              (event.clientY - rect.top)
              / rect.height
            ) * 2 + 1;


          // Perbarui posisi scene dan kamera.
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


          // =====================================
          // AMBIL SEMUA TOMBOL AKTIF
          // =====================================

          const semua = tombolAktif();

          const meshes = semua.map(
            el => el.getObject3D("mesh")
          );


          // =====================================
          // CEK APAKAH JARI MENGENAI TOMBOL
          // =====================================

          const hits =
            raycaster.intersectObjects(
              meshes,
              false
            );

          let pilihan = null;

          if (hits.length) {

            pilihan = semua.find(
              el =>
                el.getObject3D("mesh") ===
                hits[0].object
            ) || null;
          }


          // =================================================
          // 10. TAMBAHAN TOLERANSI SENTUHAN
          // =================================================

          if (!pilihan) {

            let jarakTerdekat = Infinity;

            for (const el of semua) {

              const mesh =
                el.getObject3D("mesh");

              const lebar = Number(
                el.getAttribute("width")
              );

              const tinggi = Number(
                el.getAttribute("height")
              );

              const tebal = Number(
                el.getAttribute("depth")
              ) || 0;

              if (
                !mesh ||
                !(lebar > 0 && tinggi > 0)
              ) {
                continue;
              }


              mesh.updateWorldMatrix(
                true,
                false
              );


              // =================================
              // EMPAT TITIK SUDUT TOMBOL
              // =================================

              const sudut = [
                [-lebar / 2, -tinggi / 2],
                [lebar / 2, -tinggi / 2],
                [-lebar / 2, tinggi / 2],
                [lebar / 2, tinggi / 2]
              ].map(([x, y]) => {

                const p =
                  new THREE.Vector3(
                    x,
                    y,
                    tebal / 2
                  );

                p.applyMatrix4(
                  mesh.matrixWorld
                );

                p.project(scene.camera);

                return {
                  x:
                    rect.left +
                    (p.x + 1) *
                    rect.width / 2,

                  y:
                    rect.top +
                    (1 - p.y) *
                    rect.height / 2,

                  z: p.z
                };
              });


              // Pastikan titik terlihat
              // dalam ruang kamera.
              if (
                !sudut.every(p =>
                  Number.isFinite(p.x) &&
                  Number.isFinite(p.y) &&
                  p.z >= -1 &&
                  p.z <= 1
                )
              ) {
                continue;
              }


              const kiri = Math.min(
                ...sudut.map(p => p.x)
              );

              const kanan = Math.max(
                ...sudut.map(p => p.x)
              );

              const atas = Math.min(
                ...sudut.map(p => p.y)
              );

              const bawah = Math.max(
                ...sudut.map(p => p.y)
              );


              // Tambah area sentuh 10 piksel
              // supaya mudah ditekan di HP.
              const toleransi = 10;


              if (
                event.clientX <
                  kiri - toleransi ||

                event.clientX >
                  kanan + toleransi ||

                event.clientY <
                  atas - toleransi ||

                event.clientY >
                  bawah + toleransi
              ) {
                continue;
              }


              // Pilih tombol yang
              // paling dekat dengan jari.
              const jarak = Math.hypot(
                event.clientX -
                  (kiri + kanan) / 2,

                event.clientY -
                  (atas + bawah) / 2
              );

              if (jarak < jarakTerdekat) {

                jarakTerdekat = jarak;

                pilihan = el;
              }
            }
          }


          // =====================================
          // JALANKAN AKSI TOMBOL TERPILIH
          // =====================================

          if (pilihan) {

            prosesAksi(
              pilihan.getAttribute(
                "data-action"
              ),
              pilihan
            );
          }

        },
        { passive: true }
      );


      console.log(
        "K3 V31: tombol MENU, SEBELUMNYA, LANJUT siap."
      );
    }


    // =============================================
    // TUNGGU KANVAS AR SIAP
    // =============================================

    if (scene.canvas) {

      pasangPadaKanvas();

    } else {

      scene.addEventListener(
        "renderstart",
        pasangPadaKanvas,
        { once: true }
      );
    }
  }


  // =================================================
  // 11. INISIALISASI
  // =================================================

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      setupSentuhK3
    );

  } else {

    setupSentuhK3();
  }

})();
