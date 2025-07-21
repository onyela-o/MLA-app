import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return <div className="footer">© Copyright by Code First Girls {currentYear}</div>;
};

export default Footer;
