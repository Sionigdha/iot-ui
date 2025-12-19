import { useState } from "react";
import SensorCard from "../components/SensorCard";
import TrendPanel from "../components/TrendPanel";
import AlertBanner from "../components/AlertBanner";

export default function Dashboard() {
  const [selectedSensor, setSelectedSensor] = useState(null);

  const sensors = [
    {
      name: "Temperature",
      value: 68,
      unit: "°C",
      status: "Normal",
      color: "#00E396",
    },
    {
      name: "Vibration",
      value: 9.2,
      unit: "mm/s",
      status: "Warning",
      color: "#FEB019",
    },
    {
      name: "Current",
      value: 18,
      unit: "A",
      status: "Critical",
      color: "#FF4560",
    },
  ];

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        width: "100%",
        background: "#0B1020",
      }}
    >
      {/* SIDEBAR */}
      <div
        style={{
          width: "240px",
          background: "#070B1A",
          padding: "20px",
          color: "#fff",
        }}
      >
        <h3>IoT Platform</h3>
        <p>Dashboard</p>
        <p>Assets</p>
        <p>Sensors</p>
        <p>Reports</p>
      </div>

      {/* MAIN CONTENT */}
      <div
        style={{
          flex: 1,
          padding: "32px",
          background: "linear-gradient(180deg, #0B1020, #060A18)",
        }}
      >
        <h1>Enterprise Dashboard</h1>

        {/* 🔴 ALERT BANNER (IMPORTANT) */}
        <AlertBanner sensors={sensors} />

        {/* GRID LAYOUT */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gap: "40px",
            marginTop: "24px",
            alignItems: "start",
          }}
        >
          {/* LEFT SIDE */}
          <div>
            <h3>Live Sensors</h3>

            <div
              style={{
                display: "flex",
                gap: "16px",
                marginTop: "16px",
              }}
            >
              {sensors.map((sensor) => (
                <SensorCard
                  key={sensor.name}
                  {...sensor}
                  onClick={() => setSelectedSensor(sensor)}
                />
              ))}
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div>
            <TrendPanel sensor={selectedSensor} />
          </div>
        </div>
      </div>
    </div>
  );
}
