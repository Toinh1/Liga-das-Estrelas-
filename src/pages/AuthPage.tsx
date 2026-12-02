import React, { useState } from 'react';
import { useBaba } from '../context/BabaContext';
import { babaService } from '../services/babaService';
import { BrandLogo, BrandWordmark, inputClass, primaryBtn } from '../components/ui';
import { BRAND } from '../brand';
import type { PlayerPosition } from '../types/domain';

export const AuthPage: React.FC = () => {
  const { login, register, busyAction } = useBaba();

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [nickname, setNickname] = useState('');
  const [position, setPosition] = useState<PlayerPosition>('Meia');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);
  const [sendingReset, setSendingReset] = useState(false);

  const handleForgotPassword = async () => {
    setErrorMsg(null);
    setInfoMsg(null);
    setSendingReset(true);
    try {
      await babaService.sendPasswordReset(email);
      setInfoMsg(`Enviamos um link para ${email.trim()}. Abra o e-mail (veja também o spam), crie a nova senha e volte para entrar.`);
    } catch (err: any) {
      setErrorMsg(err?.message || 'Não foi possível enviar o e-mail. Tente novamente.');
    } finally {
      setSendingReset(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);
    try {
      if (mode === 'login') {
        await login(email, password);
      } else {
        await register({ name, nickname, email, password, position });
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Erro ao autenticar. Tente novamente.');
    }
  };

  const field = `${inputClass} h-11`;
  const label = 'block text-[13px] font-medium text-slate-300 mb-1.5';
  return (
    <div className="min-h-screen bg-app text-slate-100 flex flex-col">
      {/* Faixa do clube: escudo, nome e frase */}
      <div className="on-forest bg-forest text-snow pt-[calc(2.5rem+env(safe-area-inset-top,0px))] pb-24 px-4 text-center">
        <BrandLogo size={112} className="mx-auto" />
        <h1 className="mt-3">
          <BrandWordmark className="text-[26px]" />
        </h1>
        <p className="mt-2 text-sm text-snow/70 max-w-xs mx-auto">{BRAND.tagline}</p>
      </div>

      <div className="flex-1 px-4 -mt-16 pb-10">
        <div className="w-full max-w-sm mx-auto rounded-2xl bg-surface border border-line shadow-pop overflow-hidden animate-fade-in">
          {/* Alternador Entrar / Criar conta */}
          <div className="grid grid-cols-2 border-b border-line" role="tablist">
            {(['login', 'register'] as const).map((m) => (
              <button
                key={m}
                type="button"
                role="tab"
                aria-selected={mode === m}
                onClick={() => setMode(m)}
                className={`-mb-px py-3.5 text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
                  mode === m ? 'text-lime-400 border-lime-400' : 'text-slate-400 border-transparent hover:text-white'
                }`}
              >
                {m === 'login' ? 'Entrar' : 'Criar conta'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4">
            {errorMsg && (
              <div className="px-3.5 py-3 rounded-lg bg-rose-400/10 border border-rose-400/25 text-rose-400 text-[13px] animate-fade-in" role="alert">
                {errorMsg}
              </div>
            )}
            {infoMsg && (
              <div className="px-3.5 py-3 rounded-lg bg-lime-400/10 border border-lime-400/25 text-lime-300 text-[13px] animate-fade-in" role="status">
                {infoMsg}
              </div>
            )}

            {mode === 'register' && (
              <>
                <div>
                  <label className={label}>Nome</label>
                  <input
                    type="text"
                    required
                    placeholder="Seu nome"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={field}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={label}>Apelido</label>
                    <input
                      type="text"
                      placeholder="Opcional"
                      value={nickname}
                      onChange={(e) => setNickname(e.target.value)}
                      className={field}
                    />
                  </div>
                  <div>
                    <label className={label}>Posição</label>
                    <select
                      value={position}
                      onChange={(e) => setPosition(e.target.value as PlayerPosition)}
                      className={`${field} cursor-pointer`}
                    >
                      <option value="Goleiro">Goleiro</option>
                      <option value="Defensor">Defensor</option>
                      <option value="Meia">Meia</option>
                      <option value="Atacante">Atacante</option>
                    </select>
                  </div>
                </div>
              </>
            )}

            <div>
              <label className={label}>E-mail</label>
              <input
                type="email"
                required
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={field}
              />
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-2">
                <label className={label}>Senha</label>
                {mode === 'login' && (
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    disabled={sendingReset}
                    className="text-xs font-semibold text-lime-400 hover:underline underline-offset-2 cursor-pointer disabled:opacity-50"
                  >
                    {sendingReset ? 'Enviando...' : 'Esqueci minha senha'}
                  </button>
                )}
              </div>
              <input
                type="password"
                required
                minLength={6}
                placeholder="••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={field}
              />
            </div>

            <button type="submit" disabled={busyAction} className={`${primaryBtn} w-full h-12 text-[15px]`}>
              {busyAction ? 'Aguarde...' : mode === 'login' ? 'Entrar' : 'Cadastrar'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
