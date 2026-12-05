import React, { useEffect, useState } from 'react';
import { CalendarDays, Clock, MapPin, PlusCircle, RotateCcw, Trash2, Trophy, Vote } from 'lucide-react';
import { GoalsPanel } from '../components/pelada/GoalsPanel';
import { MatchesPanel } from '../components/pelada/MatchesPanel';
import { PeladaCoverEditor } from '../components/pelada/PeladaCoverEditor';
import { PresencePanel } from '../components/pelada/PresencePanel';
import { TeamsPanel } from '../components/pelada/TeamsPanel';
import { NextStepHint, PeladaStepper, getPeladaProgress, type PeladaStepId } from '../components/pelada/PeladaSteps';
import { primaryBtn } from '../components/ui';
import { useBaba } from '../context/BabaContext';
import { babaService } from '../services/babaService';
import { formatShortDateBR } from '../utils/statsEngine';

type SubTab = PeladaStepId;

/** Status sobre a faixa verde-floresta: pílula clara com um ponto de cor. */
const STATUS_LABEL = {
  open: { text: 'Confirmações abertas', dot: '#9ccbe0' },
  in_progress: { text: 'Em andamento', dot: '#8fd3a8' },
  finished: { text: 'Encerrada', dot: '#e3c56e' },
} as const;

export const HomePeladaPage: React.FC = () => {
  const {
    user,
    isAdmin,
    snapshot,
    activePelada,
    selectedPelada,
    setSelectedPeladaId,
    setOpenCreatePeladaModal,
    setCeremonyPeladaId,
    setActiveSection,
    runAction,
    busyAction,
  } = useBaba();

  const pelada = selectedPelada || activePelada;
  const initialTab = (): SubTab => {
    if (!pelada || !snapshot) return 'presenca';
    const cur = getPeladaProgress(pelada, snapshot.matches).current;
    return cur === 'gols' ? 'jogos' : cur;
  };
  const [subTab, setSubTab] = useState<SubTab>(initialTab);

  // Abre na etapa em que a pelada está agora
  useEffect(() => {
    if (!pelada) return;
    setSubTab(initialTab());
  }, [pelada?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!snapshot || !user) return null;

  if (!pelada) {
    return (
      <div className="py-16 text-center max-w-md mx-auto space-y-4">
        <CalendarDays className="w-10 h-10 text-slate-500 mx-auto" strokeWidth={1.5} />
        <h1 className="text-xl font-extrabold text-white">Nenhuma pelada criada</h1>
        <p className="text-sm text-slate-400">
          {isAdmin
            ? 'Crie a pelada para os jogadores confirmarem presença, sortear os times e registrar os jogos.'
            : 'Aguarde o administrador abrir a próxima pelada.'}
        </p>
        {isAdmin && (
          <button onClick={() => setOpenCreatePeladaModal(true)} className={primaryBtn}>
            <PlusCircle className="w-4 h-4" /> Criar pelada
          </button>
        )}
      </div>
    );
  }

  const isFinished = pelada.status === 'finished';
  const matchCount = snapshot.matches.filter((m) => m.peladaId === pelada.id).length;
  const status = STATUS_LABEL[pelada.status];
  const season = snapshot.seasons.find((s) => s.id === pelada.seasonId);
  const progress = getPeladaProgress(pelada, snapshot.matches);
  const stepHint = (
    <NextStepHint
      pelada={pelada}
      progress={progress}
      isAdmin={isAdmin}
      isConfirmed={pelada.confirmedPlayerIds.includes(user.playerId)}
    />
  );
  const goTo = (tab: SubTab) => {
    setSubTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClose = async () => {
    if (!window.confirm('Encerrar a pelada, definir a linha campeã e apurar as premiações?')) return;
    const res = await runAction(() => babaService.closePelada(pelada.id), 'Pelada encerrada!');
    if (res) setCeremonyPeladaId(pelada.id);
  };

  const handleDelete = async () => {
    if (
      !window.confirm(
        `Excluir "${pelada.title}" e TODOS os dados ligados a ela (jogos, gols, votos, prêmios e fotos)? Esta ação não pode ser desfeita.`
      )
    )
      return;
    await runAction(() => babaService.deletePelada(pelada.id), 'Pelada excluída');
  };

  return (
    <div className="space-y-5">
      {/* CABEÇALHO DA PELADA: faixa verde-floresta com as etapas embaixo, como a página de uma partida */}
      <header className="on-forest relative overflow-hidden -mx-4 sm:-mx-6 -mt-4 sm:-mt-6 px-4 sm:px-6 pt-4 sm:pt-6 bg-forest text-snow lg:mx-0 lg:mt-0 lg:rounded-2xl lg:px-6 lg:pt-6">
        {pelada.coverPhotoUrl && (
          <>
            <img
              src={pelada.coverPhotoUrl}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#10251a]/75 via-[#193b2a]/80 to-[#193b2a]" />
          </>
        )}
        <div className="relative z-10 flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-snow/10 text-xs font-medium text-snow/90">
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: status.dot }} aria-hidden />
                {status.text}
              </span>
              {season && <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-snow/10 text-snow/70">{season.name}</span>}
            </div>
            <h1 className="text-[28px] sm:text-[32px] text-snow">{pelada.title}</h1>
            <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[13px] text-snow/70">
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="w-3.5 h-3.5" /> {formatShortDateBR(pelada.date)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" /> {pelada.time}
              </span>
              {pelada.location && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" /> {pelada.location}
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-col items-end gap-3 shrink-0">
            <div className="flex items-center gap-1.5">
              {isAdmin && <PeladaCoverEditor pelada={pelada} />}
              {!isFinished && pelada.votingStatus === 'open' && (
                <button
                  onClick={() => setActiveSection('votacoes')}
                  className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-snow text-[#193b2a] text-sm font-semibold hover:bg-snow/90 transition-colors cursor-pointer"
                >
                  <Vote className="w-4 h-4" /> Votar
                </button>
              )}
              {isAdmin && (
                <button
                  disabled={busyAction}
                  onClick={handleDelete}
                  title="Excluir pelada"
                  aria-label="Excluir pelada"
                  className="inline-flex items-center gap-2 h-9 px-2.5 rounded-lg text-snow/70 hover:text-[#ffb4a6] hover:bg-snow/10 text-sm font-medium transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Trash2 className="w-[18px] h-[18px]" strokeWidth={1.9} />
                  <span className="hidden sm:inline">Excluir</span>
                </button>
              )}
            </div>
            <div className="flex items-start gap-4 text-right tabular-nums">
              <div>
                <div className="text-[22px] font-bold leading-none tracking-[-0.02em]">{pelada.confirmedPlayerIds.length}</div>
                <div className="text-[11px] text-snow/60 mt-1">confirmados</div>
              </div>
              <div>
                <div className="text-[22px] font-bold leading-none tracking-[-0.02em]">{matchCount}</div>
                <div className="text-[11px] text-snow/60 mt-1">{matchCount === 1 ? 'jogo' : 'jogos'}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10">
          <PeladaStepper value={subTab} onChange={setSubTab} progress={progress} />
        </div>
      </header>

      {activePelada && pelada.id !== activePelada.id && (
        <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-surface border border-line text-[13px] text-slate-300">
          <span className="min-w-0 truncate">Vendo o histórico: <strong className="font-semibold text-white">{pelada.title}</strong></span>
          <button onClick={() => setSelectedPeladaId(activePelada.id)} className="shrink-0 font-semibold text-lime-400 hover:underline cursor-pointer">
            Voltar para a atual
          </button>
        </div>
      )}

      {/* Na aba Jogos a dica vai para baixo da classificação */}
      {subTab !== 'jogos' && stepHint}

      <div className="animate-fade-in" key={subTab}>
        {subTab === 'presenca' && (
          <PresencePanel pelada={pelada} onGoToTeams={isAdmin ? () => goTo('times') : undefined} />
        )}
        {subTab === 'times' && <TeamsPanel pelada={pelada} onConfirmed={() => goTo('jogos')} />}
        {subTab === 'jogos' && <MatchesPanel pelada={pelada} onClosePelada={isAdmin ? handleClose : undefined} hint={stepHint} />}
        {subTab === 'gols' && <GoalsPanel pelada={pelada} />}
      </div>

      {/* PELADA ENCERRADA: ações fixas no rodapé, como nas outras etapas */}
      {isFinished && (
        <div className="sticky bottom-[calc(4.75rem+env(safe-area-inset-bottom,0px))] lg:bottom-4 z-10">
          <div className="flex gap-2 p-2 rounded-xl bg-surface border border-line shadow-pop">
            <button
              onClick={() => setCeremonyPeladaId(pelada.id)}
              className="flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-lg bg-lime-400 hover:bg-lime-500 text-slate-950 text-sm font-semibold transition-colors cursor-pointer"
            >
              <Trophy className="w-4 h-4" /> Ver resumo
            </button>
            {isAdmin && (
              <button
                disabled={busyAction}
                onClick={() => runAction(() => babaService.reopenPelada(pelada.id), 'Pelada reaberta para correções')}
                title="Reabrir para correções"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-line text-slate-200 hover:bg-surface-2 text-sm font-semibold transition-colors cursor-pointer disabled:opacity-40"
              >
                <RotateCcw className="w-4 h-4" /> Reabrir
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
