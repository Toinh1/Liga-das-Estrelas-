/**
 * Tema do app escolhido pela pessoa: claro (padrão), escuro ou automático (segue o celular).
 * Fica salvo neste aparelho. O index.html aplica a escolha antes de desenhar a
 * página, para não piscar a cor errada ao abrir.
 */
import { useEffect, useState } from 'react';

export type ThemePref = 'auto' | 'light' | 'dark';

// v2: escolhas de antes do redesign foram descartadas, todo mundo volta ao Claro
const KEY = 'fb3_theme_v2';

export const THEME_LABEL: Record<ThemePref, string> = {
  auto: 'Automático',
  light: 'Claro',
  dark: 'Escuro',
};

export function loadThemePref(): ThemePref {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'auto' || v === 'dark' ? v : 'light';
  } catch {
    return 'light';
  }
}

const systemDark = () => window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;

/** Aplica o tema na página (atributo no <html> e cor da barra do celular). */
export function applyThemePref(pref: ThemePref) {
  const root = document.documentElement;
  if (pref === 'auto') root.removeAttribute('data-theme');
  // Claro é o padrão: só "auto" deixa o celular decidir
  else root.setAttribute('data-theme', pref);
  const dark = pref === 'dark' || (pref === 'auto' && systemDark());
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => {
    m.setAttribute('content', dark ? '#10251a' : '#193b2a');
    m.removeAttribute('media');
  });
}

export function useThemePref(): [ThemePref, (p: ThemePref) => void] {
  const [pref, setPref] = useState<ThemePref>(loadThemePref);

  useEffect(() => {
    applyThemePref(pref);
    try {
      if (pref === 'light') localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, pref);
    } catch {
      /* armazenamento indisponível: vale só nesta sessão */
    }
    if (pref !== 'auto') return;
    // Automático: acompanha a troca do celular com o app aberto
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
    const onChange = () => applyThemePref('auto');
    mq?.addEventListener?.('change', onChange);
    return () => mq?.removeEventListener?.('change', onChange);
  }, [pref]);

  return [pref, setPref];
}
