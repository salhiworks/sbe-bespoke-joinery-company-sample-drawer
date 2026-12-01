// The hero is a cabinet front: a tall door (the photograph, with its handle), a
// wide panel holding the headline, three drawer fronts that open the main
// kinds of work, and a long drawer below — the Sample Drawer. Every panel sits
// in the same 6 px shadow gap over a bog-oak carcass.
import { useHref, useSite } from '../site/context';
import { flag, image, list, text } from '../site/model';
import { BundledPicture, MediaPicture } from './Picture';

export function Hero() {
  const { data } = useSite();
  const href = useHref();
  const v = data.values;
  const own = image(v, 'home.heroImage');
  const drawers = list<{ title?: string; note?: string; link?: string }>(v, 'home.drawers').filter((d) => (d.title ?? '').trim());
  const samples = flag(v, 'samples.show');
  const cta = text(v, 'home.primaryCta') || 'Start a brief';
  const link = (to: string | undefined) => (!to ? href('/services/') : to.startsWith('#') ? to : href(to));
  return (
    <section className="front" aria-labelledby="hero-title">
      <div className={`front-carcass${drawers.length ? '' : ' front-carcass--no-drawers'}${samples ? '' : ' front-carcass--no-samples'}`}>
        <div className="front-door">
          {own ? (
            <MediaPicture image={own} sizes="(min-width: 75em) 520px, (min-width: 48em) 40vw, 100vw" priority className="front-photo" />
          ) : (
            <BundledPicture id="saw" sizes="(min-width: 75em) 520px, (min-width: 48em) 40vw, 100vw" priority className="front-photo" />
          )}
          <span className="front-handle" aria-hidden="true" />
          {data.mode !== 'live' && !own ? <span className="tag tag--photo">Demonstration photograph</span> : null}
        </div>
        <div className="front-panel">
          {text(v, 'home.eyebrow') ? <p className="kicker">{text(v, 'home.eyebrow')}</p> : null}
          <h1 id="hero-title" className="display front-title">
            {text(v, 'home.headline')}
          </h1>
          {text(v, 'home.intro') ? <p className="front-intro">{text(v, 'home.intro')}</p> : null}
          <p className="front-actions">
            <a className="button button--accent button--large" href={href('/quote/')}>
              {cta}
            </a>
            {samples ? (
              <a className="link-arrow" href="#samples">
                Open the sample drawer
              </a>
            ) : null}
          </p>
        </div>
        {drawers.length ? (
          <ul className={`front-drawers front-drawers--${drawers.length}`}>
            {drawers.map((d, i) => (
              <li key={i}>
                <a className="drawer-front" href={link(d.link)}>
                  <span className="drawer-pull" aria-hidden="true" />
                  <span className="drawer-title">{d.title}</span>
                  {d.note ? <span className="drawer-note">{d.note}</span> : null}
                </a>
              </li>
            ))}
          </ul>
        ) : null}
        {samples ? (
          <a className="front-sample" href="#samples">
            <span className="drawer-pull drawer-pull--long" aria-hidden="true" />
            <span className="front-sample-title">{text(v, 'samples.title') || 'The sample drawer'}</span>
            <span className="front-sample-note">
              Timbers, finishes, and how each one ages <span aria-hidden="true">↓</span>
            </span>
          </a>
        ) : null}
      </div>
    </section>
  );
}
