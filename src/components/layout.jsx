import Sidebar from "./sidebar";
import Topbar from "./topbar";

function Layout({ children }) {
  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <Sidebar />
      <div style={{ flex: 1, background: "#0B0F1A", color: "#EAEAF0" }}>
        <Topbar />
        <div style={{ padding: "24px" }}>{children}</div>
      </div>
    </div>
  );
}

export default Layout;
