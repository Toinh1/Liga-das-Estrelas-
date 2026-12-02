import React, { useRef, useState } from 'react';
import { Camera, ImagePlus, Trash2 } from 'lucide-react';
import type { Pelada } from '../../types/domain';
import { babaService } from '../../services/babaService';
import { fileToCompressedDataUrl } from '../../utils/mediaAssets';
import { useBaba } from '../../context/BabaContext';
import { Modal, ghostBtn, primaryBtn } from '../ui';

export const PeladaCoverEditor: React.FC<{ pelada: Pelada }> = ({ pelada }) => {
  const { isAdmin, runAction, busyAction, pushToast } = useBaba();
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState('');
  const cameraInput = useRef<HTMLInputElement>(null);
  const galleryInput = useRef<HTMLInputElement>(null);

  if (!isAdmin) return null;

  const openEditor = () => {
    setPreview(pelada.coverPhotoUrl || '');
    setOpen(true);
  };

  const handleFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/') || file.type === 'image/svg+xml') {
      pushToast('Imagem inválida', 'Escolha uma foto JPG, PNG ou WEBP.', 'error');
      return;
    }
    try {
      setPreview(await fileToCompressedDataUrl(file, 1280, 0.78));
    } catch (err: any) {
      pushToast('Não foi possível carregar a foto', err?.message, 'error');
    }
  };

  const original = pelada.coverPhotoUrl || '';
  const changed = preview !== original;

  const save = async () => {
    if (!changed) return;
    const result = await runAction(
      () => babaService.setPeladaCover(pelada.id, preview || null),
      preview ? 'Capa atualizada!' : 'Capa removida!'
    );
    if (result) setOpen(false);
  };

  return (
    <>
      <button
        type="button"
        onClick={openEditor}
        disabled={busyAction}
        className="inline-flex items-center gap-1.5 h-9 px-2.5 rounded-lg text-snow/80 hover:text-snow hover:bg-snow/10 text-sm font-medium transition-colors cursor-pointer disabled:opacity-40"
        title={pelada.coverPhotoUrl ? 'Alterar foto de capa' : 'Adicionar foto de capa'}
        aria-label={pelada.coverPhotoUrl ? 'Alterar foto de capa' : 'Adicionar foto de capa'}
      >
        <Camera className="w-[18px] h-[18px]" strokeWidth={1.9} />
        <span className="hidden sm:inline">{pelada.coverPhotoUrl ? 'Capa' : 'Adicionar capa'}</span>
      </button>

      {open && (
        <Modal title="Foto de capa da pelada" onClose={() => setOpen(false)}>
          <div className="p-4 sm:p-5 space-y-4">
            <div className="relative aspect-[16/7] overflow-hidden rounded-2xl bg-surface-2 border border-line">
              {preview ? (
                <img src={preview} alt="Prévia da foto de capa" className="w-full h-full object-cover" />
              ) : (
                <div className="h-full flex flex-col items-center justify-center gap-2 text-center text-slate-500">
                  <ImagePlus className="w-8 h-8" />
                  <span className="text-xs">Escolha uma imagem para a capa</span>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2">
              <label className={`${primaryBtn} cursor-pointer !py-3`}>
                <Camera className="w-4 h-4" /> Tirar foto
                <input
                  ref={cameraInput}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleFile}
                  className="hidden"
                />
              </label>
              <label className={`${ghostBtn} cursor-pointer !py-3`}>
                <ImagePlus className="w-4 h-4" /> Galeria
                <input
                  ref={galleryInput}
                  type="file"
                  accept="image/*"
                  onChange={handleFile}
                  className="hidden"
                />
              </label>
            </div>

            <div className="flex items-center gap-2">
              {original && (
                <button
                  type="button"
                  onClick={() => setPreview('')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-rose-300 hover:bg-rose-500/10 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Remover capa
                </button>
              )}
              <div className="flex-1" />
              <button type="button" onClick={() => setOpen(false)} className={ghostBtn}>
                Cancelar
              </button>
              <button type="button" onClick={save} disabled={busyAction || !changed} className={primaryBtn}>
                {busyAction ? 'Salvando...' : 'Salvar capa'}
              </button>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
};
