import Reveal from '../components/Reveal';
import { about, aboutChips, aboutTitle, profile } from '../data/portfolio';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <Reveal from="left" className="about-photo"><img src={profile.photo} alt={profile.name} /></Reveal>
        <div>
          <Reveal from="right"><span className="eyebrow">About me</span><h2>{aboutTitle}</h2></Reveal>
          {about.map((p, i) => <Reveal key={i} from="right" delay={120 * (i + 1)}><p className="muted">{p}</p></Reveal>)}
          <Reveal from="right" delay={500} className="chips">
            {aboutChips.map((c) => <span key={c} className="chip">{c}</span>)}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
