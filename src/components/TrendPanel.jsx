import { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { sensorTrends } from "../data/sensorTrends";

export default function TrendPanel({ sensor }) {
  const [range, setRange] = useState("15m");
  const [data, setData] = useState([]);

  useEffect(() => {
    if (!sensor) return;
    setData(sensorTrends[sensor.name][range]);
  }, [sensor, range]);

  if (!sensor) {
    return (
      <div
        style={{
          background: "#0F1528",
          height: "300px",
          borderRadius: "10px",
          border: "1px solid #1E2545",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#9AA4BF",
        }}
      >
        Click a sensor to see trends
      </div>
    );
  }

  return (
    <div
      style={{
        background: "#0F1528",
        padding: "16px",
        borderRadius: "10px",
        border: "1px solid #1E2545",
      }}
    >
      {/* HEADER */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "8px",
        }}
      >
        <h3>{sensor.name} Trend</h3>

        <select
          value={range}
          onChange={(e) => setRange(e.target.value)}
          style={{
            background: "#070B1A",
            color: "#fff",
            border: "1px solid #1E2545",
            padding: "4px 8px",
            borderRadius: "4px",
          }}
        >
          <option value="15m">15 min</option>
          <option value="1h">1 hour</option>
          <option value="24h">24 hours</option>
        </select>
      </div>

      {/* CHART */}
      <ResponsiveContainer width="100%" height={240}>
        <LineChart data={data}>
          <XAxis dataKey="time" stroke="#9AA4BF" />
          <YAxis stroke="#9AA4BF" />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="value"
            stroke={sensor.color}
            strokeWidth={3}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
