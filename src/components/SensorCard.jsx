export default function SensorCard({
  name,
  value,
  unit,
  status,
  color,
  onClick,
}) {
  const statusClass =
    status === "Normal"
      ? "sensor-normal"
      : status === "Warning"
      ? "sensor-warning"
      : "sensor-critical";

  return (
    <div
      onClick={onClick}
      className={statusClass}
      style={{
        cursor: "pointer",
        background: "#0F1528",
        padding: "16px",
        width: "180px",
        borderRadius: "10px",
        border: `1px solid ${color}`,
        transition: "transform 0.3s ease",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      <h4>{name}</h4>
      <p style={{ fontSize: "22px", color }}>
        {value} {unit}
      </p>
      <small>{status}</small>
    </div>
  );
}
