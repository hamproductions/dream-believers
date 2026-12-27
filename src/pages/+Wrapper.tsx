import React, { useEffect } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import i18n from '../i18n';
import ErrorBoundary from '~/components/utils/ErrorBoundary';
import { ColorModeProvider } from '~/context/ColorModeContext';
import { ToasterProvider } from '~/context/ToasterContext';

import '../index.css';
import { SentryProvider } from '~/components/utils/SentryContext';

export function Wrapper({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const saved = localStorage.getItem('i18nextLng');
    if (saved) {
      if (saved !== i18n.language) void i18n.changeLanguage(saved);
      return;
    }
    const lang = (navigator.language || '').toLowerCase().startsWith('ja') ? 'ja' : 'en';
    if (lang !== i18n.language) void i18n.changeLanguage(lang);
  }, []);

  return (
    <HelmetProvider>
      <SentryProvider>
        <ErrorBoundary>
          <ColorModeProvider>
            <ToasterProvider>{children}</ToasterProvider>
          </ColorModeProvider>
        </ErrorBoundary>
      </SentryProvider>
    </HelmetProvider>
  );
}
