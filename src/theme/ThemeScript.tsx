import React from 'react';

interface ThemeScriptProps {
  storageKey?: string;
  defaultTheme?: 'light' | 'dark';
}

export function ThemeScript({
  storageKey = 'ui-kit-theme',
  defaultTheme = 'light',
}: ThemeScriptProps) {
  const script = `
(function(){
  try {
    var key = ${JSON.stringify(storageKey)};
    var def = ${JSON.stringify(defaultTheme)};
    var p = localStorage.getItem(key) || 'system';
    var t = p === 'system'
      ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
      : (p === 'light' || p === 'dark' ? p : def);
    document.documentElement.setAttribute('data-theme', t);
  } catch (e) {}
})();
  `.trim();

  return (
    <script
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: script }}
    />
  );
}