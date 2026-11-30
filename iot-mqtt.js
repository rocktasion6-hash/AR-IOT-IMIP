
"use strict";

// ==================================================
// IMIP QUIZ - INTEGRASI IOT CONVEYOR V1
// WOKWI ESP32 -> MQTT -> WEBAR
// ==================================================

(function () {

  if (window.IMIPIoT) return;

  // ==============================================
  // 1. KONFIGURASI MQTT
  // ==============================================

  const BROKER =
    "wss://broker.emqx.io:8084/mqtt";

  const TOPIC =
    "industri-ar/demo-4827/conveyor01/telemetry";

  const STALE_MS = 10000;

  const $ = id =>
    document.getElementById(id);

  const iot = {
    connected: false,
    subscribed: false,
    lastReceivedAt: 0,
    raw: "",
    data: null,
    error: ""
  };

  let client = null;
  let panel = null;
  let modelLabel = null;
  let originalLabel = null;
  let wasConveyor = false;


  // ==============================================
  // 2. FORMAT ANGKA
  // ==============================================

  function numberText(value, digits = 1) {

    if (
      value === null ||
      value === undefined ||
      value === ""
    ) {
      return "—";
    }

    const n = Number(value);

    return Number.isFinite(n)
      ? n.toFixed(digits)
      : "—";
  }


  // ==============================================
  // 3. MEMBACA FORMAT JSON WOKWI
  // ==============================================

  function parseTelemetry(payload) {

    if (
      !payload ||
      typeof payload !== "object" ||
      Array.isArray(payload)
    ) {
      return null;
    }

    // Mendukung JSON biasa dan JSON
    // yang dibungkus object "data".
    const nested = [
      payload.data,
      payload.telemetry,
      payload.sensor,
      payload.sensors
    ].find(
      value =>
        value &&
        typeof value === "object" &&
        !Array.isArray(value)
    );

    const source = nested
      ? { ...payload, ...nested }
      : payload;

    // Samakan penulisan key agar:
    // suhu_motor dan suhuMotor bisa terbaca.
    const keys = new Map(
      Object.entries(source).map(
        ([key, value]) => [
          key.toLowerCase().replace(
            /[^a-z0-9]/g,
            ""
          ),
          value
        ]
      )
    );

    function pick(...names) {

      for (const name of names) {

        const key = name
          .toLowerCase()
          .replace(/[^a-z0-9]/g, "");

        if (keys.has(key)) {
          return keys.get(key);
        }
      }

      return null;
    }

    return {
      rpm: pick(
        "rpm",
        "motor_rpm",
        "rpm_motor",
        "speed_rpm",
        "kecepatan_rpm"
      ),

      sensorTemp: pick(
        "suhu_ds18b20",
        "suhu_ds18b20_c",
        "suhu_sensor",
        "temp_ds18b20",
        "temp_ds18b20_c",
        "sensor_temp",
        "temperature",
        "temp_c",
        "suhu"
      ),

      motorTemp: pick(
        "suhu_motor",
        "suhu_motor_c",
        "motor_temp",
        "temp_motor",
        "temp_motor_c",
        "motor_temperature",
        "motor_temp_c"
      ),

      motorStatus: pick(
        "motor_status",
        "status_motor",
        "motor_state",
        "running",
        "motor_running",
        "motor_on",
        "switch"
      ),

      condition: pick(
        "status",
        "condition",
        "kondisi",
        "alarm",
        "warning",
        "level"
      )
    };
  }


  // ==============================================
  // 4. MEMBUAT TAMPILAN MONITOR IOT
  // ==============================================

  function createMonitor() {

    const style =
      document.createElement("style");

    style.textContent = `

      #imipIotMonitor {
        position: fixed;
        z-index: 10015;

        top: calc(
          75px + env(safe-area-inset-top, 0px)
        );

        right: 10px;

        width: min(
          265px,
          calc(100vw - 20px)
        );

        box-sizing: border-box;
        padding: 11px 12px;

        background: rgba(253,253,252,.96);

        border: 2px solid #3b6649;
        border-radius: 14px;

        color: #234331;

        font-family: Arial, sans-serif;
        font-size: 13px;

        box-shadow:
          0 7px 24px rgba(0,0,0,.17);
      }

      #imipIotMonitor[hidden] {
        display: none !important;
      }

      #imipIotMonitor * {
        box-sizing: border-box;
      }

      #imipIotMonitor .iot-title {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;

        color: #2c4a3e;
        font-weight: 800;
        margin-bottom: 6px;
      }

      #imipIotMonitor .iot-dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;

        background: #c4a93e;
      }

      #imipIotMonitor .iot-dot.live {
        background: #2b985c;
      }

      #imipIotMonitor .iot-dot.offline {
        background: #ca5549;
      }

      #imipIotMonitor .iot-status {
        font-size: 11px;
        color: #496453;
        margin-bottom: 8px;
      }

      #imipIotMonitor .iot-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 6px;
      }

      #imipIotMonitor .iot-card {
        background: #eaf3e8;
        border-radius: 8px;
        padding: 7px;
        min-width: 0;
      }

      #imipIotMonitor .iot-card small {
        display: block;
        font-size: 10px;
        color: #506d56;
      }

      #imipIotMonitor .iot-card strong {
        display: block;
        font-size: 15px;
        overflow-wrap: anywhere;
      }

      #imipIotMonitor details {
        margin-top: 8px;
      }

      #imipIotMonitor summary {
        cursor: pointer;
        font-weight: 600;
        color: #2c4a3e;
      }

      #imipIotMonitor pre {
        white-space: pre-wrap;
        overflow-wrap: anywhere;

        max-height: 100px;
        overflow: auto;

        padding: 6px;
        background: #f3f5f1;

        border-radius: 6px;
        font-size: 10px;
      }
    `;

    document.head.appendChild(style);

    panel =
      document.createElement("section");

    panel.id = "imipIotMonitor";

    panel.hidden = true;

    panel.innerHTML = `

      <div class="iot-title">
        <span>MONITOR IOT CONVEYOR</span>
        <span
          class="iot-dot offline"
          id="iotDot">
        </span>
      </div>

      <div
        class="iot-status"
        id="iotConnection">

        Menghubungkan MQTT...

      </div>

      <div class="iot-grid">

        <div class="iot-card">
          <small>RPM</small>
          <strong id="iotRpm">—</strong>
        </div>

        <div class="iot-card">
          <small>Suhu DS18B20</small>
          <strong id="iotSensorTemp">—</strong>
        </div>

        <div class="iot-card">
          <small>Suhu Motor</small>
          <strong id="iotMotorTemp">—</strong>
        </div>

        <div class="iot-card">
          <small>Status Motor</small>
          <strong id="iotMotorStatus">—</strong>
        </div>

      </div>

      <p
        class="iot-status"
        id="iotCondition"
        style="margin-top:8px">

        Kondisi: —

      </p>

      <details>
        <summary>Lihat data MQTT</summary>

        <pre id="iotRaw">
Belum ada pesan.
        </pre>
      </details>
    `;

    document.body.appendChild(panel);
  }


  // ==============================================
  // 5. CEK HALAMAN CONVEYOR
  // ==============================================

  function isConveyorActive() {

    if (
      typeof state === "undefined" ||
      state.screen !== "alat3d"
    ) {
      return false;
    }

    const title =
      $("alatTitle")?.getAttribute("value");

    return (
      String(title || "")
        .trim()
        .toUpperCase() === "CONVEYOR"
    );
  }


  // ==============================================
  // 6. TEKS IOT LANGSUNG DI PAPAN AR
  // ==============================================

  function findBoardLabel() {

    if (
      modelLabel &&
      modelLabel.isConnected
    ) {
      return;
    }

    const board =
      $("imipAlatBoard");

    if (!board) {
      return;
    }

    const labels = [
      ...board.querySelectorAll("a-text")
    ];

    modelLabel =
      labels.find(
        el =>
          el.getAttribute("value") ===
          "OBJEK BERPUTAR OTOMATIS"
      ) || null;

    if (
      modelLabel &&
      originalLabel === null
    ) {
      originalLabel =
        modelLabel.getAttribute("value");
    }
  }


  // ==============================================
  // 7. MEMPERBARUI TAMPILAN REALTIME
  // ==============================================

  function updateMonitor() {

    if (!panel) {
      return;
    }

    const visible =
      isConveyorActive();

    panel.hidden = !visible;

    findBoardLabel();


    // Sembunyikan monitor di alat lainnya.
    if (!visible) {

      if (
        wasConveyor &&
        modelLabel?.isConnected
      ) {
        modelLabel.setAttribute(
          "value",
          originalLabel ||
          "OBJEK BERPUTAR OTOMATIS"
        );

        modelLabel.setAttribute(
          "color",
          "#43774B"
        );
      }

      wasConveyor = false;
      return;
    }

    wasConveyor = true;


    // ========================================
    // PERIKSA APAKAH DATA MASIH BARU
    // ========================================

    const recent =
      iot.lastReceivedAt > 0 &&
      Date.now() - iot.lastReceivedAt
        < STALE_MS;

    const live =
      iot.connected &&
      iot.subscribed &&
      recent;


    let connectionText =
      "Menghubungkan ke MQTT...";

    if (!iot.connected) {

      connectionText =
        iot.error ||
        "Broker MQTT terputus.";

    } else if (!iot.subscribed) {

      connectionText =
        "Menunggu subscribe topic...";

    } else if (!iot.lastReceivedAt) {

      connectionText =
        "Terhubung; menunggu data Wokwi...";

    } else if (!recent) {

      connectionText =
        "Data tidak baru. Periksa Wokwi.";

    } else {

      connectionText =
        "LIVE — telemetry MQTT diterima";
    }


    // ========================================
    // STATUS KONEKSI
    // ========================================

    $("iotConnection").textContent =
      connectionText;

    $("iotDot").className =
      "iot-dot " +
      (
        live
          ? "live"
          : iot.connected
            ? ""
            : "offline"
      );


    // ========================================
    // DATA SENSOR
    // ========================================

    const data = iot.data;

    $("iotRpm").textContent =
      data
        ? numberText(data.rpm, 0)
        : "—";

    $("iotSensorTemp").textContent =
      data && data.sensorTemp != null
        ? numberText(data.sensorTemp) + " °C"
        : "—";

    $("iotMotorTemp").textContent =
      data && data.motorTemp != null
        ? numberText(data.motorTemp) + " °C"
        : "—";

    $("iotMotorStatus").textContent =
      data?.motorStatus != null
        ? String(data.motorStatus)
        : "—";

    $("iotCondition").textContent =
      "Kondisi: " +
      (
        data?.condition != null
          ? String(data.condition)
          : "—"
      );


    // Tampilkan pesan asli untuk debugging.
    $("iotRaw").textContent =
      iot.raw || "Belum ada pesan.";


    // ========================================
    // UPDATE TEKS PADA PAPAN AR
    // ========================================

    if (modelLabel?.isConnected) {

      const rpm =
        data?.rpm != null
          ? numberText(data.rpm, 0)
          : "—";

      const suhu =
        data?.motorTemp != null
          ? numberText(data.motorTemp)
          : "—";

      modelLabel.setAttribute(
        "value",
        live
          ? `IOT LIVE: ${rpm} RPM / ${suhu} C`
          : "IOT: MENUNGGU DATA"
      );

      modelLabel.setAttribute(
        "color",
        live ? "#058901" : "#A85C00"
      );
    }
  }


  // ==============================================
  // 8. MENGHUBUNGKAN DENGAN BROKER MQTT
  // ==============================================

  function connectMQTT() {

    if (!window.mqtt?.connect) {

      iot.error =
        "Library MQTT.js belum dimuat.";

      console.error(
        "IMIP IoT:",
        iot.error
      );

      updateMonitor();
      return;
    }


    // ID unik untuk setiap browser HP.
    const clientId =
      "imip-ar-" +
      Math.random()
        .toString(16)
        .slice(2, 11);


    client = mqtt.connect(
      BROKER,
      {
        clientId,
        clean: true,
        reconnectPeriod: 3000,
        connectTimeout: 15000,
        keepalive: 30
      }
    );


    // ========================================
    // BERHASIL TERHUBUNG
    // ========================================

    client.on("connect", () => {

      iot.connected = true;
      iot.subscribed = false;
      iot.error = "";


      // Subscribe topic conveyor.
      client.subscribe(
        TOPIC,
        { qos: 0 },
        error => {

          iot.subscribed = !error;

          if (error) {
            iot.error = error.message;
          }

          updateMonitor();

          console.log(
            "IMIP IoT: subscribe",
            TOPIC,
            error ? "GAGAL" : "BERHASIL"
          );
        }
      );

      updateMonitor();
    });


    // ========================================
    // DATA DARI WOKWI / MQTTX
    // ========================================

    client.on(
      "message",
      (topic, message) => {

        if (topic !== TOPIC) {
          return;
        }

        const raw =
          message.toString();

        iot.raw =
          raw.slice(0, 1500);

        iot.lastReceivedAt =
          Date.now();


        try {

          iot.data =
            parseTelemetry(
              JSON.parse(raw)
            );

        } catch (error) {

          iot.data = null;

          console.warn(
            "IMIP IoT: pesan belum berupa JSON.",
            raw
          );
        }


        updateMonitor();

        console.log(
          "IMIP IoT: telemetry diterima:",
          raw
        );
      }
    );


    // ========================================
    // MENGHUBUNGKAN ULANG
    // ========================================

    client.on("reconnect", () => {

      iot.connected = false;
      iot.subscribed = false;

      updateMonitor();
    });


    // ========================================
    // KONEKSI TERPUTUS
    // ========================================

    client.on("close", () => {

      iot.connected = false;
      iot.subscribed = false;

      updateMonitor();
    });


    // ========================================
    // ERROR MQTT
    // ========================================

    client.on("error", error => {

      iot.error =
        error.message || String(error);

      console.warn(
        "IMIP IoT:",
        iot.error
      );

      updateMonitor();
    });
  }


  // ==============================================
  // 9. INISIALISASI
  // ==============================================

  function setup() {

    createMonitor();

    connectMQTT();

    // Ikuti perpindahan objek
    // Excavator -> Conveyor -> Loader.
    setInterval(
      updateMonitor,
      600
    );

    console.log(
      "IMIP IoT: monitor conveyor siap."
    );
  }


  // ==============================================
  // 10. AKSES DEBUGGING
  // ==============================================

  window.IMIPIoT = {
    topic: TOPIC,
    broker: BROKER,

    get connected() {
      return iot.connected;
    },

    get lastTelemetry() {
      return iot.data;
    },

    get raw() {
      return iot.raw;
    }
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
