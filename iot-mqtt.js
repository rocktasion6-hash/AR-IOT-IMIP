
"use strict";

// =============================================================
// IMIP QUIZ - IoT Conveyor V3
// Wokwi ESP32 -> MQTT EMQX -> WebAR IMIP
// Format JSON sesuai sketch.ino
// =============================================================

(function () {

  if (
    window.IMIPIoT &&
    window.IMIPIoT.version === "3"
  ) {
    return;
  }


  // ===========================================================
  // 1. KONFIGURASI MQTT
  // ===========================================================

  const CONFIG = {

    broker:
      "wss://broker.emqx.io:8084/mqtt",

    topic:
      "industri-ar/demo-4827/conveyor01/telemetry",

    staleMs: 12000
  };


  const $ = id =>
    document.getElementById(id);


  // ===========================================================
  // 2. STATUS KONEKSI DAN DATA SENSOR
  // ===========================================================

  const connection = {

    connected: false,

    subscribed: false,

    lastReceivedAt: 0,

    data: null,

    raw: "",

    error: ""
  };


  let client = null;

  let panel = null;

  let boardLabel = null;

  let previousLabel = null;

  let previousColor = null;

  let labelChanged = false;


  // ===========================================================
  // 3. MEMBACA JSON DARI ESP32 WOKWI
  // ===========================================================

  function parseTelemetry(payload) {

    if (
      !payload ||
      typeof payload !== "object" ||
      Array.isArray(payload)
    ) {
      return null;
    }


    // Format asli ESP32:
    //
    // {
    //   "machine": "conveyor01",
    //   "rpm": 63,
    //   "temperature": 39.7,
    //   "sensor_temperature": 38.0,
    //   "temperature_source": "SIMULATED",
    //   "status": "RUNNING",
    //   "temp_status": "NORMAL"
    // }


    const source =
      payload.data &&
      typeof payload.data === "object"
        ? {
            ...payload,
            ...payload.data
          }
        : payload;


    return {

      machine:
        source.machine ?? "conveyor01",


      // RPM dari potensiometer.
      rpm:
        source.rpm ?? null,


      // Suhu aktual sensor DS18B20.
      sensorTemp:
        source.sensor_temperature ??
        source.suhu_ds18b20 ??
        null,


      // Suhu motor simulasi otomatis.
      motorTemp:
        source.temperature ??
        source.suhu_motor ??
        null,


      // RUNNING / STOPPED.
      motorStatus:
        source.status ??
        source.motor_status ??
        null,


      // NORMAL / WARNING.
      condition:
        source.temp_status ??
        source.condition ??
        null,


      // Sumber suhu motor.
      temperatureSource:
        source.temperature_source ??
        null

    };
  }


  // ===========================================================
  // 4. FORMAT ANGKA
  // ===========================================================

  function numberText(
    value,
    digits = 1
  ) {

    if (
      value === null ||
      value === undefined ||
      value === ""
    ) {
      return "—";
    }


    const number = Number(value);


    return Number.isFinite(number)
      ? number.toFixed(digits)
      : "—";
  }


  // ===========================================================
  // 5. MEMBUAT PANEL MONITOR IOT
  // ===========================================================

  function buildPanel() {

    if ($("imipIotMonitor")) {

      panel = $("imipIotMonitor");

      return;
    }


    // =========================================
    // STYLE MONITOR
    // =========================================

    const style =
      document.createElement("style");


    style.id = "imip-iot-style-v3";


    style.textContent = `

      #imipIotMonitor {

        position: fixed;

        top: calc(
          72px + env(safe-area-inset-top, 0px)
        );

        right: 10px;

        width: min(
          268px,
          calc(100vw - 20px)
        );

        z-index: 10015;

        padding: 12px;

        box-sizing: border-box;

        background: rgba(
          253, 253, 252, .96
        );

        color: #2c4a3e;

        border: 2px solid #3b6649;

        border-radius: 14px;

        box-shadow:
          0 8px 24px rgba(0,0,0,.16);

        font: 13px/1.4 Arial, sans-serif;
      }


      #imipIotMonitor[hidden] {

        display: none !important;
      }


      #imipIotMonitor * {

        box-sizing: border-box;
      }


      #imipIotMonitor .iot-head {

        display: flex;

        align-items: center;

        justify-content: space-between;

        gap: 8px;

        font-weight: 800;

        margin-bottom: 5px;
      }


      #imipIotMonitor .iot-dot {

        width: 10px;

        height: 10px;

        flex-shrink: 0;

        border-radius: 50%;

        background: #d9a52b;
      }


      #imipIotMonitor .iot-dot.live {

        background: #29965c;
      }


      #imipIotMonitor .iot-dot.offline {

        background: #c4534b;
      }


      #imipIotMonitor .iot-connection {

        font-size: 11px;

        color: #506b58;

        margin-bottom: 9px;
      }


      #imipIotMonitor .iot-grid {

        display: grid;

        grid-template-columns: 1fr 1fr;

        gap: 7px;
      }


      #imipIotMonitor .iot-card {

        min-width: 0;

        background: #eaf3e8;

        border-radius: 9px;

        padding: 8px;
      }


      #imipIotMonitor .iot-card small {

        display: block;

        color: #587260;

        font-size: 10px;
      }


      #imipIotMonitor .iot-card strong {

        display: block;

        overflow-wrap: anywhere;

        font-size: 15px;

        margin-top: 2px;
      }


      #imipIotMonitor .iot-condition {

        margin: 9px 0 0;

        font-weight: 700;
      }


      #imipIotMonitor .iot-condition.warning {

        color: #b35c00;
      }


      #imipIotMonitor details {

        margin-top: 8px;
      }


      #imipIotMonitor summary {

        cursor: pointer;

        font-weight: 600;
      }


      #imipIotMonitor pre {

        white-space: pre-wrap;

        overflow-wrap: anywhere;

        max-height: 120px;

        overflow: auto;

        background: #f2f5ef;

        border-radius: 7px;

        padding: 7px;

        font-size: 10px;
      }

    `;


    document.head.appendChild(style);


    // =========================================
    // HTML MONITOR
    // =========================================

    panel =
      document.createElement("section");


    panel.id = "imipIotMonitor";


    panel.hidden = true;


    panel.setAttribute(
      "aria-label",
      "Monitor IoT Conveyor"
    );


    panel.innerHTML = `

      <div class="iot-head">

        <span>
          MONITOR IOT CONVEYOR
        </span>

        <span
          class="iot-dot offline"
          id="iotDot">
        </span>

      </div>


      <div
        id="iotConnection"
        class="iot-connection">

        Menyiapkan koneksi...

      </div>


      <div class="iot-grid">

        <div class="iot-card">

          <small>RPM</small>

          <strong id="iotRpm">
            —
          </strong>

        </div>


        <div class="iot-card">

          <small>Suhu DS18B20</small>

          <strong id="iotSensorTemp">
            —
          </strong>

        </div>


        <div class="iot-card">

          <small>Suhu Motor</small>

          <strong id="iotMotorTemp">
            —
          </strong>

        </div>


        <div class="iot-card">

          <small>Status Motor</small>

          <strong id="iotMotorStatus">
            —
          </strong>

        </div>

      </div>


      <p
        class="iot-condition"
        id="iotCondition">

        Status suhu: —

      </p>


      <details>

        <summary>
          Lihat data MQTT asli
        </summary>

        <pre id="iotRaw">
Belum ada pesan.
        </pre>

      </details>

    `;


    document.body.appendChild(panel);
  }


  // ===========================================================
  // 6. CEK APAKAH CONVEYOR SEDANG DIBUKA
  // ===========================================================

  function isConveyorOpen() {

    if (
      typeof state === "undefined" ||
      state.screen !== "alat3d"
    ) {
      return false;
    }


    const name = String(
      $("alatTitle")
        ?.getAttribute("value") || ""
    )
      .trim()
      .toUpperCase();


    // Monitor hanya untuk alat kedua.
    return name === "CONVEYOR";
  }


  // ===========================================================
  // 7. CARI LABEL PADA PAPAN AR
  // ===========================================================

  function getBoardLabel() {

    if (
      boardLabel &&
      boardLabel.isConnected
    ) {
      return boardLabel;
    }


    const board =
      $("imipAlatBoard");


    if (!board) {
      return null;
    }


    boardLabel = [
      ...board.querySelectorAll("a-text")
    ].find(

      element =>
        element.getAttribute("value") ===
        "OBJEK BERPUTAR OTOMATIS"

    ) || null;


    if (boardLabel) {

      previousLabel =
        boardLabel.getAttribute("value");

      previousColor =
        boardLabel.getAttribute("color");
    }


    return boardLabel;
  }


  // ===========================================================
  // 8. UPDATE INFORMASI IOT DI PAPAN AR
  // ===========================================================

  function updateBoardLabel(
    isOpen,
    live
  ) {

    const label =
      getBoardLabel();


    if (!label) {
      return;
    }


    // =========================================
    // KEMBALIKAN LABEL SAAT PINDAH ALAT
    // =========================================

    if (!isOpen) {

      if (labelChanged) {

        label.setAttribute(
          "value",
          previousLabel ||
          "OBJEK BERPUTAR OTOMATIS"
        );


        if (previousColor !== null) {

          label.setAttribute(
            "color",
            previousColor
          );
        }


        labelChanged = false;
      }


      return;
    }


    // =========================================
    // TAMPILKAN INFORMASI IOT
    // =========================================

    labelChanged = true;


    const data =
      connection.data;


    const rpm =
      numberText(data?.rpm, 0);


    const temperature =
      numberText(data?.motorTemp, 1);


    label.setAttribute(
      "value",

      live
        ? `IOT LIVE: ${rpm} RPM | ${temperature} C`
        : "IOT: MENUNGGU DATA"
    );


    label.setAttribute(
      "color",
      live ? "#058901" : "#A85C00"
    );
  }


  // ===========================================================
  // 9. MEMPERBARUI MONITOR SECARA REALTIME
  // ===========================================================

  function renderMonitor() {

    if (!panel) {
      return;
    }


    const open =
      isConveyorOpen();


    panel.hidden = !open;


    // =========================================
    // CEK KESEGARAN DATA
    // =========================================

    const fresh =
      connection.lastReceivedAt > 0 &&
      Date.now() - connection.lastReceivedAt <
      CONFIG.staleMs;


    const live =
      connection.connected &&
      connection.subscribed &&
      fresh;


    updateBoardLabel(
      open,
      live
    );


    if (!open) {
      return;
    }


    // =========================================
    // STATUS KONEKSI
    // =========================================

    let statusText =
      "Menghubungkan ke MQTT...";


    if (!connection.connected) {

      statusText =
        connection.error ||
        "Broker MQTT belum terhubung.";

    } else if (!connection.subscribed) {

      statusText =
        "Terhubung; sedang subscribe topic...";

    } else if (!connection.lastReceivedAt) {

      statusText =
        "Terhubung; menunggu data dari Wokwi...";

    } else if (!fresh) {

      statusText =
        "Data terakhir sudah lama. Periksa Wokwi.";

    } else {

      statusText =
        "LIVE - data dari Wokwi diterima";
    }


    $("iotConnection").textContent =
      statusText;


    $("iotDot").className =
      "iot-dot " +
      (
        live
          ? "live"
          : connection.connected
            ? ""
            : "offline"
      );


    // =========================================
    // DATA SENSOR
    // =========================================

    const data =
      connection.data;


    // RPM
    $("iotRpm").textContent =
      numberText(
        data?.rpm,
        0
      );


    // SUHU DS18B20
    $("iotSensorTemp").textContent =
      data?.sensorTemp == null
        ? "—"
        : numberText(
            data.sensorTemp,
            1
          ) + " °C";


    // SUHU MOTOR
    $("iotMotorTemp").textContent =
      data?.motorTemp == null
        ? "—"
        : numberText(
            data.motorTemp,
            1
          ) + " °C";


    // STATUS MOTOR
    $("iotMotorStatus").textContent =
      data?.motorStatus == null
        ? "—"
        : String(data.motorStatus);


    // =========================================
    // STATUS SUHU NORMAL / WARNING
    // =========================================

    const condition =
      data?.condition == null
        ? "—"
        : String(data.condition);


    const indicator =
      $("iotCondition");


    indicator.textContent =
      "Status suhu: " + condition;


    indicator.className =
      "iot-condition" +
      (
        condition.toUpperCase() === "WARNING"
          ? " warning"
          : ""
      );


    // =========================================
    // TAMPILKAN JSON ASLI UNTUK DEBUGGING
    // =========================================

    $("iotRaw").textContent =
      connection.raw ||
      "Belum ada pesan.";
  }


  // ===========================================================
  // 10. MENGHUBUNGKAN MQTT
  // ===========================================================

  function connectMQTT() {

    // =========================================
    // PERIKSA LIBRARY MQTT.JS
    // =========================================

    if (
      !window.mqtt ||
      typeof window.mqtt.connect !== "function"
    ) {

      connection.error =
        "Library MQTT.js tidak ditemukan. " +
        "Periksa index.html.";


      console.error(
        "IMIP IoT:",
        connection.error
      );


      renderMonitor();

      return;
    }


    // =========================================
    // CLIENT ID UNIK
    // =========================================

    const clientId =
      "imip-ar-" +
      Date.now().toString(16) +
      "-" +
      Math.random()
        .toString(16)
        .slice(2, 8);


    // =========================================
    // BUAT KONEKSI MQTT
    // =========================================

    try {

      client = window.mqtt.connect(
        CONFIG.broker,

        {
          clientId,

          clean: true,

          keepalive: 30,

          connectTimeout: 15000,

          reconnectPeriod: 3000,

          protocolVersion: 4
        }
      );

    } catch (error) {

      connection.error =
        "Gagal membuat koneksi: " +
        error.message;


      console.error(
        "IMIP IoT:",
        error
      );


      renderMonitor();

      return;
    }


    // =================================================
    // MQTT BERHASIL TERHUBUNG
    // =================================================

    client.on(
      "connect",
      () => {

        connection.connected = true;

        connection.subscribed = false;

        connection.error = "";


        console.log(
          "IMIP IoT: broker terhubung"
        );


        // =========================================
        // SUBSCRIBE TOPIC CONVEYOR
        // =========================================

        client.subscribe(

          CONFIG.topic,

          {
            qos: 0
          },

          (error, granted) => {

            const refused =
              Array.isArray(granted) &&
              granted.some(
                item => item.qos === 128
              );


            connection.subscribed =
              !error && !refused;


            if (error || refused) {

              connection.error =
                error?.message ||
                "Topic ditolak broker.";


              console.error(
                "IMIP IoT: subscribe gagal",
                connection.error
              );

            } else {

              console.log(
                "IMIP IoT: subscribe berhasil",
                CONFIG.topic
              );
            }


            renderMonitor();
          }
        );


        renderMonitor();
      }
    );


    // =================================================
    // PESAN JSON DARI WOKWI
    // =================================================

    client.on(
      "message",
      (topic, bytes) => {

        if (
          topic !== CONFIG.topic
        ) {
          return;
        }


        const raw =
          bytes.toString();


        connection.raw =
          raw.slice(0, 2000);


        try {

          const result =
            parseTelemetry(
              JSON.parse(raw)
            );


          if (!result) {

            throw new Error(
              "JSON bukan object telemetry"
            );
          }


          // SIMPAN DATA TERBARU
          connection.data =
            result;


          connection.lastReceivedAt =
            Date.now();


          connection.error = "";


          console.log(
            "IMIP IoT: data diterima",
            result
          );

        } catch (error) {

          console.warn(
            "IMIP IoT: format pesan tidak sesuai",
            raw,
            error
          );


          connection.error =
            "Pesan masuk, tetapi format JSON " +
            "tidak sesuai.";
        }


        renderMonitor();
      }
    );


    // =================================================
    // MQTT MENGHUBUNGKAN ULANG
    // =================================================

    client.on(
      "reconnect",
      () => {

        connection.connected = false;

        connection.subscribed = false;

        renderMonitor();
      }
    );


    // =================================================
    // MQTT OFFLINE
    // =================================================

    client.on(
      "offline",
      () => {

        connection.connected = false;

        connection.subscribed = false;

        renderMonitor();
      }
    );


    // =================================================
    // MQTT TERPUTUS
    // =================================================

    client.on(
      "close",
      () => {

        connection.connected = false;

        connection.subscribed = false;

        renderMonitor();
      }
    );


    // =================================================
    // ERROR MQTT
    // =================================================

    client.on(
      "error",
      error => {

        connection.error =
          "MQTT error: " +
          (
            error.message ||
            String(error)
          );


        console.warn(
          "IMIP IoT:",
          error
        );


        renderMonitor();
      }
    );
  }


  // ===========================================================
  // 11. INISIALISASI SISTEM IOT
  // ===========================================================

  function setup() {

    buildPanel();


    // Hubungkan browser ke broker MQTT.
    connectMQTT();


    // Cek kondisi monitor setiap 600 ms.
    setInterval(
      renderMonitor,
      600
    );


    renderMonitor();


    console.log(
      "IMIP IoT V3 siap. Topic:",
      CONFIG.topic
    );
  }


  // ===========================================================
  // 12. AKSES DEBUGGING
  // ===========================================================

  window.IMIPIoT = {

    version: "3",

    broker:
      CONFIG.broker,

    topic:
      CONFIG.topic,

    parseTelemetry,


    get connected() {

      return connection.connected;
    },


    get subscribed() {

      return connection.subscribed;
    },


    get lastTelemetry() {

      return connection.data;
    },


    get raw() {

      return connection.raw;
    }

  };


  // ===========================================================
  // 13. JALANKAN SISTEM
  // ===========================================================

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