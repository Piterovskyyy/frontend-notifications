import { ChevronDown, Languages } from 'lucide-react';
import { type ChangeEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { LANGUAGE_STORAGE_KEY, supportedLanguages } from '@/i18n';
import styles from './LanguageSwitcher.module.css';

const LANGUAGE_NAMES: Record<string, string> = {
  en: 'English',
  de: 'Deutsch',
  pl: 'Polski',
};

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation('common');
  const current = i18n.resolvedLanguage ?? i18n.language;

  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const language = event.target.value;
    void i18n.changeLanguage(language);
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  };

  return (
    <div className={styles.wrapper}>
      <Languages className={styles.leadingIcon} aria-hidden="true" />
      <select
        className={styles.select}
        value={current}
        onChange={handleChange}
        aria-label={t('language.label')}
      >
        {supportedLanguages.map((language) => (
          <option key={language} value={language}>
            {LANGUAGE_NAMES[language] ?? language.toUpperCase()}
          </option>
        ))}
      </select>
      <ChevronDown className={styles.chevron} aria-hidden="true" />
    </div>
  );
}
