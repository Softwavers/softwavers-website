import { IconButton } from "@chakra-ui/react";
import { LuMoon, LuSun } from "react-icons/lu";
import { useColorMode } from "../../hooks/useColorMode";

type ThemeToggleProps = { label: string };

export function ThemeToggle({ label }: ThemeToggleProps) {
  const { colorMode, toggleColorMode } = useColorMode();
  const isDark = colorMode === "dark";

  return (
    <IconButton
      type="button"
      aria-label={label}
      title={label}
      variant="ghost"
      colorPalette="brand"
      size="lg"
      onClick={toggleColorMode}
    >
      {isDark ? <LuSun aria-hidden="true" /> : <LuMoon aria-hidden="true" />}
    </IconButton>
  );
}
