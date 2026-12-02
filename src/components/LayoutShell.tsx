import React, { useState } from 'react';
import {
  Award,
  Bell,
  Camera,
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  House,
  LogOut,
  Menu,
  Moon,
  Sun,
  SunMoon,
  Plus,
  PlusCircle,
  Sparkles,
  Swords,
  Trophy,
  User,
  Users,
  Vote,
  X,
} from 'lucide-react';
import { useBaba } from '../context/BabaContext';
import { BrandLogo, BrandWordmark } from './ui';
import { HELP_SEEN_KEY, HelpModal } from './HelpModal';
import { babaService } from '../services/babaService';
import type { AppSection } from '../types/domain';
import { THEME_LABEL, useThemePref, type ThemePref } from '../utils/theme';

const THEME_ICON = { auto: SunMoon, light: Sun, dark: Moon } as const;

/** Escolha do tema: Automático (segue o celular), Claro ou Escuro. */
const ThemeSwitch: React.FC<{ value: ThemePref; onChange: (p: ThemePref) => void }> = ({ value, onChange }) => (
  <div className="grid grid-cols-3 gap-1 p-1 rounded-full bg-surface-3" role="radiogroup" aria-label="Tema do app">
    {(['light', 'dark', 'auto'] as const).map((t) => {
      const Icon = THEME_ICON[t];
      const on = value === t;
      return (
        <button
          key={t}
          type="button"
          role="radio"
          aria-checked={on}
          onClick={() => onChange(t)}
          className={`flex items-center justify-center gap-1.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
            on ? 'bg-surface text-white shadow-card' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Icon className="w-4 h-4 shrink-0" />
          {t === 'auto' ? 'Auto' : THEME_LABEL[t]}
        </button>
      );
    })}
  </div>
);

interface NavItem {
  id: AppSection;
  label: string;
  icon: React.ElementType;
  /** Explicação curta mostrada no menu "Mais". */
  desc: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Início', icon: House, desc: 'Próxima pelada e resumo' },
  { id: 'hoje', label: 'Pelada', icon: Swords, desc: 'Presença, times e jogos' },
  { id: 'jogadores', label: 'Jogadores', icon: Users, desc: 'Lista do baba e níveis' },
  { id: 'ranking', label: 'Ranking', icon: Trophy, desc: 'Artilharia e classificação' },
  { id: 'premiacoes', label: 'Premiações', icon: Award, desc: 'Craque, artilheiro, garçom…' },
  { id: 'votacoes', label: 'Votação', icon: Vote, desc: 'Vote no destaque da pelada' },
  { id: 'galeria', label: 'Fotos', icon: Camera, desc: 'Fotos das peladas' },
  { id: 'perfil', label: 'Perfil', icon: User, desc: 'Seus números e sua conta' },
];

/** Atalhos fixos na barra inferior do celular; o restante fica em "Mais". */
const MOBILE_PRIMARY: AppSection[] = ['dashboard', 'hoje', 'ranking'];

export const Logo: React.FC<{ compact?: boolean }> = ({ compact }) => (
  <div className="flex items-center gap-2">
    <BrandLogo size={compact ? 32 : 40} />
    <BrandWordmark className={compact ? 'text-[17px]' : 'text-lg'} />
  </div>
);

export const LayoutShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    user,
    isAdmin,
    snapshot,
    activeSection,
    setActiveSection,
    setOpenCreatePeladaModal,
    logout,
    toasts,
    dismissToast,
    runAction,
    activePelada,
  } = useBaba();

  const [notifOpen, setNotifOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [themePref, setThemePref] = useThemePref();
  const ThemeIcon = THEME_ICON[themePref];
  const cycleTheme = () => {
    const next: ThemePref = themePref === 'light' ? 'dark' : themePref === 'dark' ? 'auto' : 'light';
    setThemePref(next);
  };
  const [helpOpen, setHelpOpen] = useState(() => {
    try {
      return !localStorage.getItem(HELP_SEEN_KEY);
    } catch {
      return false;
    }
  });
  const closeHelp = () => {
    setHelpOpen(false);
    try {
      localStorage.setItem(HELP_SEEN_KEY, '1');
    } catch {
      /* ignore */
    }
  };

  if (!user || !snapshot) return null;

  const unreadCount = snapshot.notifications.filter((n) => !n.readByUserIds.includes(user.id)).length;
  const votingIsOpen = snapshot.peladas.some((p) => p.votingStatus === 'open' && p.status !== 'finished');
  const pendingPresence = activePelada && activePelada.status !== 'finished' &&
    !activePelada.confirmedPlayerIds.includes(user.playerId) &&
    !activePelada.declinedPlayerIds.includes(user.playerId);

  const handleOpenNotifs = () => {
    const opening = !notifOpen;
    setNotifOpen(opening);
    if (opening && unreadCount > 0) {
      babaService.markNotificationsRead().catch(() => undefined);
    }
  };

  const go = (id: AppSection) => {
    setActiveSection(id);
    setMoreOpen(false);
  };

  const badgeFor = (id: AppSection) =>
    (id === 'votacoes' && votingIsOpen) || (id === 'hoje' && isAdmin && pendingPresence);

  const moreItems = NAV_ITEMS.filter((i) => !MOBILE_PRIMARY.includes(i.id));
  const moreActive = moreItems.some((i) => i.id === activeSection);

  return (
    <div className="min-h-screen bg-app text-slate-100 flex flex-col lg:flex-row">
      {/* MENU LATERAL (DESKTOP) */}
      <aside className="hidden lg:flex lg:flex-col lg:w-60 lg:fixed lg:inset-y-0 bg-surface border-r border-line z-30">
        <div className="on-forest px-5 h-16 flex items-center bg-forest">
          <button onClick={() => go('dashboard')} className="text-left cursor-pointer">
            <Logo />
          </button>
        </div>

        {isAdmin && (
          <div className="px-4 pt-4">
            <button
              onClick={() => setOpenCreatePeladaModal(true)}
              className="w-full py-2.5 px-3 rounded-lg bg-lime-400 hover:bg-lime-500 text-slate-950 font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" /> Nova pelada
            </button>
          </div>
        )}

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto" aria-label="Navegação principal">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  active ? 'bg-lime-400/10 text-lime-400 font-semibold' : 'text-slate-300 hover:text-white hover:bg-surface-2'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="w-[18px] h-[18px]" />
                  {item.label}
                </span>
                {badgeFor(item.id) && <span className="w-2 h-2 rounded-full bg-lime-400" />}
              </button>
            );
          })}
        </nav>

        <div className="px-4 pb-3">
          <ThemeSwitch value={themePref} onChange={setThemePref} />
        </div>

        <div className="p-4 border-t border-line flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="text-[13px] font-semibold text-white truncate">{user.name}</div>
            <div className="text-[11px] text-slate-400">{isAdmin ? 'Administrador' : 'Jogador'}</div>
          </div>
          <button onClick={logout} title="Sair" aria-label="Sair" className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-surface-2 transition-colors cursor-pointer">
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </aside>

      {/* CONTEÚDO */}
      <div className="flex-1 lg:pl-60 flex flex-col min-h-screen pb-[calc(4.5rem+env(safe-area-inset-bottom,0px))] lg:pb-8">
        <header className="on-forest sticky top-0 z-20 bg-forest text-snow shadow-[0_2px_0_var(--c-forest)] transform-gpu [backface-visibility:hidden] px-4 sm:px-6 pt-[env(safe-area-inset-top,0px)]">
          <div className="max-w-5xl mx-auto h-14 lg:h-16 flex items-center justify-between">
            <button onClick={() => go('dashboard')} className="lg:hidden cursor-pointer">
              <Logo compact />
            </button>
            <div className="hidden lg:block text-[15px] font-semibold text-snow">
              {NAV_ITEMS.find((i) => i.id === activeSection)?.label}
            </div>

            <div className="relative flex items-center gap-0.5">
              <button
                onClick={cycleTheme}
                aria-label={`Tema: ${THEME_LABEL[themePref]}. Tocar para trocar`}
                title={`Tema: ${THEME_LABEL[themePref]}`}
                className="w-10 h-10 inline-flex items-center justify-center rounded-full text-snow/75 hover:text-snow hover:bg-snow/10 transition-colors cursor-pointer"
              >
                <ThemeIcon className="w-[20px] h-[20px]" strokeWidth={1.8} />
              </button>
              <button
                onClick={() => setHelpOpen(true)}
                aria-label="Como funciona"
                title="Como funciona"
                className="w-10 h-10 inline-flex items-center justify-center rounded-full text-snow/75 hover:text-snow hover:bg-snow/10 transition-colors cursor-pointer"
              >
                <HelpCircle className="w-[20px] h-[20px]" strokeWidth={1.8} />
              </button>
              <button
                onClick={handleOpenNotifs}
                aria-label={`Avisos${unreadCount ? ` (${unreadCount} novos)` : ''}`}
                className="relative w-10 h-10 inline-flex items-center justify-center rounded-full text-snow/75 hover:text-snow hover:bg-snow/10 transition-colors cursor-pointer"
              >
                <Bell className="w-[20px] h-[20px]" strokeWidth={1.8} />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-rose-500 text-snow text-[10px] font-bold flex items-center justify-center ring-2 ring-forest">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 top-full mt-2 w-72 sm:w-80 rounded-xl bg-surface border border-line shadow-pop overflow-hidden z-50 animate-fade-in text-white">
                  <div className="px-4 py-3 border-b border-line flex items-center justify-between">
                    <span className="text-sm font-semibold text-white">Avisos</span>
                    <div className="flex items-center gap-2">
                      {isAdmin && snapshot.notifications.length > 0 && (
                        <button
                          onClick={() => runAction(() => babaService.clearNotifications(), 'Avisos limpos!')}
                          className="text-[11px] font-bold text-rose-400 cursor-pointer"
                        >
                          Limpar
                        </button>
                      )}
                      <button onClick={() => setNotifOpen(false)} className="text-slate-400 hover:text-white cursor-pointer" aria-label="Fechar avisos">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div className="max-h-72 overflow-y-auto divide-y divide-line">
                    {snapshot.notifications.length === 0 ? (
                      <div className="p-5 text-center text-xs text-slate-500">Nenhum aviso no momento.</div>
                    ) : (
                      snapshot.notifications.map((n) => (
                        <div key={n.id} className={`px-4 py-3 ${n.readByUserIds.includes(user.id) ? '' : 'bg-lime-400/[0.05]'}`}>
                          <div className="text-[13px] font-semibold text-white">{n.title}</div>
                          <div className="text-xs text-slate-400 mt-0.5 leading-relaxed">{n.message}</div>
                          <div className="text-[11px] text-slate-500 mt-1 tabular-nums">
                            {new Date(n.createdAt).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 pt-4 pb-6 sm:py-6">{children}</main>
      </div>

      {/* BARRA INFERIOR (CELULAR) */}
      <nav
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-surface border-t border-line px-2 pb-[env(safe-area-inset-bottom,0px)] transform-gpu [backface-visibility:hidden] [contain:layout_paint]"
        aria-label="Navegação"
      >
        <div className="grid grid-cols-5 items-stretch max-w-md mx-auto h-16">
          {(['dashboard', 'hoje', 'CENTER', 'ranking', 'MORE'] as const).map((slot) => {
            if (slot === 'CENTER') {
              const CenterIcon = isAdmin ? Plus : Swords;
              return (
                <div key={slot} className="flex flex-col items-center justify-center gap-0.5">
                  <button
                    onClick={() => {
                      setMoreOpen(false);
                      if (isAdmin) setOpenCreatePeladaModal(true);
                      else go('hoje');
                    }}
                    aria-label={isAdmin ? 'Nova pelada' : 'Pelada atual'}
                    className="w-11 h-11 rounded-xl bg-lime-400 hover:bg-lime-500 text-slate-950 flex items-center justify-center active:scale-95 transition cursor-pointer"
                  >
                    <CenterIcon className="w-[22px] h-[22px]" strokeWidth={2.2} />
                  </button>
                  <span className="sr-only">{isAdmin ? 'Nova pelada' : 'Jogar'}</span>
                  {/* espaço do tamanho de um nome de aba: deixa o + na mesma altura dos outros ícones */}
                  <span className="text-[11px] invisible" aria-hidden>.</span>
                </div>
              );
            }
            if (slot === 'MORE') {
              return (
                <button
                  key={slot}
                  onClick={() => setMoreOpen((v) => !v)}
                  className={`relative flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer select-none ${
                    moreActive || moreOpen ? 'text-lime-400' : 'text-slate-400'
                  }`}
                  aria-expanded={moreOpen}
                >
                  <span className={`flex items-center justify-center w-11 h-11 rounded-xl transition-colors ${moreActive || moreOpen ? 'bg-lime-400 text-snow' : ''}`}>
                    <Menu className="w-[22px] h-[22px]" strokeWidth={moreActive || moreOpen ? 2.2 : 1.8} />
                  </span>
                  <span className={`text-[11px] ${moreActive || moreOpen ? 'font-semibold' : 'font-medium'}`}>Mais</span>
                  {votingIsOpen && <span className="absolute top-3 right-[calc(50%-17px)] w-2 h-2 rounded-full bg-rose-500 ring-2 ring-surface" />}
                </button>
              );
            }
            const item = NAV_ITEMS.find((i) => i.id === slot)!;
            const Icon = item.icon;
            const active = activeSection === slot;
            return (
              <button
                key={slot}
                onClick={() => go(slot)}
                aria-current={active ? 'page' : undefined}
                className={`relative flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer select-none ${
                  active ? 'text-lime-400' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <span className={`flex items-center justify-center w-11 h-11 rounded-xl transition-colors ${active ? 'bg-lime-400 text-snow' : ''}`}>
                  <Icon className="w-[22px] h-[22px] shrink-0" strokeWidth={active ? 2.2 : 1.8} />
                </span>
                <span className={`text-[11px] ${active ? 'font-semibold' : 'font-medium'}`}>{item.label}</span>
                {badgeFor(slot) && <span className="absolute top-3 right-[calc(50%-17px)] w-2 h-2 rounded-full bg-rose-500 ring-2 ring-surface" />}
              </button>
            );
          })}
        </div>
      </nav>

      {moreOpen && (
        <div className="lg:hidden fixed inset-0 z-[25] bg-[#0d1511]/40" onClick={() => setMoreOpen(false)}>
          <div
            className="absolute bottom-[calc(4.5rem+env(safe-area-inset-bottom,0px))] inset-x-3 rounded-2xl bg-surface shadow-pop border border-line overflow-hidden animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="divide-y divide-line">
              {moreItems.map((item) => {
                const Icon = item.icon;
                const on = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => go(item.id)}
                    aria-current={on ? 'page' : undefined}
                    className="w-full flex items-center gap-3 px-4 py-3 text-left cursor-pointer hover:bg-surface-2 transition-colors"
                  >
                    <span
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                        on ? 'bg-lime-400 text-slate-950' : 'bg-surface-2 text-slate-300'
                      }`}
                    >
                      <Icon className="w-[18px] h-[18px]" strokeWidth={1.9} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={`block text-[15px] leading-tight ${on ? 'font-semibold text-lime-400' : 'font-medium text-white'}`}>
                        {item.label}
                      </span>
                      <span className="block text-xs text-slate-400 leading-tight mt-0.5">{item.desc}</span>
                    </span>
                    {item.id === 'votacoes' && votingIsOpen && <span className="w-2 h-2 rounded-full bg-rose-500" aria-label="Votação aberta" />}
                    <ChevronRight className="w-4 h-4 text-slate-600 shrink-0" />
                  </button>
                );
              })}
            </div>
            <div className="px-4 pt-2.5 pb-3 border-t border-line bg-surface-2/60 space-y-2">
              <span className="block text-xs font-medium text-slate-400">Tema do app</span>
              <ThemeSwitch value={themePref} onChange={setThemePref} />
            </div>
          </div>
        </div>
      )}

      {helpOpen && <HelpModal isAdmin={isAdmin} onClose={closeHelp} />}

      {/* TOASTS */}
      <div className="fixed top-14 right-4 z-[60] flex flex-col gap-2 max-w-xs w-[calc(100%-2rem)] pointer-events-none" aria-live="polite">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`pointer-events-auto px-3.5 py-3 rounded-xl border shadow-pop flex items-start gap-2.5 animate-fade-in ${
              t.variant === 'error' ? 'bg-rose-950 border-rose-400/30 text-rose-100' : 'bg-surface border-line text-slate-100'
            }`}
          >
            {t.variant === 'info' ? (
              <Sparkles className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
            ) : (
              <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${t.variant === 'error' ? 'text-rose-400' : 'text-lime-400'}`} />
            )}
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold">{t.title}</div>
              {t.message && <div className="text-xs opacity-80 mt-0.5">{t.message}</div>}
            </div>
            <button onClick={() => dismissToast(t.id)} className="text-slate-400 cursor-pointer" aria-label="Fechar">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
