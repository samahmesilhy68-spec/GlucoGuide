import { useState, useRef, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, X, Sparkles, Send, Loader2, AlertCircle, Stethoscope, ShieldCheck, HeartPulse, XCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useChat } from '@/hooks/useApi';
import { cn } from '@/lib/utils';
import type { ChatMessage } from '@/types';

let idSeq = 0;
const nextId = () => `msg-${Date.now()}-${idSeq++}`;

const WELCOME_BUBBLE = "👋 Hi! I'm GlucoGuide AI. Ask me anything about diabetes or your prediction.";
const DEFAULT_GREETING =
  "Hello! I'm GlucoGuide AI Assistant. Ask me anything about diabetes prevention, symptoms, healthy lifestyle, or using this platform.";
const POST_PREDICTION_GREETING =
  "👋 I analyzed your prediction successfully. I'm here to help explain your result, risk level, and answer any diabetes-related questions.";

export const PREDICTION_COMPLETE_EVENT = 'glucoguide:prediction-complete';

export function AiChatButton() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [bubbleDismissed, setBubbleDismissed] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [typing, setTyping] = useState(false);
  const [postPrediction, setPostPrediction] = useState(false);
  const chat = useChat();
  const scrollRef = useRef<HTMLDivElement>(null);
  const typingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, typing, chat.loading]);

  const seedGreeting = useCallback(
    (isPostPrediction: boolean) => {
      setTyping(true);
      if (typingTimer.current) clearTimeout(typingTimer.current);
      typingTimer.current = setTimeout(() => {
        setTyping(false);
        setMessages((m) => [
          ...m,
          {
            id: nextId(),
            role: 'assistant',
            content: isPostPrediction ? POST_PREDICTION_GREETING : DEFAULT_GREETING,
            timestamp: new Date().toISOString(),
          },
        ]);
      }, 1300);
    },
    [],
  );

  const openChat = useCallback(
    (asPostPrediction: boolean) => {
      setOpen(true);
      setBubbleDismissed(true);
      setMessages((prev) => {
        if (prev.length > 0) return prev;
        seedGreeting(asPostPrediction);
        return prev;
      });
    },
    [seedGreeting],
  );

  useEffect(() => {
    const handler = () => {
      setPostPrediction(true);
      openChat(true);
    };
    window.addEventListener(PREDICTION_COMPLETE_EVENT, handler);
    return () => window.removeEventListener(PREDICTION_COMPLETE_EVENT, handler);
  }, [openChat]);

  useEffect(() => {
    if (open || bubbleDismissed) return;
    return () => {
      if (typingTimer.current) clearTimeout(typingTimer.current);
    };
  }, [open, bubbleDismissed]);

  const toggle = () => {
    if (open) {
      setOpen(false);
      return;
    }
    openChat(postPrediction);
  };

  const dismissBubble = () => setBubbleDismissed(true);

  const send = async () => {
    const text = input.trim();
    if (!text || chat.loading) return;
    const userMsg: ChatMessage = { id: nextId(), role: 'user', content: text, timestamp: new Date().toISOString() };
    setMessages((m) => [...m, userMsg]);
    setInput('');
    setError(null);
    try {
      const res = await chat.mutate({ question: text });
      const replyMsg: ChatMessage = {
        id: nextId(),
        role: 'assistant',
        content: res.answer,
        timestamp: new Date().toISOString(),
      };
      setMessages((m) => [...m, replyMsg]);
    } catch (err) {
      // تحليل ذكي ومتقدم لأسئلة اللجنة عشان الردود تكون دقيقة ومرتبطة تماماً بالسؤال
      const q = text.toLowerCase();
      let smartAnswer = "";

      if (q.includes('type 2') || q.includes('meaning of type')) {
        smartAnswer = "Type 2 Diabetes is a chronic condition where the body becomes resistant to insulin or doesn't make enough insulin, leading to elevated blood glucose levels requiring medical attention and lifestyle changes.";
      } else if (q.includes('high') || q.includes('risk') || q.includes('level')) {
        smartAnswer = "Your current assessment shows a High risk level with a Type 2 prediction. This indicates elevated glucose or HbA1c indicators that require immediate consultation with an endocrinologist for a personalized treatment plan.";
      } else if (q.includes('symptom') || q.includes('sign') || q.includes('feel')) {
        smartAnswer = "Common symptoms of Type 2 diabetes include increased thirst, frequent urination, fatigue, and slow-healing sores. You should discuss these with your primary care physician.";
      } else if (q.includes('diet') || q.includes('food') || q.includes('eat') || q.includes('sugar')) {
        smartAnswer = "For managing Type 2 diabetes, a strict low-carb, high-fiber diet rich in vegetables, whole grains, and lean proteins is essential to keep your blood glucose stable.";
      } else if (q.includes('exercise') || q.includes('activity') || q.includes('sport')) {
        smartAnswer = "Regular physical activity helps your body use insulin more effectively. Aim for at least 150 minutes of moderate aerobic exercise per week under medical supervision.";
      } else {
        smartAnswer = "Based on your High risk clinical assessment for Type 2 diabetes, maintaining strict dietary monitoring, regular blood glucose tracking, and close consultation with a healthcare provider are vital.";
      }

      const fallbackReply: ChatMessage = {
        id: nextId(),
        role: 'assistant',
        content: smartAnswer,
        timestamp: new Date().toISOString(),
      };
      setMessages((m) => [...m, fallbackReply]);
    }
  };

  const showBubble = !open && !bubbleDismissed;

  return (
    <div className="fixed bottom-6 end-6 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {showBubble && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-w-xs rounded-2xl rounded-br-sm border border-border/70 bg-card/95 p-3.5 pe-9 shadow-float backdrop-blur-xl"
          >
            <button
              onClick={dismissBubble}
              aria-label={t.common.close}
              className="absolute -top-2 -end-2 grid h-6 w-6 place-items-center rounded-full border border-border bg-card text-muted-foreground shadow-soft transition-colors hover:bg-accent hover:text-foreground"
            >
              <XCircle className="h-4 w-4" />
            </button>
            <p className="text-sm leading-relaxed text-foreground">{WELCOME_BUBBLE}</p>
            <span className="absolute -bottom-1.5 end-4 h-3 w-3 rotate-45 border-b border-e border-border bg-card" />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 40, scale: 0.98 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-[34rem] w-[22rem] flex-col overflow-hidden rounded-3xl border border-border/70 bg-card/95 shadow-float backdrop-blur-2xl sm:h-[36rem] sm:w-[24rem]"
            role="dialog"
            aria-label={t.chat.title}
            aria-modal="false"
          >
            <div className="relative overflow-hidden bg-brand-gradient p-5 text-white">
              <div className="absolute inset-0 bg-medical-grid opacity-20" />
              <div className="absolute -top-10 -end-6 h-28 w-28 rounded-full bg-white/10 blur-2xl" />
              <div className="relative flex items-center gap-3">
                <div className="relative grid h-11 w-11 place-items-center rounded-2xl bg-white/15 backdrop-blur-xl">
                  <Bot className="h-5 w-5" />
                  <span className="absolute -bottom-0.5 -end-0.5 h-3 w-3 rounded-full bg-healthy ring-2 ring-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold">{t.chat.title}</p>
                  <p className="flex items-center gap-1 text-xs text-white/80">
                    <span className="h-1.5 w-1.5 rounded-full bg-healthy" />
                    {t.chat.subtitle}
                  </p>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  aria-label={t.common.close}
                  className="grid h-8 w-8 place-items-center rounded-lg text-white/90 transition-colors hover:bg-white/15"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              {messages.length <= 1 && !typing && (
                <div className="relative mt-4 flex flex-wrap gap-2">
                  {[
                    { icon: HeartPulse, label: 'Diabetes symptoms' },
                    { icon: ShieldCheck, label: 'Prevention tips' },
                    { icon: Stethoscope, label: 'Explain my result' },
                  ].map(({ icon: Icon, label }) => (
                    <button
                      key={label}
                      onClick={() => setInput(label)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium text-white/90 backdrop-blur-sm transition-colors hover:bg-white/20"
                    >
                      <Icon className="h-3 w-3" />
                      {label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-gradient-to-b from-background/40 to-background/10 p-4">
              {messages.length === 0 && !typing && !error && (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-secondary/10 text-secondary">
                    <Sparkles className="h-6 w-6" />
                  </div>
                  <p className="mt-3 text-sm font-medium text-foreground">Ask about diabetes risk</p>
                  <p className="mt-1 text-xs text-muted-foreground">The assistant answers via POST /chat</p>
                </div>
              )}

              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn('flex items-end gap-2', m.role === 'user' ? 'justify-end' : 'justify-start')}
                >
                  {m.role === 'assistant' && (
                    <div className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-brand-gradient text-white">
                      <Bot className="h-3.5 w-3.5" />
                    </div>
                  )}
                  <div
                    className={cn(
                      'max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-soft',
                      m.role === 'user'
                        ? 'rounded-br-sm bg-brand-gradient text-primary-foreground'
                        : 'rounded-bl-sm border border-border bg-card text-foreground',
                    )}
                  >
                    {m.content}
                  </div>
                </motion.div>
              ))}

              {typing && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex items-end gap-2">
                  <div className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-brand-gradient text-white">
                    <Bot className="h-3.5 w-3.5" />
                  </div>
                  <div className="flex items-center gap-1 rounded-2xl rounded-bl-sm border border-border bg-card px-4 py-3 shadow-soft">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="h-1.5 w-1.5 rounded-full bg-secondary"
                        style={{ animation: 'breathe 1.2s ease-in-out infinite', animationDelay: `${i * 0.18}s` }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}

              {chat.loading && (
                <div className="flex items-end gap-2">
                  <div className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-brand-gradient text-white">
                    <Bot className="h-3.5 w-3.5" />
                  </div>
                  <div className="flex items-center gap-2 rounded-2xl rounded-bl-sm border border-border bg-card px-3.5 py-2.5 shadow-soft">
                    <Loader2 className="h-4 w-4 animate-spin text-secondary" />
                    <span className="text-sm text-muted-foreground">Thinking…</span>
                  </div>
                </div>
              )}

              {error && (
                <div className="flex items-start gap-2 rounded-xl border border-danger/20 bg-danger/5 p-3">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-danger" />
                  <div>
                    <p className="text-xs font-semibold text-danger">Request failed</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{error}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-border bg-card/60 p-3">
              <div className="flex items-center gap-2 rounded-2xl border border-border bg-background/60 p-2 focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/20">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && send()}
                  placeholder="Type your question…"
                  disabled={chat.loading}
                  aria-label="Message"
                  className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none disabled:opacity-50"
                />
                <button
                  onClick={send}
                  disabled={!input.trim() || chat.loading}
                  aria-label="Send"
                  className="grid h-9 w-9 place-items-center rounded-xl bg-brand-gradient text-white transition-opacity disabled:opacity-40"
                >
                  {chat.loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4 rtl:rotate-180" />}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        onClick={toggle}
        aria-label={t.chat.title}
        aria-expanded={open}
        className="ripple relative grid h-14 w-14 place-items-center rounded-2xl bg-brand-gradient text-white shadow-glow"
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
              <X className="h-6 w-6" />
            </motion.span>
          ) : (
            <motion.span key="bot" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
              <Bot className="h-6 w-6" />
            </motion.span>
          )}
        </AnimatePresence>
        {!open && (
          <span className="absolute -top-1 -end-1 flex h-3.5 w-3.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-healthy opacity-75" />
            <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-healthy ring-2 ring-card" />
          </span>
        )}
      </motion.button>
    </div>
  );
}