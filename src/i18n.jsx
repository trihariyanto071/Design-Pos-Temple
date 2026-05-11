import { createContext, useContext, useState, useCallback } from 'react';

const LangContext = createContext(null);

export function LangProvider({ children, initial = 'zh' }) {
  const [lang, setLang] = useState(initial);
  const bi = useCallback((en, cn) => (lang === 'en' ? en : cn), [lang]);
  // pair returns [primary, secondary] given (en, cn)
  const pair = useCallback((en, cn) => (lang === 'en' ? [en, cn] : [cn, en]), [lang]);
  return (
    <LangContext.Provider value={{ lang, setLang, bi, pair }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside <LangProvider>');
  return ctx;
}
