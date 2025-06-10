import { Outlet } from "react-router-dom";

const PublicLayout = () => (
  <div
    style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
    }}
  >
    <main
      style={{
        flex: 1,
        maxWidth: "600px",
        margin: "0 auto",
        width: "100%",
      }}
    >
      <Outlet />
    </main>
  </div>
);

export default PublicLayout;
