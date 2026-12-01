import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import PhoneMockup from '../../components/case-study/PhoneMockup.jsx';
import { useToast } from '../../components/toast/Toast.jsx';
import { AskAnswer, AskStart, QUESTION, UrgentSheet } from './screens.jsx';

/* The only flow from Mother First shown in the portfolio: asking a question between visits. */
const STEPS = [
  { id: 'ask', title: 'Ask', caption: 'Help between visits, in plain words. It explains; it never diagnoses, and anything worrying is routed to the right person.' },
  { id: 'answer', title: 'A reviewed answer', caption: 'A clear answer, what can help, and what it’s based on. Family beliefs are met with evidence, not judgement.' },
  { id: 'urgent', title: 'Urgent help', caption: 'Danger signs come first and stay one tap away from any answer, with the ambulance at the top.' },
];

const TOASTS = {
  other: `In this prototype, ask “${QUESTION}”.`,
  nurse: 'Chatting with a nurse isn’t part of this prototype.',
  tab: 'This prototype shows one flow: asking a question.',
  voice: 'Voice questions work in the app. Here, tap the question box.',
  listen: 'In the app, Listen reads the answer aloud.',
  call: 'In the app, this calls the number straight away.',
  copy: 'In the app, this copies the number.',
};

function TapIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10l4.6.9a2 2 0 0 1 1.6 2.2l-.6 4.6A3 3 0 0 1 14.6 20H11a3 3 0 0 1-2.4-1.2L5.5 14.6a1.5 1.5 0 0 1 2.2-2L9 14" />
      <path d="M6 4.5a5 5 0 0 1 9 0" />
    </svg>
  );
}

const variants = {
  enter: (d) => ({ x: d > 0 ? '100%' : '-28%', zIndex: d > 0 ? 2 : 1 }),
  center: { x: '0%', transitionEnd: { zIndex: 1 } },
  exit: (d) => ({ x: d > 0 ? '-28%' : '100%', zIndex: d > 0 ? 1 : 2 }),
};

export default function Prototype() {
  const toast = useToast();
  const reduce = useReducedMotion();
  const [screen, setScreen] = useState('ask');
  const [dir, setDir] = useState(1);
  const [sheet, setSheet] = useState(false);
  const [draft, setDraft] = useState('');
  const [saved, setSaved] = useState(false);
  const [seen, setSeen] = useState(['ask']);
  const typing = useRef(null);

  useEffect(() => () => clearInterval(typing.current), []);

  const mark = (id) => setSeen((s) => (s.includes(id) ? s : [...s, id]));

  // Tap the question box: the question types itself in, then Send lights up.
  const type = () => {
    if (draft) return;
    if (reduce) {
      setDraft(QUESTION);
      return;
    }
    let i = 0;
    clearInterval(typing.current);
    typing.current = setInterval(() => {
      i += 1;
      setDraft(QUESTION.slice(0, i));
      if (i >= QUESTION.length) clearInterval(typing.current);
    }, 45);
  };
  const ready = draft === QUESTION;

  const send = () => {
    if (!ready) {
      toast('Tap the question box first.');
      return;
    }
    setDir(1);
    setScreen('answer');
    mark('answer');
  };

  const nav = (id) => {
    if (id === 'urgent') {
      setSheet(true);
      mark('urgent');
      return;
    }
    toast(TOASTS[id] || TOASTS.tab);
  };

  const jump = (id) => {
    if (id === 'urgent') {
      if (screen === 'ask') setScreen('answer');
      setSheet(true);
      mark('answer');
      mark('urgent');
      return;
    }
    setSheet(false);
    if (id === screen) return;
    setDir(id === 'answer' ? 1 : -1);
    if (id === 'answer') setDraft(QUESTION);
    setScreen(id);
    mark(id);
  };

  const restart = () => {
    clearInterval(typing.current);
    setSheet(false);
    setDraft('');
    setSaved(false);
    setDir(-1);
    setScreen('ask');
    setSeen(['ask']);
  };

  const current = sheet ? 'urgent' : screen;
  const step = STEPS.find((s) => s.id === current);
  const n = STEPS.indexOf(step) + 1;
  const hint = {
    ask: ready ? 'Tap the send arrow.' : 'Tap the question box to ask “Can I eat papaya?”.',
    answer: saved ? 'Now open urgent help, the red bar at the top.' : 'Try “Save for my visit”, then the red urgent-help bar.',
    urgent: 'Close the sheet to go back. That’s the whole flow.',
  }[current];

  return (
    <div className="cs-proto mfp-proto">
      <div className="cs-proto__panel cs-proto__head">
        <div className="cs-proto__now" aria-live="polite">
          <p className="cs-mini">
            Screen {n} of {STEPS.length}
          </p>
          <p className="cs-proto__screen-title">{step.title}</p>
          <p className="cs-proto__caption">{step.caption}</p>
          <p className="cs-proto__hint">
            <TapIcon />
            {hint}
          </p>
        </div>
      </div>

      <div className="cs-proto__device" aria-label="Mother First prototype: asking a question" role="group">
        <PhoneMockup width="100%" interactive tone="titanium">
          <AnimatePresence initial={false} custom={dir}>
            <motion.div
              key={screen}
              className="cs-proto__screen"
              custom={dir}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: reduce ? 0 : 0.42, ease: [0.32, 0.72, 0, 1] }}
            >
              {screen === 'ask' ? (
                <AskStart nav={nav} draft={draft} ready={ready} onField={type} onSend={send} />
              ) : (
                <AskAnswer nav={nav} saved={saved} onSave={() => setSaved((s) => !s)} />
              )}
            </motion.div>
          </AnimatePresence>
          <AnimatePresence>
            {sheet && (
              <motion.div
                key="sheet"
                className="mfp-sheet-layer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduce ? 0 : 0.25 }}
              >
                <motion.div
                  className="mfp-sheet-slide"
                  initial={{ y: reduce ? 0 : '100%' }}
                  animate={{ y: 0 }}
                  exit={{ y: reduce ? 0 : '100%' }}
                  transition={{ duration: reduce ? 0 : 0.42, ease: [0.32, 0.72, 0, 1] }}
                >
                  <UrgentSheet nav={nav} onClose={() => setSheet(false)} />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </PhoneMockup>
      </div>

      <div className="cs-proto__panel cs-proto__nav">
        <div>
          <p className="cs-mini" style={{ marginBottom: 10, color: 'var(--on-ink-muted)' }}>
            Jump to
          </p>
          <ol className="cs-proto__steps">
            {STEPS.map((s, i) => (
              <li key={s.id}>
                <button type="button" className={`${current === s.id ? 'is-current' : ''} ${seen.includes(s.id) ? 'is-seen' : ''}`} aria-current={current === s.id ? 'step' : undefined} onClick={() => jump(s.id)}>
                  <span className="cs-mini">{i + 1}</span>
                  {s.title}
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div className="cs-proto__foot">
          <button type="button" className="cs-proto__restart" onClick={restart}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M2.5 8a5.5 5.5 0 1 0 1.7-4M2.5 2.5V6H6" />
            </svg>
            Restart
          </button>
        </div>
      </div>
    </div>
  );
}
