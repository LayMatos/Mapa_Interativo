import { useDarkModeToggle } from './useDarkMode';

export function useIsDark(): boolean {
  const { isDark } = useDarkModeToggle();
  return isDark;
}
