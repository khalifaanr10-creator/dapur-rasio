import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BellRing,
  CheckCircle2,
  MailOpen,
  MapPin,
  MessageCircle,
  Send,
  StickyNote,
  X,
} from 'lucide-react';
import { CustomerMessage } from '../data/curriculum';
import { playIncomingMessageChime, playSoftBellSound } from '../utils/soundEngine';

interface CustomerMessengerProps {
  order: CustomerMessage;
  dishName: string;
  dishImage: string;
  studentName?: string;
  warmupReplies?: Record<string, string>;
  onSendWarmupReply?: (msgId: string, replyText: string) => void;
  showWarmupInbox?: boolean;
  selectedReply?: string;
  onSelectReply?: (replyText: string) => void;
  onProceedToChallenge?: () => void;
  proceedButtonLabel?: string;
  feedbackState?: 'idle' | 'success' | 'ratioError' | 'scaleError' | 'unitRateError' | 'generalError';
  autoOpenPopup?: boolean;
  onClearAutoOpenPopup?: () => void;
}

export const CustomerMessenger: React.FC<CustomerMessengerProps> = ({
  order,
  dishName,
  dishImage,
  studentName = 'Siswa',
  warmupReplies = {},
  onSendWarmupReply,
  showWarmupInbox = false,
  selectedReply = '',
  onSelectReply,
  onProceedToChallenge,
  proceedButtonLabel = 'Langsung Menuju Tantangan Misi',
  feedbackState = 'idle',
  autoOpenPopup = false,
  onClearAutoOpenPopup,
}) => {
  const displayName = studentName.trim() || 'Siswa';
  const formatMsg = (text: string) => text.replace(/\{\{name\}\}/g, displayName);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [warmupDrafts, setWarmupDrafts] = useState<Record<string, string>>({});
  const [customOrderDraft, setCustomOrderDraft] = useState('');
  const [turnCustomDraft, setTurnCustomDraft] = useState('');
  const customerHeaderRef = useRef<HTMLDivElement | null>(null);
  const mainOrderCardRef = useRef<HTMLDivElement | null>(null);
  const activeTurnRef = useRef<HTMLDivElement | null>(null);
  const proceedBtnRef = useRef<HTMLButtonElement | null>(null);

  const errorMessage =
    feedbackState === 'ratioError'
      ? order.errorFeedbackByType.ratioError
      : feedbackState === 'scaleError'
        ? order.errorFeedbackByType.scaleError
        : feedbackState === 'unitRateError'
          ? order.errorFeedbackByType.unitRateError
          : feedbackState === 'generalError'
            ? order.errorFeedbackByType.generalError
            : null;

  const dialogueTurns = order.dialogueTurns || [];
  const hasInteractiveTurns = dialogueTurns.length > 0;
  const warmupMessages = order.warmupMessages || [];
  const hasWarmupFlow = !hasInteractiveTurns && showWarmupInbox && warmupMessages.length > 0;
  const allWarmupReplied =
    !hasWarmupFlow || warmupMessages.every((m) => Boolean(warmupReplies[m.id]?.trim()));
  const hasReplied = Boolean(selectedReply);

  const allTurnsDone =
    hasInteractiveTurns &&
    dialogueTurns.every((t) => Boolean(warmupReplies[t.id]?.trim()));

  const activeTurnIndex = hasInteractiveTurns
    ? dialogueTurns.findIndex((t) => !warmupReplies[t.id]?.trim())
    : -1;

  const prevWarmupCompleteRef = useRef<boolean>(allWarmupReplied);
  const lastChimedTurnRef = useRef<number>(-1);

  useEffect(() => {
    if (
      hasInteractiveTurns &&
      showWarmupInbox &&
      activeTurnIndex >= 0 &&
      lastChimedTurnRef.current !== activeTurnIndex
    ) {
      lastChimedTurnRef.current = activeTurnIndex;
      const timer = window.setTimeout(() => {
        playIncomingMessageChime();
        if (activeTurnIndex > 0) {
          activeTurnRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 180);
      return () => window.clearTimeout(timer);
    }
  }, [hasInteractiveTurns, showWarmupInbox, activeTurnIndex]);

  useEffect(() => {
    if (!prevWarmupCompleteRef.current && allWarmupReplied && hasWarmupFlow) {
      playIncomingMessageChime();
      mainOrderCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    prevWarmupCompleteRef.current = allWarmupReplied;
  }, [allWarmupReplied, hasWarmupFlow]);

  useEffect(() => {
    if (!hasInteractiveTurns && autoOpenPopup && allWarmupReplied && !hasReplied) {
      const timer = window.setTimeout(() => {
        customerHeaderRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
        playIncomingMessageChime();
        setIsPopupOpen(true);
        onClearAutoOpenPopup?.();
      }, 150);
      return () => window.clearTimeout(timer);
    }
  }, [hasInteractiveTurns, autoOpenPopup, allWarmupReplied, hasReplied, onClearAutoOpenPopup]);

  const handleOpenPopup = () => {
    playIncomingMessageChime();
    setIsPopupOpen(true);
  };

  const handleChooseReply = (reply: string) => {
    const clean = reply.trim();
    if (!clean) return;
    playSoftBellSound();
    onSelectReply?.(clean);
    setCustomOrderDraft('');
    setIsPopupOpen(false);
    window.setTimeout(() => {
      proceedBtnRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 180);
  };

  const handleSubmitWarmup = (msgId: string) => {
    const text = (warmupDrafts[msgId] || '').trim();
    if (!text) return;
    playSoftBellSound();
    onSendWarmupReply?.(msgId, text);
    setWarmupDrafts((prev) => ({ ...prev, [msgId]: '' }));
  };

  const handleChooseTurnReply = (turnId: string, replyText: string, isLastTurn: boolean) => {
    const clean = replyText.trim();
    if (!clean) return;
    playSoftBellSound();
    onSendWarmupReply?.(turnId, clean);
    setTurnCustomDraft('');

    if (isLastTurn) {
      onSelectReply?.(clean);
      window.setTimeout(() => {
        proceedBtnRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 220);
    }
  };

  return (
    <div className="kawaii-card overflow-hidden bg-white">
      {/* Chat header */}
      <div
        ref={customerHeaderRef}
        className="flex flex-wrap items-start justify-between gap-3 border-b-2 border-[#F4E6D8] bg-[#FFF0F3] px-5 py-3.5 sm:items-center"
      >
        <div className="flex items-start gap-3 sm:items-center">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-white bg-[#FFE7B8] text-2xl shadow-xs">
            {hasInteractiveTurns || allWarmupReplied || hasReplied ? order.avatarEmoji : '📱'}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-display text-base font-bold text-[#4A354A]">
                {hasInteractiveTurns || allWarmupReplied || hasReplied
                  ? order.senderName
                  : 'Ponsel Pesanan Warung Mbah Joyo'}
              </p>
              <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#6B526B]">
                <MapPin className="h-3 w-3 text-[#D96860]" />
                {order.senderCity}
              </span>
            </div>
            <p className="text-xs font-semibold text-[#7A617A]">
              {hasInteractiveTurns || allWarmupReplied || hasReplied
                ? order.senderRole
                : 'Kotak Masuk Pelanggan Warung Mbah Joyo'}
            </p>
          </div>
        </div>

        {!hasInteractiveTurns && (allWarmupReplied || hasReplied) && (
          <button
            type="button"
            onClick={handleOpenPopup}
            className={`kawaii-btn inline-flex items-center gap-1.5 px-4 py-2 text-xs ${
              hasReplied
                ? 'border-2 border-[#9AD8C2] bg-[#CDEFE3] text-[#1D5B47]'
                : 'btn-cta-beacon bg-[#F28B82] text-white hover:bg-[#E7776D]'
            }`}
          >
            <MailOpen className="h-3.5 w-3.5" />
            {hasReplied ? 'Lihat & Ubah Balasan Pesan' : `Buka Pesan ${order.senderName}`}
          </button>
        )}

        {hasInteractiveTurns && showWarmupInbox && (
          <span className="rounded-full bg-white px-3 py-1 text-xs font-extrabold text-[#1D5B47]">
            Obrolan: {dialogueTurns.filter((t) => Boolean(warmupReplies[t.id]?.trim())).length} /{' '}
            {dialogueTurns.length} Tahap
          </span>
        )}
      </div>

      {/* Order body */}
      <div className="grid gap-4 p-5 md:grid-cols-12">
        <div className="space-y-4 md:col-span-8">
          {/* === MULTI-TURN INTERACTIVE DIALOGUE FLOW (e.g. Pak Hendro Level 2) === */}
          {hasInteractiveTurns && showWarmupInbox ? (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-display text-sm font-bold text-[#D96860]">
                  💬 {order.orderTitle}
                </p>
                {allTurnsDone && (
                  <span className="rounded-full bg-[#CDEFE3] px-3 py-0.5 text-[11px] font-extrabold text-[#1D5B47]">
                    Pesanan Dicatat ✓
                  </span>
                )}
              </div>

              {/* Render all unlocked turns up to activeTurnIndex */}
              <div className="space-y-3">
                {dialogueTurns.map((turn, idx) => {
                  const isVisible =
                    activeTurnIndex === -1 || idx <= activeTurnIndex;
                  if (!isVisible) return null;

                  const reply = warmupReplies[turn.id]?.trim();
                  const isCurrentTurn = idx === activeTurnIndex;
                  const isLastTurn = idx === dialogueTurns.length - 1;

                  return (
                    <div
                      key={turn.id}
                      ref={isCurrentTurn ? activeTurnRef : undefined}
                      className="scroll-mt-24 space-y-2"
                    >
                      {turn.customerMessages.map((msg, mIdx) => (
                        <div
                          key={mIdx}
                          className="max-w-xl rounded-2xl rounded-tl-xs border-2 border-[#EFE2D3] bg-[#FFF9EC] px-4 py-2.5 text-sm font-semibold leading-relaxed text-[#4A354A]"
                        >
                          <p className="text-[10px] font-extrabold text-[#D96860]">
                            {order.avatarEmoji} {order.senderName} ({order.senderCity}):
                          </p>
                          <p className="mt-0.5 whitespace-pre-line">“{formatMsg(msg)}”</p>
                        </div>
                      ))}

                      {reply ? (
                        <div className="ml-auto max-w-xl rounded-2xl rounded-tr-xs border-2 border-[#9AD8C2] bg-[#F2FBF7] px-4 py-2.5 text-sm font-semibold text-[#1D5B47]">
                          <p className="text-[10px] font-extrabold text-[#2B6E58]">
                            Balasan Kamu:
                          </p>
                          <p className="mt-0.5">{formatMsg(reply)}</p>
                        </div>
                      ) : (
                        <div className="space-y-2 rounded-2xl border-2 border-[#9AD8C2] bg-[#F2FBF7] p-3.5">
                          <p className="font-display text-xs font-extrabold text-[#1D5B47]">
                            👉 Pilih balasan untuk dikirim ke {order.senderName}:
                          </p>
                          <div className="space-y-2">
                            {turn.replyOptions.map((opt, oIdx) => {
                              const formattedOpt = formatMsg(opt);
                              return (
                                <button
                                  key={oIdx}
                                  type="button"
                                  onClick={() =>
                                    handleChooseTurnReply(turn.id, formattedOpt, isLastTurn)
                                  }
                                  className="btn-cta-beacon flex w-full items-center justify-between gap-3 rounded-xl border-2 border-[#80C8AE] bg-white px-3.5 py-2.5 text-left text-xs font-bold text-[#4A354A] hover:bg-[#CDEFE3]/50 sm:text-sm"
                                >
                                  <span>{formattedOpt}</span>
                                  <Send className="h-4 w-4 shrink-0 text-[#1D5B47]" />
                                </button>
                              );
                            })}
                          </div>

                          {turn.allowCustomInput && (
                            <form
                              onSubmit={(e) => {
                                e.preventDefault();
                                handleChooseTurnReply(turn.id, turnCustomDraft, isLastTurn);
                              }}
                              className="flex flex-col gap-2 border-t border-[#CBEAD9] pt-2 sm:flex-row"
                            >
                              <input
                                type="text"
                                value={turnCustomDraft}
                                onChange={(e) => setTurnCustomDraft(e.target.value)}
                                placeholder="Atau tulis sapaan bebasmu sendiri..."
                                className="flex-1 rounded-xl border-2 border-[#9AD8C2] bg-white px-3 py-2 text-xs font-semibold text-[#4A354A] focus:border-[#1D5B47] focus:outline-none"
                              />
                              <button
                                type="submit"
                                disabled={!turnCustomDraft.trim()}
                                className="kawaii-btn inline-flex items-center justify-center gap-1.5 bg-[#1D5B47] px-3.5 py-2 text-xs text-white disabled:opacity-45"
                              >
                                <Send className="h-3.5 w-3.5" />
                                Kirim
                              </button>
                            </form>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {(allTurnsDone || hasReplied) && (
                <>
                  <div className="flex items-start gap-2.5 rounded-2xl border-2 border-[#F5C57A] bg-[#FFE7B8]/70 px-4 py-3 text-[#6B4A14] shadow-2xs">
                    <StickyNote className="mt-0.5 h-5 w-5 shrink-0 text-[#B97B16]" />
                    <div>
                      <p className="font-display text-xs font-extrabold uppercase tracking-wide">
                        Catatan Pesanan Tersimpan
                      </p>
                      <p className="mt-0.5 text-sm font-bold">{order.shortOrderNote}</p>
                    </div>
                  </div>

                  {onProceedToChallenge && (
                    <div className="pt-1">
                      <button
                        ref={proceedBtnRef}
                        type="button"
                        onClick={onProceedToChallenge}
                        className="kawaii-btn btn-cta-beacon inline-flex w-full scroll-mt-24 items-center justify-center gap-2 bg-[#F28B82] px-6 py-3.5 text-sm text-white hover:bg-[#E7776D]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        {proceedButtonLabel}
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          ) : (
            <>
              {/* Step A: Preliminary Warmup Incoming Messages with Free-Text Replies */}
              {hasWarmupFlow && (
                <div className="space-y-3 rounded-2xl border-2 border-[#EFE2D3] bg-[#FFFDF9] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-display text-sm font-extrabold text-[#4A354A]">
                      💬 Pesan Masuk Pelanggan & Warga Sekitar
                    </p>
                    <span className="rounded-full bg-[#FFE7B8] px-3 py-0.5 text-[11px] font-extrabold text-[#6B4A14]">
                      Balas bebas semua pesan (
                      {warmupMessages.filter((m) => Boolean(warmupReplies[m.id]?.trim())).length} /{' '}
                      {warmupMessages.length})
                    </span>
                  </div>

                  <div className="space-y-3">
                    {warmupMessages.map((msg) => {
                      const sentText = warmupReplies[msg.id]?.trim();
                      const draft = warmupDrafts[msg.id] || '';
                      return (
                        <div
                          key={msg.id}
                          className="rounded-2xl border-2 border-[#F0E2D6] bg-white p-3.5 shadow-2xs"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FFE7B8] text-base">
                                {msg.avatarEmoji}
                              </span>
                              <div>
                                <p className="font-display text-xs font-extrabold text-[#4A354A]">
                                  {msg.senderName}
                                </p>
                                <p className="text-[11px] text-[#7A617A]">{msg.senderRole}</p>
                              </div>
                            </div>
                            <span className="text-[10px] font-bold text-[#8A7A8A]">
                              {msg.timeLabel}
                            </span>
                          </div>

                          <div className="mt-2 rounded-xl rounded-tl-xs bg-[#FFF9EC] px-3.5 py-2 text-xs leading-relaxed font-semibold text-[#4A354A] sm:text-sm">
                            “{formatMsg(msg.message)}”
                          </div>

                          {sentText ? (
                            <div className="mt-2 ml-auto max-w-lg rounded-xl rounded-tr-xs border border-[#9AD8C2] bg-[#F2FBF7] px-3.5 py-2 text-xs font-semibold text-[#1D5B47]">
                              <p className="text-[10px] font-extrabold text-[#2B6E58]">
                                ✓ Balasan Bebas Kamu Terkirim:
                              </p>
                              <p className="mt-0.5">{sentText}</p>
                            </div>
                          ) : (
                            <form
                              onSubmit={(e) => {
                                e.preventDefault();
                                handleSubmitWarmup(msg.id);
                              }}
                              className="mt-2.5 flex flex-col gap-2 sm:flex-row"
                            >
                              <input
                                type="text"
                                value={draft}
                                onChange={(e) =>
                                  setWarmupDrafts((prev) => ({
                                    ...prev,
                                    [msg.id]: e.target.value,
                                  }))
                                }
                                placeholder={`Tulis balasan bebas untuk ${msg.senderName}...`}
                                className="flex-1 rounded-xl border-2 border-[#E6D4C3] bg-[#FFFDF8] px-3.5 py-2 text-xs font-semibold text-[#4A354A] focus:border-[#1D5B47] focus:outline-none sm:text-sm"
                              />
                              <button
                                type="submit"
                                disabled={!draft.trim()}
                                className={`kawaii-btn inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs text-white ${
                                  draft.trim()
                                    ? 'btn-cta-beacon bg-[#1D5B47] hover:bg-[#164737]'
                                    : 'cursor-not-allowed bg-[#D5CDC4] shadow-none'
                                }`}
                              >
                                <Send className="h-3.5 w-3.5" />
                                Kirim Balasan
                              </button>
                            </form>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Step B: Main Customer Order (for Level 1/3/4 or Stage 3 summary) */}
              <div ref={mainOrderCardRef}>
                {!allWarmupReplied ? (
                  <div className="rounded-2xl border-2 border-dashed border-[#DFC9D4] bg-[#FFF9EC] px-4 py-3 text-center text-xs font-bold text-[#7A617A]">
                    Balas pesan masuk di atas terlebih dahulu (bebas sesuai kata-katamu sendiri)
                    untuk menerima pesan pesanan utama dari {order.senderName}!
                  </div>
                ) : !hasReplied ? (
                  <div className="rounded-2xl border-2 border-dashed border-[#F28B82] bg-[#FFF9EC] p-5 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF0F3] text-[#D96860]">
                      <BellRing className="h-7 w-7" />
                    </div>
                    <p className="mt-2 font-display text-base font-extrabold text-[#4A354A]">
                      🔔 Ada Pesan Masuk Baru dari {order.senderName}!
                    </p>
                    <p className="mt-1 text-xs text-[#6B526B]">
                      Klik tombol bercahaya di bawah ini untuk membaca pesan {order.senderName}{' '}
                      terlebih dahulu dan mengirimkan balasanmu.
                    </p>
                    <button
                      type="button"
                      onClick={handleOpenPopup}
                      className="kawaii-btn btn-cta-beacon mt-4 inline-flex items-center gap-2 bg-[#F28B82] px-6 py-3 text-sm text-white hover:bg-[#E7776D]"
                    >
                      <MailOpen className="h-4 w-4" />
                      Baca Pesan Masuk {order.senderName} →
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-display text-sm font-bold text-[#D96860]">
                        {order.orderTitle}
                      </p>
                      <span className="rounded-full bg-[#CDEFE3] px-3 py-0.5 text-[11px] font-extrabold text-[#1D5B47]">
                        Pesanan Diterima ✓
                      </span>
                    </div>

                    {order.messages.map((msg, i) => (
                      <div
                        key={i}
                        className="whitespace-pre-line rounded-2xl rounded-tl-xs border border-[#F0E2D6] bg-[#FFF9EC] px-4 py-2.5 text-sm leading-relaxed text-[#4A354A]"
                      >
                        {formatMsg(msg)}
                      </div>
                    ))}

                    <div className="ml-auto max-w-xl rounded-2xl rounded-tr-xs border-2 border-[#9AD8C2] bg-[#F2FBF7] px-4 py-2.5 text-sm font-semibold text-[#1D5B47]">
                      <p className="text-[11px] font-extrabold text-[#2B6E58]">Balasan Kamu:</p>
                      <p className="mt-0.5">{formatMsg(selectedReply)}</p>
                    </div>

                    <div className="flex items-start gap-2.5 rounded-2xl border-2 border-[#F5C57A] bg-[#FFE7B8]/70 px-4 py-3 text-[#6B4A14] shadow-2xs">
                      <StickyNote className="mt-0.5 h-5 w-5 shrink-0 text-[#B97B16]" />
                      <div>
                        <p className="font-display text-xs font-extrabold uppercase tracking-wide">
                          Catatan Pesanan Tersimpan
                        </p>
                        <p className="mt-0.5 text-sm font-bold">{order.shortOrderNote}</p>
                      </div>
                    </div>

                    {onProceedToChallenge && (
                      <div className="pt-2">
                        <button
                          ref={proceedBtnRef}
                          type="button"
                          onClick={onProceedToChallenge}
                          className="kawaii-btn btn-cta-beacon inline-flex w-full scroll-mt-24 items-center justify-center gap-2 bg-[#F28B82] px-6 py-3.5 text-sm text-white hover:bg-[#E7776D]"
                        >
                          <MessageCircle className="h-4 w-4" />
                          {proceedButtonLabel}
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </>
          )}

          {feedbackState === 'success' && (
            <div className="mt-3 flex items-start gap-2.5 rounded-2xl border-2 border-[#9AD8C2] bg-[#CDEFE3] px-4 py-3 text-sm font-semibold text-[#1D5B47]">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
              <div>
                <p className="font-display text-sm font-bold">
                  Balasan Pelanggan (Pesanan Sukses!)
                </p>
                <p className="mt-0.5 text-xs leading-relaxed sm:text-sm">{formatMsg(order.correctFeedback)}</p>
              </div>
            </div>
          )}

          {errorMessage && (
            <div className="mt-3 flex items-start gap-2.5 rounded-2xl border-2 border-[#F28B82] bg-[#FFF0F3] px-4 py-3 text-sm font-semibold text-[#872924]">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
              <div>
                <p className="font-display text-sm font-bold">
                  Masukan Pelanggan (Perlu Diperbaiki)
                </p>
                <p className="mt-0.5 text-xs leading-relaxed sm:text-sm">{formatMsg(errorMessage)}</p>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-[#F4E6D8] bg-[#FFF9EC] p-3 text-center md:col-span-4">
          <img
            src={dishImage}
            alt={dishName}
            referrerPolicy="no-referrer"
            className="h-32 w-full rounded-xl object-cover"
          />
          <p className="mt-2 font-display text-sm font-bold text-[#4A354A]">{dishName}</p>
          <p className="text-[11px] font-semibold text-[#7A617A]">Menu Utama Pesanan</p>
        </div>
      </div>

      {/* Pop-up Pesan Masuk & Balasan (for single-turn order levels) */}
      {isPopupOpen && !hasInteractiveTurns && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#4A354A]/50 p-4 backdrop-blur-xs">
          <div className="kawaii-card my-auto w-full max-w-xl bg-white p-6">
            <div className="flex items-center justify-between border-b-2 border-[#F4E6D8] pb-3">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFE7B8] text-2xl">
                  {order.avatarEmoji}
                </div>
                <div>
                  <p className="font-display text-lg font-extrabold text-[#4A354A]">
                    Pesan Masuk — {order.senderName}
                  </p>
                  <p className="text-xs font-semibold text-[#7A617A]">
                    {order.senderRole} • {order.senderCity}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsPopupOpen(false)}
                className="rounded-full p-1.5 text-[#6B526B] hover:bg-[#FFF0F3]"
                aria-label="Tutup pop-up pesan"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-2.5">
              {order.messages.map((msg, i) => (
                <div
                  key={i}
                  className="whitespace-pre-line rounded-2xl rounded-tl-xs border-2 border-[#EFE2D3] bg-[#FFF9EC] px-4 py-3 text-sm font-semibold leading-relaxed text-[#4A354A]"
                >
                  “{formatMsg(msg)}”
                </div>
              ))}
            </div>

            <div className="mt-5 space-y-3 rounded-2xl border-2 border-[#CDEFE3] bg-[#F2FBF7] p-4">
              <div>
                <p className="font-display text-sm font-extrabold text-[#1D5B47]">
                  Balas Pesan {order.senderName}:
                </p>
                <p className="mt-0.5 text-xs text-[#355A4D]">
                  Kamu bisa menulis balasan bebasmu sendiri atau memilih salah satu contoh balasan
                  di bawah untuk menerima pesanan ini.
                </p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleChooseReply(customOrderDraft);
                }}
                className="flex flex-col gap-2 sm:flex-row"
              >
                <input
                  type="text"
                  value={customOrderDraft}
                  onChange={(e) => setCustomOrderDraft(e.target.value)}
                  placeholder={`Tulis balasan bebas untuk ${order.senderName}...`}
                  className="flex-1 rounded-xl border-2 border-[#9AD8C2] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#4A354A] focus:border-[#1D5B47] focus:outline-none sm:text-sm"
                />
                <button
                  type="submit"
                  disabled={!customOrderDraft.trim()}
                  className={`kawaii-btn inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs text-white ${
                    customOrderDraft.trim()
                      ? 'btn-cta-beacon bg-[#1D5B47] hover:bg-[#164737]'
                      : 'cursor-not-allowed bg-[#A8C9BE] shadow-none'
                  }`}
                >
                  <Send className="h-3.5 w-3.5" />
                  Kirim Balasan
                </button>
              </form>

              <div className="space-y-2 border-t border-[#CBEAD9] pt-2.5">
                <p className="text-[11px] font-extrabold text-[#2B6E58]">
                  Atau pilih balasan cepat:
                </p>
                {order.replyOptions.map((opt, idx) => {
                  const formattedOpt = formatMsg(opt);
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleChooseReply(formattedOpt)}
                      className={`flex w-full items-center justify-between gap-3 rounded-2xl border-2 px-4 py-2.5 text-left text-xs font-bold transition-all ${
                        formatMsg(selectedReply) === formattedOpt
                          ? 'border-[#1D5B47] bg-[#CDEFE3] text-[#1D5B47]'
                          : 'border-[#9AD8C2] bg-white text-[#4A354A] hover:bg-[#CDEFE3]/50'
                      }`}
                    >
                      <span>{formattedOpt}</span>
                      <Send className="h-3.5 w-3.5 shrink-0 text-[#1D5B47]" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
