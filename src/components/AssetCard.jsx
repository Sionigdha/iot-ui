function AssetCard({ name, type, status }) {
  const statusColor =
    status === "OK"
      ? "#2ECC71"
      : status === "Warning"
      ? "#F1C40F"
      : "#E74C3C";

  return (
    <div
      style={{
        background: "#12182B",
        padding: "16px",
        borderRadius: "12px",
        width: "260px",
        borderLeft: `6px solid ${statusColor}`,
      }}
    >
      <h3 style={{ margin: 0 }}>{name}</h3>
      <p style={{ color: "#9AA4BF", margin: "4px 0" }}>{type}</p>

      <p style={{ color: statusColor, fontWeight: "bold" }}>
        Status: {status}
      </p>
    </div>
  );
}

export default AssetCard;
