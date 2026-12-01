import PhoneMockup from '../../case-study/PhoneMockup.jsx';
import { AskAnswer, AskStart, FONTS, QUESTION, UrgentSheet } from '../../../case-studies/mother-first/screens.jsx';
import '../../../case-studies/mother-first/mf-screens.css';
import { previousScreen, useCoverLoop, useFontSheet } from './useCoverLoop.js';
import './covers.css';

/*
 * Mother First's one public flow, on loop (~9 s): Ask → the question types in → send →
 * a reviewed answer → urgent help rises from the red bar → back to Ask.
 * Only this flow is shown anywhere in the portfolio (it's becoming a real product).
 * Tap points are the buttons' centres in the screen's 390 × 844 space.
 */
const STEPS = [
  { ms: 1200, screen: 'ask' },
  { ms: 450, screen: 'ask', tap: [150, 654] },
  { ms: 1300, screen: 'typed' },
  { ms: 450, screen: 'typed', tap: [348, 654] },
  { ms: 2600, screen: 'answer' },
  { ms: 450, screen: 'answer', tap: [195, 134] },
  { ms: 2300, screen: 'urgent' },
  { ms: 600, screen: 'ask' },
];
const STILL = 4; // reduced motion: the answer

// [id, how it arrives, screen]
const LAYERS = [
  ['ask', 'fade', () => <AskStart />],
  ['typed', 'fade', () => <AskStart draft={QUESTION} ready />],
  ['answer', 'push', () => <AskAnswer />],
  [
    'urgent',
    'fade',
    () => (
      <>
        <AskAnswer />
        <UrgentSheet />
      </>
    ),
  ],
];

export default function MotherFirstCover() {
  useFontSheet(FONTS);
  const { ref, index, step: s, reduced } = useCoverLoop(STEPS, STILL);
  const prev = reduced ? null : previousScreen(STEPS, index);
  const layer = (id, enter) => `cover__layer cover__layer--${enter}${s.screen === id ? ' is-on' : ''}${prev === id ? ' is-prev' : ''}`;

  return (
    <div ref={ref} className="preview__sketch cover cover--mf" aria-hidden="true">
      <span className="cover__disc" />
      <div className="cover__phone cover__phone--solo">
        <PhoneMockup width="100%" tone="titanium">
          <div className="cover__flow">
            {LAYERS.map(([id, enter, render]) => (
              <div key={id} className={layer(id, enter)} data-id={id}>
                {render()}
              </div>
            ))}
            {s.tap && <span key={index} className="cover__tap" style={{ left: s.tap[0], top: s.tap[1] }} />}
          </div>
        </PhoneMockup>
      </div>
    </div>
  );
}
