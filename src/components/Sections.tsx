import Image from "next/image";
import { bySlug, details, poem, process, reference, rooms, site, street, studio, timeline, toItem, works, type LightItem } from "@/content/works";
import { Reveal } from "./Reveal";
import { Zoom } from "./Lightbox";
import { WorksIndex } from "./WorksIndex";
import { BtnInner, ButtonLink, btnClass } from "./Button";

function Label({ num, title, kicker, stack }: { num: string; title: React.ReactNode; kicker?: string; stack?: boolean }) {
  return (
    <div className={stack ? "label stack" : "label"}>
      <span className="num">({num})</span>
      <div>
        {kicker && <div className="kicker muted">{kicker}</div>}
        <h2>{title}</h2>
      </div>
    </div>
  );
}

/** Rounded right-angle line, like the pipe traces painted into Julius's backgrounds. */
function Pipe({ style }: { style: React.CSSProperties }) {
  return (
    <svg className="pipe" style={style} viewBox="0 0 200 400" width="200" height="400" fill="none" aria-hidden>
      <path d="M20 0 V150 Q20 180 50 180 H150 Q180 180 180 210 V400" stroke="currentColor" strokeWidth="14" strokeLinecap="round" />
    </svg>
  );
}

export function Practice() {
  return (
    <section className="section" id="practice">
      <Pipe style={{ right: "4%", top: "-1rem", width: 120, height: 240 }} />
      <div className="wrap">
        <Label num="00" title="Practice" />
        <div className="statement-cols">
          <Reveal as="p" className="statement">
            Figures crowned with <em>pipes</em>, heads open to the <em>sky</em>, and chairs that wait with their arms <em>open</em>.
          </Reveal>
          <Reveal delay={150}>
            <p>
              Julius Agbaje paints mostly in acrylic on canvas — smooth, sweet colour fields of coral, mint and cobalt, with figures and everyday objects
              rendered so carefully they feel almost real, then interrupted.
            </p>
            <p className="muted">
              Faith runs through all of it. The titles and captions he writes alongside the work come from scripture and prayer, and the paintings
              keep returning to one idea: that love holds steady.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function SelectedWorks() {
  return (
    <section className="section" id="works">
      <div className="wrap">
        <div className="label-col">
          <Label num="01" title={<>Four <em>rooms</em></>} kicker="Selected works" />
          <p className="muted">Four bodies of work, each shown with the details that make it.</p>
        </div>
        {rooms.map((r, ri) => {
          const w = bySlug(r.slug);
          const related = r.extra.map(bySlug);
          const gallery: LightItem[] = [
            toItem(w),
            ...(w.details ?? []).map((d) => ({ ...d, title: w.title, sub: "Detail" })),
            ...related.map(toItem),
            ...related.flatMap((x) => (x.details ?? []).map((d) => ({ ...d, title: x.title, sub: "Detail" }))),
          ];
          const thumbs = gallery.slice(1, 4);
          return (
            <article key={r.numeral} className={`room${ri % 2 ? " flip" : ""}`}>
              <Reveal className="art">
                <Zoom items={gallery}>
                  <Image src={w.image.src} alt={w.image.alt} width={w.image.w} height={w.image.h} sizes="(max-width: 860px) 100vw, 52vw" />
                </Zoom>
              </Reveal>
              <div className="info">
                <Reveal>
                  <span className="numeral">{r.numeral}</span>
                  <h3>{r.name}</h3>
                  <dl>
                    <dt>Work</dt><dd><em>{w.title}</em></dd>
                    <dt>Year</dt><dd>{w.year ?? "—"}</dd>
                    <dt>Medium</dt><dd>{w.medium}</dd>
                  </dl>
                  <div className="text">
                    {r.text.map((t, i) => (
                      <p key={i} className={t.startsWith("“") ? "it" : undefined} style={t.startsWith("“") ? { fontSize: "1.25rem", lineHeight: 1.35 } : undefined}>
                        {t}
                      </p>
                    ))}
                  </div>
                  {thumbs.length > 0 && (
                    <div className="thumbs">
                      {thumbs.map((t, i) => (
                        <figure key={t.src} style={{ margin: 0 }}>
                          <Zoom items={gallery} index={i + 1} className="" label={`View ${t.title}${t.sub === "Detail" ? " detail" : ""}`}>
                            <Image src={t.src} alt={t.alt} width={t.w} height={t.h} sizes="(max-width: 860px) 33vw, 14vw" />
                          </Zoom>
                          <figcaption>{t.sub === "Detail" ? "Detail" : t.title}</figcaption>
                        </figure>
                      ))}
                    </div>
                  )}
                  {gallery.length > 1 && (
                    <Zoom items={gallery} className={`${btnClass("ghost", "sm")} room-btn`} label={`See all ${gallery.length} views of ${r.name}`}>
                      <BtnInner icon="⤢">See all {gallery.length} views</BtnInner>
                    </Zoom>
                  )}
                </Reveal>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function UpClose() {
  const items: LightItem[] = details.map((d) => ({ ...d.img, title: d.from, sub: "Detail" }));
  return (
    <section className="section" id="details">
      <div className="wrap">
        <div className="label-col">
          <Label num="02" title={<>The <em>surface</em></>} kicker="Up close" />
          <p className="muted">Brushwork, feathers, foil and pencil grain — the parts you only see standing close to the canvas.</p>
        </div>
        <div className="details">
          {details.map((d, i) => (
            <Reveal as="figure" key={i} delay={(i % 4) * 90}>
              <Zoom items={items} index={i} className="frame zoomable" label={`View detail from ${d.from}`}>
                <Image src={d.img.src} alt={d.img.alt} width={d.img.w} height={d.img.h} sizes="(max-width: 760px) 50vw, 24vw" style={{ objectPosition: d.img.pos }} />
              </Zoom>
              <figcaption><b>{String(i + 1).padStart(2, "0")}</b> <span><em>{d.from}</em></span></figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Index() {
  const years = works.map((w) => w.year).filter(Boolean) as number[];
  return (
    <section className="section" id="index">
      <div className="wrap">
        <div className="label-col">
          <Label num="03" title={<>All <em>works</em></>} kicker="Index" />
          <p className="muted">
            {works.length} works, {Math.min(...years)}–{Math.max(...years)}. Select any title to open it full screen.
          </p>
        </div>
        <WorksIndex />
      </div>
    </section>
  );
}

export function Process() {
  const thirst = bySlug("do-you-thirst");
  return (
    <section className="section" id="process">
      <div className="wrap">
        <div className="label-col">
          <Label num="04" title={<>Grey <em>first</em></>} kicker="In the studio" />
          <p className="muted">One painting, four stages — from a pencil sketch to the last glaze of red.</p>
        </div>
        <div className="steps">
          {process.map((s, i) => (
            <Reveal className="step" key={s.n} delay={i * 110}>
              <div className="media">
                {s.video ? (
                  <video src={s.video.src} poster={s.video.poster} autoPlay muted loop playsInline preload="none" aria-label="Time-lapse of the still life being drawn in a sketchbook" />
                ) : (
                  <Zoom items={[{ ...s.img!, title: s.title, sub: `Stage ${s.n}` }]} label={`View stage ${s.n}: ${s.title}`}>
                    <Image src={s.img!.src} alt={s.img!.alt} width={s.img!.w} height={s.img!.h} sizes="(max-width: 520px) 100vw, (max-width: 960px) 50vw, 25vw" />
                  </Zoom>
                )}
              </div>
              <span className="n">{s.n}.</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>

        <div className="from-life">
          <Reveal as="figure">
            <Image src={reference.src} alt={reference.alt} width={reference.w} height={reference.h} sizes="20vw" />
            <figcaption>Reference</figcaption>
          </Reveal>
          <Reveal as="figure" delay={120}>
            <Zoom items={[toItem(thirst)]}>
              <Image src={thirst.image.src} alt={thirst.image.alt} width={thirst.image.w} height={thirst.image.h} sizes="(max-width: 860px) 60vw, 30vw" />
            </Zoom>
            <figcaption><em>{thirst.title}</em>, {thirst.medium.toLowerCase()}, {thirst.year}</figcaption>
          </Reveal>
          <Reveal className="txt" delay={200}>
            <span className="caps muted">From life</span>
            <h3>An upturned basin becomes a <em>well</em>.</h3>
            <p>
              A plastic basin on a drum, photographed at home, becomes the mouth of a well in <em>Do You Thirst?</em> — drawn in pencil and
              signed with the exact time it was finished: 11:45am.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Words() {
  const inst = bySlug("for-god-so-loved");
  return (
    <section className="section words" id="words">
      <Pipe style={{ left: "-30px", bottom: "-40px", width: 160, height: 320, color: "var(--mint)", opacity: 0.35 }} />
      <div className="wrap">
        <Label num="05" title={<>Paint &amp; <em>scripture</em></>} />
        <div className="words-grid">
          <Reveal>
            <p className="poem">
              {poem.lines.map((l, i) => <span key={i}>{l}</span>)}
            </p>
            <p className="poem-foot muted">From “{poem.title}”, written by Julius to accompany the drawing <em>Do You Thirst?</em></p>
          </Reveal>
          <Reveal as="figure" delay={150}>
            <Zoom items={[toItem(inst)]}>
              <Image src={inst.image.src} alt={inst.image.alt} width={inst.image.w} height={inst.image.h} sizes="(max-width: 860px) 100vw, 45vw" />
            </Zoom>
            <figcaption>Installation view — John 3:16 in luminous paint above a single chair.</figcaption>
          </Reveal>
        </div>
        <div className="quote-band">
          <span className="caps muted">On “Love Weights”</span>
          <blockquote>
            “The love of God is both a person and a lesson. God is love, therefore, to know true love is to know the true God.”
          </blockquote>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="section" id="about">
      <div className="wrap">
        <Label num="06" title="About" />
        <div className="about-grid">
          <Reveal>
            <Image src={studio.src} alt={studio.alt} width={studio.w} height={studio.h} sizes="(max-width: 860px) 100vw, 42vw" />
            <p className="small muted" style={{ marginTop: ".6rem" }}>In the studio, 2022 — Julius’s canvas (left) beside a collaboration piece by Olubankole Olabode.</p>
          </Reveal>
          <Reveal delay={120}>
            <p className="pull">
              “Remember to go with <em>God</em>.”
            </p>
            <div className="bio">
              <p>
                <strong>Julius Agbaje</strong> is a painter. His acrylic canvases set Black figures and ordinary objects — chairs, dumbbells, heart
                balloons, plumbing — against flat, luminous grounds, then open them up: heads become knots of pipe or windows onto the sky.
              </p>
              <p>
                The pipes started as a recurring series, <em>The Pipes That Bind Us</em>, and became a signature. Alongside the paintings he draws
                in pencil from life, works in grisaille before colour, and has painted scripture straight onto walls in glow-in-the-dark paint.
              </p>
              <p className="muted">
                Everything is made, as he puts it, to bring people “closer to the only one that matters — our Maker.”
              </p>
            </div>
            <div className="cv">
              <div>
                <h4 className="caps muted">Exhibitions</h4>
                <ul>{timeline.shows.map((s) => <li key={s.text}><span>{s.year}</span>{s.text}</li>)}</ul>
              </div>
              <div>
                <h4 className="caps muted">Collaborations</h4>
                <ul>{timeline.collaborations.map((s) => <li key={s.text}><span>{s.year}</span>{s.text}</li>)}</ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Lens() {
  return (
    <section className="section" id="lens">
      <div className="wrap lens">
        <Reveal>
          <Label num="07" title={<>Looking <em>out</em></>} kicker="Beyond the canvas" stack />
          <h3>Faces from the <em>street</em>.</h3>
          <p>
            The people in the paintings start somewhere real. Markets, loading bays, a glance back over the shoulder — the same steady, slightly
            wary gaze turns up later in pencil and in paint.
          </p>
          <ButtonLink href={site.instagram} target="_blank" rel="noreferrer" variant="ghost" icon="↗" className="mt">More on Instagram</ButtonLink>
        </Reveal>
        <Reveal delay={150}>
          <Zoom items={[{ ...street, title: "Faces from the street", sub: "Photograph" }]}>
            <Image src={street.src} alt={street.alt} width={street.w} height={street.h} sizes="(max-width: 860px) 100vw, 45vw" />
          </Zoom>
        </Reveal>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="wrap">
        <Label num="08" title="Enquiries" />
        <a className="big" href={site.instagram} target="_blank" rel="noreferrer">
          <span className="word">Let’s talk</span> <span className="arrow" aria-hidden>↗</span>
        </a>
        <p style={{ maxWidth: "44ch", fontSize: "1.1rem", margin: "0 0 2rem" }}>
          Acquisitions, commissions, exhibitions and collaborations. Available works and pricing on request.
        </p>
        <div className="hero-ctas">
          <ButtonLink href={site.instagram} target="_blank" rel="noreferrer" icon="↗">Message on Instagram</ButtonLink>
          <ButtonLink href="#index" variant="ghost">Browse all works</ButtonLink>
        </div>
        <dl className="contact-rows">
          <div>
            <dt>Studio</dt>
            <dd><a href={site.instagram} target="_blank" rel="noreferrer">{site.handle}</a></dd>
          </div>
          <div>
            <dt>Commissions</dt>
            <dd>Portraits and chair pieces — message to discuss</dd>
          </div>
          <div>
            <dt>Press &amp; exhibitions</dt>
            <dd><a href={site.instagram} target="_blank" rel="noreferrer">Direct message on Instagram</a></dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <span>© {new Date().getFullYear()} {site.name} — all works © the artist</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
