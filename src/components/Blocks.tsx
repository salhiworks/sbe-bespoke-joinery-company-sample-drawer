import { useState, type ReactNode } from 'react';
import { currencyExponent, formatMoney, type Business, type ProjectImage, type ProjectSummary, type Service } from '@profitstudio/service-business-engine';
import { useHref, useMounted, useSite } from '../site/context';
import { coverImage, imagePairs, list, monthLabel, paragraphs, roman, text } from '../site/model';
import type { PhotoId } from '../site/photos.generated';
import { BundledPicture, MediaPicture } from './Picture';

/** The bundled photograph for each of the seven default services (used until the owner uploads one). */
export const SERVICE_PHOTOS: Record<string, PhotoId> = {
  'bespoke-kitchens': 'kitchen',
  'alcove-units': 'alcove',
  'wardrobes-and-dressing-rooms': 'dressing',
  'libraries-and-studies': 'library',
  'window-seats-and-understairs': 'window-seat',
  'larders-and-utility': 'larder',
  'freestanding-furniture': 'armoire',
};

export function ServiceImage({ service, sizes, priority, className }: { service: Service; sizes: string; priority?: boolean; className?: string }) {
  if (service.image) return <MediaPicture image={service.image} sizes={sizes} priority={priority} className={className} />;
  const bundled = SERVICE_PHOTOS[service.slug];
  return bundled ? <BundledPicture id={bundled} sizes={sizes} priority={priority} className={className} /> : <div className={`${className ?? ''} picture-blank`} aria-hidden="true" />;
}

/** "From £450", or null without a price or a currency. */
export function priceOf(service: Service, business: Business): string | null {
  if (service.startingPriceMinor === null || !business.currency) return null;
  const major = service.startingPriceMinor / 10 ** currencyExponent(business.currency);
  const label = Number.isInteger(major)
    ? new Intl.NumberFormat(business.locale || 'en-GB', { style: 'currency', currency: business.currency, maximumFractionDigits: 0 }).format(major)
    : formatMoney(service.startingPriceMinor, business.currency, business.locale);
  return `From ${label}`;
}

/** A turned knob, drawn. */
export function Knob({ className = '' }: { className?: string }) {
  return <span className={`knob ${className}`.trim()} aria-hidden="true" />;
}

/** A service as a glazed door in the dresser's upper tier, or a base cupboard in the lower. */
function ServiceUnit({ service, index, tier, headingLevel }: { service: Service; index: number; tier: 'upper' | 'lower'; headingLevel: 2 | 3 }) {
  const { data } = useSite();
  const href = useHref();
  const price = priceOf(service, data.business);
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <li className={`unit unit--${tier}`}>
      <a href={href(`/services/${service.slug}/`)} className="unit-link">
        <span className="unit-glass">
          <ServiceImage service={service} sizes={tier === 'upper' ? '(min-width: 75em) 300px, (min-width: 40em) 45vw, 100vw' : '(min-width: 75em) 200px, (min-width: 40em) 30vw, 40vw'} className="unit-image" />
        </span>
        <span className="unit-body">
          <span className="unit-no" aria-hidden="true">
            No. {roman(index + 1)}
          </span>
          <Heading className="unit-name">{service.name}</Heading>
          {service.summary ? <span className="unit-summary">{service.summary}</span> : null}
          <span className="unit-price">{price ?? service.priceNote ?? 'Quoted after a visit'}</span>
        </span>
        <Knob className="unit-knob" />
      </a>
    </li>
  );
}

/**
 * The services as a dresser: tall glazed doors in the upper tier (the first
 * four), base cupboards below a worktop for the rest. Any number works.
 */
export function ServiceDresser({ services, headingLevel = 3, startAt = 0 }: { services: Service[]; headingLevel?: 2 | 3; startAt?: number }) {
  if (!services.length) return <p className="empty">Services will appear here once they are published.</p>;
  const upper = services.slice(0, 4);
  const lower = services.slice(4);
  return (
    <div className="dresser">
      <ul className={`dresser-tier dresser-tier--upper dresser-tier--n${upper.length}`}>
        {upper.map((s, i) => (
          <ServiceUnit key={s.slug} service={s} index={startAt + i} tier="upper" headingLevel={headingLevel} />
        ))}
      </ul>
      {lower.length ? (
        <>
          <div className="dresser-worktop" aria-hidden="true" />
          <ul className={`dresser-tier dresser-tier--lower dresser-tier--n${lower.length}`}>
            {lower.map((s, i) => (
              <ServiceUnit key={s.slug} service={s} index={startAt + 4 + i} tier="lower" headingLevel={headingLevel} />
            ))}
          </ul>
        </>
      ) : null}
    </div>
  );
}

export function ProjectMeta({ project }: { project: ProjectSummary }) {
  const { data } = useSite();
  const month = monthLabel(project.completedMonth, data.business.locale);
  const parts = [project.place, month].filter(Boolean);
  return parts.length ? <p className="meta">{parts.join(' · ')}</p> : null;
}

/** A project as a catalogue card: the photograph, then a label in its brass holder. */
export function ProjectCard({ project, sizes, large = false, headingLevel = 3 }: { project: ProjectSummary; sizes: string; large?: boolean; headingLevel?: 2 | 3 }) {
  const { data } = useSite();
  const href = useHref();
  const cover = coverImage(project);
  const hasPair = imagePairs(project.images).pairs.length > 0;
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <article className={`card${large ? ' card--large' : ''}`}>
      <a href={href(`/projects/${project.slug}/`)} className="card-link">
        <span className="card-image">
          {cover ? <MediaPicture image={cover} sizes={sizes} alt="" /> : <span className="picture-blank" aria-hidden="true" />}
          <span className="card-tags" aria-hidden="true">
            {hasPair ? <span className="tag">Before / after</span> : null}
            {data.mode !== 'live' ? <span className="tag tag--quiet">Example</span> : null}
          </span>
        </span>
        <span className="card-holder">
          <Heading className="card-title">{project.title}</Heading>
        </span>
      </a>
      <ProjectMeta project={project} />
      {project.services.length ? <p className="card-services">{project.services.map((s) => s.name).join(' · ')}</p> : null}
    </article>
  );
}

/**
 * Before and after, side by side as built. Once the page is interactive it
 * becomes one frame with a slider (a native range input: keyboard and
 * screen reader friendly).
 */
export function BeforeAfter({ before, after, sizes }: { before: ProjectImage; after: ProjectImage; sizes: string }) {
  const mounted = useMounted();
  const [split, setSplit] = useState(50);
  if (!mounted) {
    return (
      <div className="before-after before-after--static">
        <figure>
          <MediaPicture image={before} sizes={sizes} />
          <figcaption>Before</figcaption>
        </figure>
        <figure>
          <MediaPicture image={after} sizes={sizes} />
          <figcaption>After</figcaption>
        </figure>
      </div>
    );
  }
  return (
    <figure className="before-after before-after--slider" style={{ ['--split' as string]: `${split}%` }}>
      <div className="before-after-frame">
        <MediaPicture image={after} sizes={sizes} className="before-after-after" />
        <MediaPicture image={before} sizes={sizes} className="before-after-before" />
        <span className="before-after-label before-after-label--before" aria-hidden="true">
          Before
        </span>
        <span className="before-after-label before-after-label--after" aria-hidden="true">
          After
        </span>
        <span className="before-after-handle" aria-hidden="true" />
      </div>
      <label className="before-after-control">
        <span className="visually-hidden">Compare before and after: percentage of the before photo shown</span>
        <input type="range" min={0} max={100} step={1} value={split} onChange={(e) => setSplit(Number(e.target.value))} aria-valuetext={`${split}% before, ${100 - split}% after`} />
      </label>
      <figcaption className="visually-hidden">
        Before: {before.alt}. After: {after.alt}.
      </figcaption>
    </figure>
  );
}

/** The process as a graduated chest of drawers: each step a deeper drawer than the last. */
export function Process() {
  const { data } = useSite();
  const steps = list<{ title?: string; body?: string }>(data.values, 'process.steps').filter((s) => (s.title ?? '').trim());
  if (!steps.length) return null;
  return (
    <section className="section process" aria-labelledby="process-title">
      <div className="process-head">
        <p className="kicker">How a piece is made</p>
        <h2 id="process-title" className="section-title">
          {text(data.values, 'process.title') || 'From a brief to the last screw'}
        </h2>
        <p className="process-note">Nothing is cut until you have agreed the drawings and the quotation.</p>
      </div>
      <ol className="chest">
        {steps.map((s, i) => (
          <li key={i} className={`chest-drawer chest-drawer--${i + 1}`}>
            <span className="chest-no" aria-hidden="true">
              {roman(i + 1)}
            </span>
            <span className="chest-text">
              <h3>{s.title}</h3>
              {s.body ? <p>{s.body}</p> : null}
            </span>
            <Knob className="chest-knob" />
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Faq({ headingId = 'faq-title' }: { headingId?: string }) {
  const { data } = useSite();
  const items = list<{ question?: string; answer?: string }>(data.values, 'faq.items').filter((q) => (q.question ?? '').trim());
  if (!items.length) return null;
  return (
    <section className="section faq" aria-labelledby={headingId}>
      <div className="section-head">
        <h2 id={headingId} className="section-title">
          {text(data.values, 'faq.title') || 'Questions'}
        </h2>
      </div>
      <div className="faq-list">
        {items.map((q, i) => (
          <details key={i} className="faq-item">
            <summary>{q.question}</summary>
            {paragraphs(q.answer ?? '').map((p, j) => (
              <p key={j}>{p}</p>
            ))}
          </details>
        ))}
      </div>
    </section>
  );
}

export function ClosingBand({ title, body, service }: { title?: string; body?: string; service?: string }) {
  const { data } = useSite();
  const href = useHref();
  const heading = title ?? text(data.values, 'home.closingTitle');
  const lede = body ?? text(data.values, 'home.closingBody');
  return (
    <section className="closing" aria-labelledby="closing-title">
      <div className="closing-inner">
        <h2 id="closing-title" className="display closing-title">
          {heading || 'Tell us about the room.'}
        </h2>
        <div className="closing-side">
          {lede ? <p>{lede}</p> : null}
          <a className="button button--oak button--large" href={href(service ? `/quote/?service=${encodeURIComponent(service)}` : '/quote/')}>
            {text(data.values, 'home.primaryCta') || 'Start a brief'}
          </a>
        </div>
      </div>
    </section>
  );
}

export function PageHead({ eyebrow, title, intro, children }: { eyebrow?: ReactNode; title: ReactNode; intro?: string; children?: ReactNode }) {
  return (
    <header className="page-head">
      {eyebrow ? <div className="kicker">{eyebrow}</div> : null}
      <h1 className="display page-title">{title}</h1>
      {intro ? <p className="page-intro">{intro}</p> : null}
      {children}
    </header>
  );
}
