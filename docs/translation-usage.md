# Translation System Usage Guide

## Using the `t()` Function

The application now supports a simple `t()` function for translations, similar to popular i18n libraries.

### Basic Usage

```jsx
import { t } from '@/lib/translations';

function MyComponent() {
  return (
    <div>
      <h1>{t('common.title')}</h1>
      <p>{t('common.description')}</p>
      <button>{t('common.submit')}</button>
    </div>
  );
}
```

### Important Notes

1. The `t()` function must be used within client components wrapped by the `LanguageProvider`.
2. Always use the `'use client'` directive at the top of your component file when using the `t()` function.
3. The function automatically uses the current language from the `LanguageContext`.

### Translation Keys

Translation keys are organized in a hierarchical structure:

```javascript
// Example structure in translation files
export default {
  common: {
    title: 'Welcome',
    description: 'This is a description',
    submit: 'Submit',
    logout: 'Logout'
  },
  profile: {
    title: 'Profile',
    // ...
  }
};
```

### Adding New Translations

To add new translations:

1. Add the new key to `/lib/translations/en.js` (English - default language)
2. Add the same key with translated content to other language files:
   - `/lib/translations/fil.js` (Filipino)
   - `/lib/translations/ceb.js` (Cebuano)
   - `/lib/translations/mny.js` (Manobo)

### Fallback Behavior

If a translation key is not found in the current language, the system will:

1. Try to find it in the English translations
2. If still not found, return the key itself as a fallback

### Example Usage

You can see examples of the `t()` function in use throughout the application, such as in the `LanguageSelectorDropdown.js` and `UserProfileDropdown.js` components.