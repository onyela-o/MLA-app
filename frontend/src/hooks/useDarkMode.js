import { useState } from "react";

const useDarkMode = (defaultOn = false) => {
  const [isDarkMode, setDarkMode] = useState(defaultOn);
  return {
    isDarkMode,
    setDarkMode,
    toggleDarkMode: () => setDarkMode((prev) => !prev),
  };
};

export default useDarkMode;
