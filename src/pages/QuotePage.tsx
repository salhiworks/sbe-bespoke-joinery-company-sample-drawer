import { useMounted, useSite } from '../site/context';
import { Faq, PageHead } from '../components/Blocks';
import { telHref } from '../components/Layout';
import { BundledPicture } from '../components/Picture';
import { QuoteForm, QuoteSkeleton } from '../quote/QuoteForm';

export function QuotePage() {
  const { data, env } = useSite();
  const mounted = useMounted();
  const b = data.business;
  return (
    <>
      <PageHead eyebrow="Start a brief" title="Tell us about the room" intro="The piece, the room, the timber you like, roughly when and roughly what budget — about four minutes. Rough answers are fine: we measure and draw everything after a visit." />
      <div className="quote-layout">
        <div className="quote-main">
          {mounted && env.engine ? (
            <QuoteForm engine={env.engine} turnstileSiteKey={env.turnstileSiteKey ?? null} />
          ) : (
            <div className="quote-card" aria-busy="true">
              <QuoteSkeleton className="js-only" />
              <p className="js-only visually-hidden" role="status">
                Loading the form…
              </p>
              <div className="nojs-only">
                <p>The brief form needs JavaScript, which is switched off in this browser.</p>
                {b.phone || b.email ? (
                  <p>
                    You can tell us about your project by {b.phone ? <a href={telHref(b.phone)}>phone ({b.phone})</a> : null}
                    {b.phone && b.email ? ' or ' : null}
                    {b.email ? <a href={`mailto:${b.email}`}>email ({b.email})</a> : null}.
                  </p>
                ) : null}
              </div>
            </div>
          )}
        </div>
        <aside className="quote-aside" aria-label="About sending a brief">
          <section>
            <h2 className="aside-title">A brief, not an order</h2>
            <p>Sending this form asks for a visit and a quotation. Nothing is made or booked, and you are not agreeing to any work or price.</p>
          </section>
          <section>
            <h2 className="aside-title">What happens next</h2>
            <ol className="next-steps">
              <li>We reply to arrange a visit, or ask a question or two first.</li>
              <li>We measure the room and send drawings with a written quotation.</li>
              <li>You decide. Nothing is made unless you accept it.</li>
            </ol>
          </section>
          <div className="aside-photo">
            <BundledPicture id="marking" sizes="(min-width: 64em) 320px, 100vw" />
          </div>
          <section>
            <h2 className="aside-title">What we don’t ask</h2>
            <p>Your full address, access or alarm codes, when the home is empty, or bank details — none of them are needed to reply.</p>
          </section>
          {b.phone || b.email ? (
            <section>
              <h2 className="aside-title">Rather talk?</h2>
              <ul className="plain-list contact-alt">
                {b.phone ? (
                  <li>
                    <a href={telHref(b.phone)}>{b.phone}</a>
                  </li>
                ) : null}
                {b.email ? (
                  <li>
                    <a href={`mailto:${b.email}`}>{b.email}</a>
                  </li>
                ) : null}
              </ul>
            </section>
          ) : null}
        </aside>
      </div>
      <Faq headingId="quote-faq-title" />
    </>
  );
}
