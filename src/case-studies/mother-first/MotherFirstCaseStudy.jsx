import { Link } from 'react-router-dom';
import { ArrowRightIcon, ArrowUpRightIcon } from '../../components/icons.jsx';
import LikeButton from '../../components/likes/LikeButton.jsx';
import PhoneMockup from '../../components/case-study/PhoneMockup.jsx';
import { ContentsRail, CsSection, useDocumentTitle, useStylesheet } from '../../components/case-study/CaseStudyKit.jsx';
import { motherFirst as c } from './content.js';
import { AskAnswer, FONTS, Mark } from './screens.jsx';
import Prototype from './Prototype.jsx';
import symptoms from './assets/object-symptoms-woman.png';
import guided from './assets/segment-guided.png';
import over from './assets/segment-over-informed.png';
import unseen from './assets/segment-unseen.png';
import stretched from './assets/segment-stretched.png';
import plate from './assets/object-plate.png';
import tablets from './assets/object-tablets.png';
import tube from './assets/object-blood-tube.png';
import ecosystem from './assets/ecosystem-woman-at-centre.png';
import thread from './assets/broken-thread.png';
import betweenVisits from './assets/concept-between-visits.png';
import closing from './assets/closing-mother-and-baby.png';
import './mf-screens.css';
import './mf-page.css';

// Illustrations from Vimla's Figma presentation (the ILLUSTRATIONS set)
const ART = { guided, over, unseen, stretched, plate, tablets, tube, symptoms };
const HINDI_FONTS = 'https://fonts.googleapis.com/css2?family=Tiro+Devanagari+Hindi&family=Mukta:wght@400;600&display=swap';

/* ── Hero ─────────────────────────────────────────────────── */
function Hero() {
  return (
    <header className="cs-hero container">
      <Link className="cs-back" to="/#work">
        <ArrowRightIcon width={16} height={16} />
        All work
      </Link>

      <div className="cs-folder">
        <div className="cs-folder__tab" aria-hidden="true">
          <span>PROJECT 04</span>
          <span>motherfirst.fig</span>
        </div>
        <div className="cs-folder__body">
          <div className="cs-hero__info">
            <p className="mfp-logo">
              <Mark size={34} />
              <span>
                Mother<em>,</em> First
              </span>
            </p>
            <div className="cs-hero__meta">
              <p className="cs-mini">{c.kind}</p>
              <span className="mfp-status">{c.readTime}</span>
            </div>
            <h1 className="cs-hero__title">{c.title}</h1>
            <p className="cs-hero__sub">{c.subtitle}</p>
            <dl className="cs-facts">
              {c.facts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <div className="cs-hero__actions">
              <LikeButton id="project:mother-first" label="Mother First" likeLabel="Mother First" kind="project" />
              <a className="cs-cta cs-cta--down" href="#prototype" data-cursor="open">
                Try the flow
                <ArrowRightIcon width={16} height={16} />
              </a>
              <a className="text-link" href={c.behance} target="_blank" rel="noopener noreferrer">
                View on Behance
                <ArrowUpRightIcon width={14} height={14} />
              </a>
            </div>
          </div>

          <div className="cs-hero__visual mfp-hero">
            <span className="mfp-hero__disc" aria-hidden="true" />
            <div className="mfp-hero__phone">
              <PhoneMockup width="100%" tone="titanium" label="Mother First answering “Can I eat papaya?”">
                <AskAnswer />
              </PhoneMockup>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

/* ── 01 The gap ───────────────────────────────────────────── */
function Gap() {
  const g = c.gap;
  return (
    <CsSection id="gap" index="01" label="The gap" title={g.title} lede={g.lede}>
      <div className="cs-card mfp-gap">
        <div className="mfp-gap__row" role="img" aria-label="A 280-day pregnancy with four scheduled check-ups.">
          <span className="mfp-gap__end">Day 1</span>
          <div className="mfp-gap__track">
            {[1, 2, 3, 4].map((v) => (
              <span key={v} className="mfp-gap__visit" style={{ left: `${v * 20}%` }}>
                <i />
                Visit {v}
              </span>
            ))}
          </div>
          <span className="mfp-gap__end">Day 280</span>
        </div>
        <ul className="mfp-gap__between">
          {g.between.map(([label, key]) => (
            <li key={label}>
              <span className="mfp-gap__art">
                <img src={ART[key]} alt="" loading="lazy" />
              </span>
              {label}
            </li>
          ))}
        </ul>
        <p className="mfp-gap__note">{g.note}</p>
      </div>

      <div className="mfp-stats">
        {g.stats.map((s) => (
          <article key={s.value} className="cs-card cs-stat">
            <p className="cs-stat__value">{s.value}</p>
            <p className="cs-stat__text">{s.text}</p>
            <p className="cs-mini cs-stat__src">Source: {g.statSource}</p>
          </article>
        ))}
        <article className="cs-card mfp-pull">
          <p>{g.pull}</p>
        </article>
      </div>
    </CsSection>
  );
}

/* ── 02 What I learned ────────────────────────────────────── */
function Research() {
  const r = c.research;
  return (
    <CsSection id="research" index="02" label="What I learned" title={r.title} lede={r.lede}>
      <div className="mfp-methods">
        {r.methods.map((m, i) => (
          <article key={m.title} className="cs-card mfp-method">
            <span className="cs-mini">0{i + 1}</span>
            <h3 className="cs-h3">{m.title}</h3>
            <p className="cs-p">{m.text}</p>
          </article>
        ))}
      </div>
      <div className="mfp-quotes">
        {r.quotes.map((q) => (
          <figure key={q.who} className="mfp-quote">
            <blockquote>“{q.text}”</blockquote>
            <figcaption className="cs-mini">— {q.who}</figcaption>
          </figure>
        ))}
      </div>
    </CsSection>
  );
}

/* ── 03 The system ────────────────────────────────────────── */
function System() {
  const s = c.system;
  return (
    <CsSection id="system" index="03" label="The system" title={s.title}>
      <div className="mfp-system">
        <img className="mfp-system__art" src={ecosystem} alt="A pregnant woman at the centre of her care." loading="lazy" width="200" height="200" />
        <ol className="mfp-points">
          {s.points.map((p, i) => (
            <li key={p.title} className="cs-card">
              <span className="mfp-points__n">0{i + 1}</span>
              <h3 className="cs-h3">{p.title}</h3>
              <p className="cs-p">{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
      <img className="mfp-thread" src={thread} alt="" loading="lazy" />
    </CsSection>
  );
}

/* ── 04 Who it's for ──────────────────────────────────────── */
function Users() {
  const u = c.users;
  return (
    <CsSection id="users" index="04" label="Who it’s for" title={u.title} lede={u.lede}>
      <ul className="mfp-segments">
        {u.segments.map(([name, text, key]) => (
          <li key={name} className="cs-card">
            <img src={ART[key]} alt="" loading="lazy" />
            <b>{name}</b>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </CsSection>
  );
}

/* ── 05 The question ──────────────────────────────────────── */
function Question() {
  return (
    <CsSection id="question" index="05" label="The question" title="Problem statement">
      <blockquote className="mfp-hmw">{c.question}</blockquote>
    </CsSection>
  );
}

/* ── 06 The idea ──────────────────────────────────────────── */
function Idea() {
  const i = c.idea;
  return (
    <CsSection id="idea" index="06" label="The idea" title={i.title} lede={i.tagline}>
      <div className="cs-card mfp-idea">
        <img className="mfp-idea__art" src={betweenVisits} alt="" loading="lazy" width="294" height="294" />
        <div>
          <p className="mfp-idea__principle">
            <Mark size={40} />
            {i.principle}
          </p>
          <p className="cs-p mfp-idea__channels">{i.channels}</p>
        </div>
      </div>
    </CsSection>
  );
}

/* ── 08 Design system ─────────────────────────────────────── */
function DesignSystem() {
  const d = c.system2;
  return (
    <CsSection id="design-system" index="08" label="Design system" title={d.title} lede={d.lede}>
      <div className="mfp-roles">
        {d.roles.map((r) => (
          <article key={r.name} className="cs-card mfp-role">
            <span className="mfp-role__chips" aria-hidden="true">
              {r.colors.map((col) => (
                <i key={col} style={{ background: col }} />
              ))}
            </span>
            <h3 className="cs-h3">{r.name}</h3>
            <p className="cs-p">{r.text}</p>
            <p className="cs-mini">{r.colors.join(' · ')}</p>
          </article>
        ))}
      </div>

      <ul className="mfp-neutrals" aria-label="Neutral colours">
        {d.neutrals.map(([name, hex]) => (
          <li key={hex}>
            <i style={{ background: hex }} />
            <b>{name}</b>
            <span className="cs-mini">{hex}</span>
          </li>
        ))}
      </ul>

      <div className="cs-card mfp-type">
        <p className="cs-p mfp-type__note">{d.typeNote}</p>
        <ul>
          {d.type.map((t) => (
            <li key={t.family}>
              <span className="mfp-type__meta">
                <b>{t.family}</b>
                <span className="cs-mini">{t.role}</span>
              </span>
              <span className={`mfp-type__sample ${t.className}`} lang={t.lang}>
                {t.sample}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mfp-basics">
        {d.basics.map((b) => (
          <article key={b.name} className="cs-card">
            <h3 className="cs-h3">{b.name}</h3>
            <p className="cs-p">{b.text}</p>
          </article>
        ))}
      </div>
      <p className="cs-p mfp-bilingual">{d.bilingual}</p>
    </CsSection>
  );
}

/* ── 09 Full project ──────────────────────────────────────── */
function Explore() {
  const e = c.explore;
  return (
    <CsSection id="explore" index="09" label="Full project" title={e.title}>
      <div className="cs-card mfp-explore">
        <div>
          <p className="cs-p">{e.text}</p>
          <a className="cs-cta" href={c.behance} target="_blank" rel="noopener noreferrer" data-cursor="open">
            {e.cta}
            <ArrowUpRightIcon width={16} height={16} />
          </a>
        </div>
        <img src={closing} alt="A pregnant woman and a new mother holding her baby." loading="lazy" width="314" height="365" />
      </div>
    </CsSection>
  );
}

export default function MotherFirstCaseStudy() {
  useStylesheet(FONTS);
  useStylesheet(HINDI_FONTS);
  useDocumentTitle(c.pageTitle);

  return (
    <>
      <Hero />

      <div className="cs-layout container">
        <ContentsRail sections={c.sections} />
        <div className="cs-content">
          <Gap />
          <Research />
          <System />
          <Users />
          <Question />
          <Idea />

          <CsSection id="prototype" index="07" label="One flow" title={c.prototype.title} lede={c.prototype.lede}>
            <Prototype />
            <div className="mfp-decisions">
              {c.prototype.decisions.map((d) => (
                <article key={d.title} className="cs-card">
                  <h3 className="cs-h3">{d.title}</h3>
                  <p className="cs-p">{d.text}</p>
                </article>
              ))}
            </div>
          </CsSection>

          <DesignSystem />
          <Explore />

          <Link className="cs-next" to={c.nextProfile.to} data-cursor="open" data-cursor-label="NEXT FILE">
            <div>
              <p className="cs-mini">{c.nextProfile.label}</p>
              <p className="cs-next__title">{c.nextProfile.title}</p>
              <p className="cs-next__text">{c.nextProfile.text}</p>
            </div>
            <span className="cs-next__arrow" aria-hidden="true">
              <ArrowRightIcon width={26} height={26} />
            </span>
          </Link>
          <div className="cs-backlink">
            <Link className="text-link" to="/#work">
              Back to all work
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
