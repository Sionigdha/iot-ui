export default function AlertBanner({ sensors }) {
  // Check if any sensor is Critical
  const hasCritical = sensors.some(
    (sensor) => sensor.status === "Critical"
  );

  // If no critical sensor, render nothing
  if (!hasCritical) return null;

  return (
    <div
      style={{
        background: "#3B0A0A",
        border: "1px solid #FF4560",
        color: "#FFB4B4",
        padding: "12px 16px",
        borderRadius: "8px",
        marginTop: "16px",
        marginBottom: "16px",
        fontWeight: "500",
      }}
    >
      ⚠️ Critical Alert: Immediate attention required
    </div>
  );
}
