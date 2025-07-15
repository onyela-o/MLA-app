import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useMediaQuery, useTheme } from "@mui/material";
import { Outlet } from "react-router-dom";

const MainLayout = ({ onLogout }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const navHeight = isMobile ? 56 : 64;

  return (
    <>
      <Navbar onLogout={onLogout} isMobile={isMobile} />
      <main
        style={{
          paddingTop: isMobile ? 20 : navHeight + 20,
          paddingBottom: isMobile ? navHeight + 20 : 80,
          paddingLeft: 20,
          paddingRight: 20,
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
