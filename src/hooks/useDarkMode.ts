import { useDarkMode } from '../contexts/DarkModeContext';

export const useDarkModeToggle = () => {
  const { isDarkMode, toggleDarkMode } = useDarkMode();

  return {
    isDark: isDarkMode,
    toggleDarkMode,
  };
};
