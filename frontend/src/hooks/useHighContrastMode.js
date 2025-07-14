import { useState } from "react";

export function useHighContrastMode(defaultOn = false) {
  const [isHighContrast, setHighContrast] = useState(defaultOn);
  return {
    isHighContrast,
    toggleHighContrast: () => setHighContrast((v) => !v),
  };
}
