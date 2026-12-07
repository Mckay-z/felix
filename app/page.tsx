import Reveal from "./Reveal";
import Counter from "./Counter";
import { Rotator, Glow, Progress } from "./Live";
import { profile, stats, facts, work, timeline, skills, more, services, rotate } from "./data";

const Logo = () => (
  <span className="logo" aria-hidden>
    FK
  </span>
);
const img = (n: string) => `/img/${n}.jpg`;

export default function Home() {
  const marquee = [...stats, ...stats];
  return (
    <>
      <Progress />
      <Glow />
      <header className="nav">
        <a href="#top" className="nav-brand">
          <Logo />
        </a>
        <nav>
          <a href="#services">Services</a>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#more">Credentials</a>
        </nav>
        <a className="btn btn-sm" href="#contact">
          Get in touch →
        </a>
      </header>

      <main id="top">
        <section className="hero">
          <p className="hello">
            <i className="dot" /> Hi, I'm
          </p>
          <h1>{profile.name}</h1>
          <p className="lead">
            I install and look after <Rotator words={rotate} />
            <br />
            <span>
              From rooftop radios to cabling a 100-room building, if it needs to stay connected, I make it work.
            </span>
          </p>
          <div className="cta">
            <a className="btn" href="#work">
              See my work →
            </a>
            <a className="btn btn-ghost" href={profile.whatsapp}>
              WhatsApp me ↗
            </a>
          </div>
        </section>

        <div className="marquee" aria-label="Career highlights">
          <div className="track">
            {marquee.map((s, i) => (
              <figure key={i} className="stat">
                <img src={img(s.img)} alt="" loading="eager" />
                <figcaption>
                  <b>{s.n}</b>
                  <span>{s.l}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <section className="facts">
          {facts.map((f) => (
            <div key={f.k}>
              <small>{f.k}</small>
              <p>
                {f.live && <i className="dot" />}
                {f.v}
              </p>
            </div>
          ))}
        </section>

        <section id="services" className="section">
          <Reveal className="head">
            <small className="eyebrow">What I do</small>
            <h2>Hands-on, end to end.</h2>
            <p>Six areas I work in every week.</p>
          </Reveal>
          <div className="services">
            {services.map((s) => (
              <Reveal key={s.t}>
                <div className="service">
                  <img src={img(s.img)} alt={s.t} loading="lazy" />
                  <div className="service-txt">
                    <h3>{s.t}</h3>
                    <p>{s.d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="work" className="section">
          <Reveal className="head">
            <small className="eyebrow">Selected work</small>
            <h2>Recent deployments.</h2>
            <p>Field work that keeps homes, schools and businesses online and secure.</p>
          </Reveal>
          <div className="cards">
            {work.map((w) => (
              <Reveal key={w.title}>
                <article className="case">
                  <img className="case-img" src={img(w.img)} alt={w.title} loading="lazy" />
                  <div className="case-shade" />
                  <div className="case-body">
                    <small className="eyebrow light">{w.kicker}</small>
                    <div className="case-big">
                      <b>
                        <Counter value={w.big} />
                      </b>
                      <span>{w.bigLabel}</span>
                    </div>
                    <ul>
                      {w.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                    <div className="thumbs">
                      {w.gallery.map((g) => (
                        <img key={g} src={img(g)} alt="" loading="lazy" />
                      ))}
                    </div>
                  </div>
                  <div className="case-bar">
                    <strong>{w.title}</strong>
                    <span>
                      {w.year} <em>·</em> {w.role}
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="about" className="section about">
          <Reveal>
            <div className="panel">
              <div className="portrait">
                <img src={img("hardware")} alt="" loading="lazy" />
                <span>
                  <i className="dot" /> {profile.location}
                </span>
              </div>
              <small className="eyebrow">About</small>
              <h2>Eight years of keeping people connected.</h2>
              <p>
                I'm a dedicated IT professional with expertise in networking, infrastructure management, surveillance
                and solar installation. I started in IT support in 2017 and went on to study Computer Science at the
                University of Cape Coast.
              </p>
              <p>
                My goal is a career as an IT officer, growing toward network engineering, where I can support an
                organisation's success with solid, well-documented infrastructure.
              </p>
              <a className="btn btn-ghost wide" href={profile.whatsapp}>
                Message on WhatsApp ↗
              </a>

              <small className="eyebrow mt">Where I've worked</small>
              <ol className="timeline">
                {timeline.map((t) => (
                  <li key={t.title + t.when}>
                    <small>{t.when}</small>
                    <h3>{t.title}</h3>
                    <em>{t.org}</em>
                    <p>{t.text}</p>
                  </li>
                ))}
              </ol>

              <div className="chips">
                {skills.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        <section id="more" className="section">
          <Reveal className="head">
            <small className="eyebrow">Credentials</small>
            <h2>Always learning.</h2>
            <p>Certifications, training, projects and research alongside the day job.</p>
          </Reveal>
          <div className="grid">
            {more.map((m) => (
              <Reveal key={m.t}>
                <div className="tile">
                  <div className="tile-img">
                    <img src={img(m.img)} alt="" loading="lazy" />
                  </div>
                  <div className="tile-txt">
                    <small>{m.m}</small>
                    <h3>{m.t}</h3>
                    <p>{m.d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </main>

      <footer id="contact" className="footer">
        <div className="f-cols">
          <div>
            <div className="f-brand">
              <Logo /> {profile.name}
            </div>
            <p>{profile.role}. Networks, surveillance and power for homes and businesses.</p>
            <span className="pill">
              <i className="dot" /> Open to opportunities
            </span>
          </div>
          <div>
            <small>Pages</small>
            <a href="#services">Services</a>
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#more">Credentials</a>
          </div>
          <div>
            <small>Elsewhere</small>
            <a href={profile.linkedin}>LinkedIn ↗</a>
            <a href={profile.whatsapp}>WhatsApp ↗</a>
          </div>
          <div>
            <small>Say hello</small>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href="tel:+233559852822">{profile.phone}</a>
            <span>{profile.location}</span>
          </div>
        </div>
        <div className="ghost" aria-hidden>
          Felix Kunah
        </div>
        <div className="f-bottom">
          <span>
            © 2026 {profile.name}. References available on request. Photos: Wikimedia Commons (CC) — illustrative
            stock images.
          </span>
          <a href="#top" className="up" aria-label="Back to top">
            ↑
          </a>
        </div>
      </footer>
    </>
  );
}
