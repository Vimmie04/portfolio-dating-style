import { Icon } from './icons.jsx';

/*
 * The one Mother First flow shown in the portfolio: asking a question between visits.
 * Rebuilt from the Figma frames "14 Ask · start", "15 Ask · a reviewed answer" and
 * "20 Sheet · Urgent help". Nothing else from the app is shown (it's becoming a real product).
 * Names and phone numbers other than 108 / 102 are the design's sample data.
 */

export const FONTS = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Newsreader:opsz,wght@6..72,500&display=swap';

export const QUESTION = 'Can I eat papaya?';

export function Mark({ size = 44 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none" aria-hidden="true">
      <path
        d="M3.385 40.898V20.026a5.641 5.641 0 1 1 11.282 0v2.82a7.333 7.333 0 1 0 14.666 0v-2.82a5.641 5.641 0 1 1 11.282 0v20.872"
        stroke="#26292B"
        strokeWidth="3.487"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="22" cy="7.051" r="5.077" fill="#B88C70" />
      <circle cx="22" cy="22.846" r="2.68" stroke="#4A7A7D" strokeWidth="1.333" />
    </svg>
  );
}

function StatusBar() {
  return (
    <div className="mfs-status" aria-hidden="true">
      <span>9:41</span>
      <span className="mfs-status__icons">
        <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" /><rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /></svg>
        <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor"><path d="M8 2.6c2.2 0 4.2.9 5.7 2.3l1.1-1.1A9.6 9.6 0 0 0 8 1C5.4 1 3 2 1.2 3.8l1.1 1.1A8 8 0 0 1 8 2.6Zm0 3.2c1.3 0 2.5.5 3.4 1.4l1.1-1.1A6.4 6.4 0 0 0 8 4.2c-1.8 0-3.4.7-4.5 1.9l1.1 1.1c.9-.9 2.1-1.4 3.4-1.4Zm0 3.2c-.5 0-1 .2-1.3.6L8 11l1.3-1.4c-.3-.4-.8-.6-1.3-.6Z" /></svg>
        <svg width="27" height="13" viewBox="0 0 27 13" fill="none"><rect x="0.5" y="0.5" width="22" height="12" rx="3.5" stroke="currentColor" opacity="0.4" /><rect x="2" y="2" width="19" height="9" rx="2" fill="currentColor" /><path d="M24.5 4.5v4c.8-.3 1.5-1.1 1.5-2s-.7-1.7-1.5-2Z" fill="currentColor" opacity="0.4" /></svg>
      </span>
    </div>
  );
}

function UrgentBanner({ nav }) {
  return (
    <button type="button" className="mfs-urgent" onClick={() => nav?.('urgent')}>
      <Icon name="siren" size={16} />
      <span>Bleeding, severe pain or baby moving less? Get urgent help</span>
      <Icon name="chevron-right" size={16} />
    </button>
  );
}

function Segmented({ nav }) {
  return (
    <div className="mfs-seg" role="tablist" aria-label="Ask">
      <button type="button" role="tab" aria-selected="true" className="is-on">
        Ask Mother First
      </button>
      <button type="button" role="tab" aria-selected="false" onClick={() => nav?.('nurse')}>
        Nurse Kavya
      </button>
    </div>
  );
}

function Chip({ children, onClick }) {
  return (
    <button type="button" className="mfs-chip" onClick={onClick}>
      <Icon name="circle-help" size={16} />
      <span>{children}</span>
    </button>
  );
}

const TABS = [
  ['house', 'Today'],
  ['clipboard-list', 'My plan'],
  ['sparkles', 'Ask'],
  ['book-open', 'Guide'],
  ['calendar-days', 'Visits'],
];

function TabBar({ nav }) {
  return (
    <nav className="mfs-tabs" aria-label="Main">
      {TABS.map(([icon, label]) => {
        const ask = label === 'Ask';
        return (
          <button key={label} type="button" className={`mfs-tab ${ask ? 'is-ask' : ''}`} aria-current={ask ? 'page' : undefined} onClick={() => !ask && nav?.('tab')}>
            <span className="mfs-tab__icon">
              <Icon name={icon} size={ask ? 22 : 22} />
            </span>
            {label}
          </button>
        );
      })}
    </nav>
  );
}

/** Question box + disclaimer + tab bar, pinned to the bottom like the app. */
function Composer({ value, ready, onField, onSend, nav }) {
  return (
    <div className="mfs-foot">
      <div className="mfs-composer">
        <button type="button" className={`mfs-composer__field ${value ? 'has-value' : ''}`} onClick={onField}>
          {value || 'Type or speak your question'}
          {value && !ready && <i className="mfs-caret" aria-hidden="true" />}
        </button>
        <button type="button" className="mfs-composer__mic" aria-label="Speak your question" onClick={() => nav?.('voice')}>
          <Icon name="mic" size={20} />
        </button>
        <button type="button" className={`mfs-composer__send ${ready ? 'is-ready' : ''}`} aria-label="Send" onClick={onSend}>
          <Icon name="arrow-up" size={20} />
        </button>
      </div>
      <p className="mfs-disclaimer">Answers are general information, not a diagnosis.</p>
      <TabBar nav={nav} />
    </div>
  );
}

const TRY = ['Is it normal to feel sick all day?', 'Why do I need the glucose test?', 'What does ‘Hb 10.6’ mean?', 'What foods should I avoid?', 'I missed my appointment. What should I do?', 'I feel anxious about the birth'];
const ALSO = TRY.slice(0, 3);

/** 14 · Ask, before a question. */
export function AskStart({ nav, draft = '', ready = false, onField, onSend }) {
  return (
    <div className="mf mfs">
      <StatusBar />
      <div className="mfs-scroll">
        <Segmented nav={nav} />
        <UrgentBanner nav={nav} />
        <div className="mfs-hello">
          <Mark />
          <h1 className="mfs-title">What’s on your mind?</h1>
          <p className="mfs-body mfs-body--soft">Ask about a symptom, a test, food, or something your doctor said. I explain in plain words — I don’t diagnose. For anything worrying, I’ll tell you who to call.</p>
        </div>
        <p className="mfs-label">Try asking</p>
        <div className="mfs-chips">
          {TRY.map((q) => (
            <Chip key={q} onClick={() => nav?.('other')}>
              {q}
            </Chip>
          ))}
        </div>
      </div>
      <Composer value={draft} ready={ready} onField={onField} onSend={onSend} nav={nav} />
    </div>
  );
}

/** 15 · A reviewed answer. */
export function AskAnswer({ nav, saved = false, onSave }) {
  return (
    <div className="mf mfs">
      <StatusBar />
      <div className="mfs-scroll">
        <Segmented nav={nav} />
        <UrgentBanner nav={nav} />
        <p className="mfs-bubble">{QUESTION}</p>
        <article className="mfs-answer">
          <span className="mfs-badge">
            <Icon name="shield-check" size={14} />
            Common in pregnancy
          </span>
          <h2 className="mfs-answer__title">Papaya, pineapple and ‘hot’ foods</h2>
          <p className="mfs-body">Raw or semi-ripe papaya is best avoided — it contains latex that can trigger contractions. Fully ripe papaya in normal amounts is generally considered fine; ask your doctor if your family is worried. Pineapple in normal food amounts is safe.</p>
          <p className="mfs-label">What can help</p>
          <ul className="mfs-dots">
            <li>There’s no good evidence that foods called ‘garam’ cause miscarriage.</li>
            <li>If elders and your doctor disagree, add it to your questions for the next visit.</li>
          </ul>
          <p className="mfs-source">Based on: Mother First guide, reviewed against MoHFW guidance</p>
          <div className="mfs-actions">
            <button type="button" className="mfs-act mfs-act--line" onClick={() => nav?.('listen')}>
              <Icon name="volume-2" size={16} />
              Listen
            </button>
            <button type="button" className="mfs-act" onClick={() => nav?.('nurse')}>
              <Icon name="stethoscope" size={16} />
              Ask a nurse
            </button>
            <button type="button" className={`mfs-act ${saved ? 'is-saved' : ''}`} aria-pressed={saved} onClick={onSave}>
              <Icon name={saved ? 'check' : 'circle-help'} size={16} />
              {saved ? 'Saved for your visit' : 'Save for my visit'}
            </button>
          </div>
        </article>
        <p className="mfs-label">You could also ask</p>
        <div className="mfs-chips">
          {ALSO.map((q) => (
            <Chip key={q} onClick={() => nav?.('other')}>
              {q}
            </Chip>
          ))}
        </div>
      </div>
      <Composer value="" onField={() => nav?.('other')} onSend={() => nav?.('other')} nav={nav} />
    </div>
  );
}

const SIGNS = ['Bleeding from the vagina', 'Fluid leaking, or your waters breaking', 'Severe headache or blurred vision', 'Fits, or fainting', 'Your baby moving less than usual', 'High fever or severe belly pain', 'Sudden swelling of face or hands, or trouble breathing'];
const CONTACTS = [
  { icon: 'ambulance', name: 'Ambulance', number: '108', note: 'Emergency, free, 24 hours', urgent: true },
  { icon: 'stethoscope', name: 'Dr. Meera Rao', number: '+91 80 4000 2626', note: 'Rao Women’s Clinic' },
  { icon: 'phone', name: 'Free transport to hospital', number: '102', note: 'For pregnant women, in many states' },
];

/** 20 · Urgent help, a sheet over whatever she was looking at. */
export function UrgentSheet({ nav, onClose }) {
  return (
    <div className="mf mfs-sheet-wrap">
      <button type="button" className="mfs-scrim" aria-label="Close urgent help" onClick={onClose} />
      <section className="mfs-sheet" role="dialog" aria-modal="true" aria-labelledby="mf-urgent-title">
        <span className="mfs-sheet__handle" aria-hidden="true" />
        <div className="mfs-sheet__head">
          <div>
            <p className="mfs-label">Don’t wait for your appointment</p>
            <h2 id="mf-urgent-title" className="mfs-title">
              Urgent help
            </h2>
          </div>
          <button type="button" className="mfs-close" aria-label="Close" onClick={onClose}>
            <Icon name="x" size={20} />
          </button>
        </div>
        <p className="mfs-body mfs-body--soft">If you have any of these, go to the nearest hospital now or call an ambulance.</p>
        <ul className="mfs-signs">
          {SIGNS.map((s) => (
            <li key={s}>
              <Icon name="siren" size={18} />
              {s}
            </li>
          ))}
        </ul>
        <ul className="mfs-contacts">
          {CONTACTS.map((c) => (
            <li key={c.name}>
              <span className={`mfs-contacts__icon ${c.urgent ? 'is-urgent' : ''}`}>
                <Icon name={c.icon} size={20} />
              </span>
              <span className="mfs-contacts__text">
                <b>{c.name}</b>
                <b>{c.number}</b>
                <small>{c.note}</small>
              </span>
              <button type="button" className={`mfs-call ${c.urgent ? 'is-urgent' : ''}`} onClick={() => nav?.('call')}>
                <Icon name="phone" size={16} />
                Call
              </button>
              <button type="button" className="mfs-copy" aria-label={`Copy ${c.number}`} onClick={() => nav?.('copy')}>
                <Icon name="copy" size={18} />
              </button>
            </li>
          ))}
        </ul>
        <p className="mfs-note">Ask someone to go with you, and take your MCP card or pregnancy file.</p>
      </section>
    </div>
  );
}
