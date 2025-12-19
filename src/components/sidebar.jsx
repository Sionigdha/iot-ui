function Sidebar() {
  return (
    <div
      style={{
        width: "240px",
        background: "#12182B",
        color: "#EAEAF0",
        padding: "20px",
      }}
    >
      <h2>IoT Platform</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <li>Dashboard</li>
        <li>Assets</li>
        <li>Sensors</li>
        <li>Reports</li>
      </ul>
    </div>
  );
}

export default Sidebar;
