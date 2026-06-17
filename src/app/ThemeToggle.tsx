import { Moon, Sun } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Theme } from '@/shared/theme/Theme';
import { useTheme } from '@/shared/theme/ThemeContext';
import { IconButton } from '@/shared/ui/IconButton/IconButton';
import { Tooltip } from '@/shared/ui/Tooltip/Tooltip';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useTranslation('common');
  const isDark = theme === Theme.Dark;
  const label = isDark ? t('theme.toLight') : t('theme.toDark');

  return (
    <Tooltip label={label}>
      <IconButton label={label} onClick={toggleTheme}>
        {isDark ? <Sun /> : <Moon />}
      </IconButton>
    </Tooltip>
  );
}
