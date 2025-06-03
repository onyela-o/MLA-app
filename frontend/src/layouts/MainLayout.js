import NavbarComponent from "../components/Navbar";
import Footer from "../components/Footer";
import { useMediaQuery, useTheme } from "@mui/material";
import { Outlet } from "react-router-dom";

const MainLayout = ({ onLogout }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <>
      <NavbarComponent onLogout={onLogout} isMobile={isMobile} />
      <main
        style={{
          padding: isMobile ? "20px 20px 80px" : "40px",
          maxWidth: "900px",
          margin: "0 auto",
        }}
      >
        <Outlet />
      </main>
      {!isMobile && <Footer />}
    </>
  );
};

export default MainLayout;
