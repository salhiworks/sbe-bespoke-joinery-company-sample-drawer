// The Sample Drawer: a baize-lined drawer of drawn timber samples. The visitor
// picks one up (its card: character, daylight, what it suits, care, cost
// relative to the others), changes the finish of the whole drawer, sees it
// after some years in daylight, and puts up to three samples in a tray that
// opens the brief with the materials and finishes chosen
// (/quote/?samples=oak.oiled,painted.painted.sage — src/quote/QuoteForm.tsx).
// Without JavaScript: the drawer as drawn, and every sample's facts as a list.
import { useState } from 'react';
import { useHref, useSite } from '../site/context';
import { text } from '../site/model';
import { COST_LABEL, FINISHES, MATERIALS, PAINTS, TRAY_MAX, finishById, lookOf, paintById, trayKey, trayLabel, type FinishId, type Material, type PaintId, type TrayItem } from '../site/library';
import { GrainDefs, SampleBlock } from './Grain';

/** The finish a material is shown in when the drawer's finish does not suit it. */
const effectiveFinish = (m: Material, finish: FinishId): FinishId => (m.finishes.includes(finish) ? finish : m.finishes[0]!);

export function SampleDrawer() {
  const { data } = useSite();
  const href = useHref();
  const v = data.values;
  // The owner's note on each sample; an empty note takes the sample out of the drawer.
  const shown = MATERIALS.filter((m) => text(v, `samples.${m.id}`).trim());
  const [selected, setSelected] = useState(shown[0]?.id ?? 'oak');
  const [finish, setFinish] = useState<FinishId>('oiled');
  const [paint, setPaint] = useState<PaintId>('sage');
  const [aged, setAged] = useState(false);
  const [tray, setTray] = useState<TrayItem[]>([]);
  if (!shown.length) return null;

  const m = shown.find((x) => x.id === selected) ?? shown[0]!;
  const index = shown.indexOf(m);
  const fin = effectiveFinish(m, finish);
  const finNote = finishById(fin)!;
  const item: TrayItem = { material: m.id, finish: fin, paint: fin === 'painted' ? paint : null };
  const inTray = tray.some((t) => trayKey(t) === trayKey(item));
  const full = tray.length >= TRAY_MAX;
  const look = `${m.full}, ${fin === 'painted' ? `painted ${paintById(paint)!.name}` : finNote.name.toLowerCase()}, ${aged ? 'after some years in daylight' : 'as new'}`;
  const briefHref = href(`/quote/?samples=${tray.map(trayKey).join(',')}`);

  return (
    <section className="samples" id="samples" aria-labelledby="samples-title">
      <GrainDefs materials={shown} />
      <div className="samples-head">
        <p className="kicker kicker--light">Choose your timber</p>
        <h2 id="samples-title" className="display samples-title">
          {text(v, 'samples.title') || 'The sample drawer'}
        </h2>
        {text(v, 'samples.intro') ? <p className="samples-intro">{text(v, 'samples.intro')}</p> : null}
      </div>

      <div className="samples-controls js-only" role="group" aria-label="How the samples are shown">
        <fieldset className="segmented">
          <legend>Finish</legend>
          <div className="segmented-options">
            {FINISHES.map((f) => (
              <label key={f.id} className="segment">
                <input type="radio" name="sample-finish" value={f.id} checked={finish === f.id} onChange={() => setFinish(f.id)} />
                <span>{f.name}</span>
              </label>
            ))}
          </div>
        </fieldset>
        {finish === 'painted' ? (
          <fieldset className="segmented segmented--paint">
            <legend>Paint</legend>
            <div className="segmented-options">
              {PAINTS.map((p) => (
                <label key={p.id} className="swatch" title={p.name}>
                  <input type="radio" name="sample-paint" value={p.id} checked={paint === p.id} onChange={() => setPaint(p.id)} />
                  <span className="swatch-chip" style={{ background: p.value }} aria-hidden="true" />
                  <span className="visually-hidden">{p.name}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}
        <fieldset className="segmented">
          <legend>Light</legend>
          <div className="segmented-options">
            <label className="segment">
              <input type="radio" name="sample-age" value="new" checked={!aged} onChange={() => setAged(false)} />
              <span>New</span>
            </label>
            <label className="segment">
              <input type="radio" name="sample-age" value="aged" checked={aged} onChange={() => setAged(true)} />
              <span>After years in daylight</span>
            </label>
          </div>
        </fieldset>
      </div>

      <div className="samples-cabinet">
        <div className="samples-drawer">
          <span className="samples-drawer-front" aria-hidden="true">
            <span className="drawer-pull drawer-pull--long" />
          </span>
          <ul className="samples-tray" aria-label="Samples">
            {shown.map((x) => {
              const xf = effectiveFinish(x, finish);
              return (
                <li key={x.id}>
                  <button type="button" className="sample-pick" aria-pressed={x.id === m.id} onClick={() => setSelected(x.id)}>
                    <SampleBlock m={x} finish={xf} paint={paint} aged={aged} />
                    <span className="sample-pick-name">{x.name}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <article className="sample-card" aria-labelledby="sample-name">
          <SampleBlock m={m} finish={fin} paint={paint} aged={aged} label={`Drawn sample: ${look}`} className="sample-large" />
          <div className="sample-info">
            <p className="kicker">
              Sample {index + 1} of {shown.length}
            </p>
            <h3 id="sample-name" className="sample-name">
              {m.full}
            </h3>
            <p className="sample-look" aria-live="polite">
              {fin === 'painted' ? `Painted ${paintById(paint)!.name}` : finNote.name}
              {fin !== finish ? <span className="sample-aside"> ({m.name.toLowerCase()} is not usually {finishById(finish)!.past})</span> : null}
              {' · '}
              {aged ? 'after years in daylight' : 'new'}
            </p>
            <p className="sample-note">{text(v, `samples.${m.id}`)}</p>
            <p className="sample-add js-only">
              <button type="button" className="button button--accent" disabled={inTray || full} onClick={() => setTray((t) => (t.length < TRAY_MAX && !t.some((x) => trayKey(x) === trayKey(item)) ? [...t, item] : t))}>
                {inTray ? 'In your tray' : full ? 'Your tray is full' : 'Put this sample in my tray'}
              </button>
            </p>
          </div>
        </article>
        <div className="sample-spec" aria-label={`About ${m.full}`} role="group">
              <dl className="sample-facts">
                <div>
                  <dt>Character</dt>
                  <dd>{m.character}</dd>
                </div>
                <div>
                  <dt>In daylight</dt>
                  <dd>{m.daylight}</dd>
                </div>
                <div>
                  <dt>{finNote.name}</dt>
                  <dd>{finNote.note}</dd>
                </div>
                <div>
                  <dt>Suits</dt>
                  <dd>{m.suits}</dd>
                </div>
                <div>
                  <dt>Looking after it</dt>
                  <dd>{m.care}</dd>
                </div>
                <div>
                  <dt>Cost</dt>
                  <dd>
                    <span className="cost" aria-hidden="true">
                      {[1, 2, 3].map((n) => (
                        <span key={n} className={n <= m.cost ? 'cost-on' : ''} />
                      ))}
                    </span>
                    {COST_LABEL[m.cost]} — relative to the other samples, never a price.
                  </dd>
                </div>
              </dl>
        </div>
      </div>

      <div className="tray-bar js-only">
        <h3 className="tray-title">
          Your tray <span className="tray-count">{tray.length} of {TRAY_MAX}</span>
        </h3>
        {tray.length ? (
          <ul className="tray-items">
            {tray.map((t) => {
              const tm = shown.find((x) => x.id === t.material) ?? MATERIALS.find((x) => x.id === t.material)!;
              return (
                <li key={trayKey(t)} className="tray-item">
                  <span className="tray-chip" style={{ background: lookOf(tm, t.finish, t.paint ?? 'chalk', false).ground }} aria-hidden="true" />
                  <span>{trayLabel(t)}</span>
                  <button type="button" className="tray-remove" onClick={() => setTray((all) => all.filter((x) => trayKey(x) !== trayKey(t)))}>
                    <span aria-hidden="true">×</span>
                    <span className="visually-hidden">Remove {trayLabel(t)}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="tray-empty">Put up to three samples here, then start a brief with them.</p>
        )}
        {tray.length ? (
          <a className="button button--oak" href={briefHref}>
            Start a brief with {tray.length === 1 ? 'this sample' : 'these samples'}
          </a>
        ) : null}
        <p className="visually-hidden" role="status">
          {tray.length ? `Your tray: ${tray.map(trayLabel).join('; ')}.` : ''}
        </p>
      </div>

      <div className="nojs-only samples-list">
        <h3 className="tray-title">Every sample</h3>
        <dl>
          {shown.map((x) => (
            <div key={x.id}>
              <dt>{x.full}</dt>
              <dd>
                {x.character} {x.daylight} {text(v, `samples.${x.id}`)}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      {text(v, 'samples.disclaimer') ? <p className="samples-disclaimer">{text(v, 'samples.disclaimer')}</p> : null}
    </section>
  );
}
