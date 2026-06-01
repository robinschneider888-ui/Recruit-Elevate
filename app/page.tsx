'use client'

import { useState } from 'react'

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  return (
    <>
      <style jsx global>{`
        *{box-sizing:border-box;margin:0;padding:0}
        :root{--g:#2d6a4f;--gd:#1b4332;--gl:#40916c;--o:#e76f00;--o2:#cf6200;--bg:#f8f9fa;--tx:#1a1a1a;--mu:#666;--r:12px}
        html{scroll-behavior:smooth}
        body{font-family:'Inter',sans-serif;color:var(--tx)}
        nav{position:sticky;top:0;z-index:99;background:#fff;box-shadow:0 2px 12px rgba(0,0,0,.08);display:flex;align-items:center;justify-content:space-between;padding:0 6%;height:66px}
        .logo{display:flex;align-items:center;gap:10px;font-weight:800;font-size:1rem;color:var(--gd);text-decoration:none}
        .lb{width:36px;height:36px;background:var(--g);border-radius:8px;display:flex;align-items:center;justify-content:center}
        .lb svg{width:20px;height:20px;fill:#fff}
        .nl{display:flex;gap:20px;list-style:none}
        .nl a{text-decoration:none;color:var(--tx);font-size:.85rem;font-weight:500;transition:color .2s}
        .nl a:hover{color:var(--g)}
        .bo{background:var(--o);color:#fff;padding:9px 18px;border-radius:8px;font-weight:700;font-size:.85rem;text-decoration:none}
        .bo:hover{background:var(--o2)}
        #hero{background:var(--g);padding:80px 6%;display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center}
        .hbadge{font-size:.7rem;font-weight:700;letter-spacing:2px;color:#a8d5be;text-transform:uppercase;margin-bottom:14px}
        #hero h1{font-size:clamp(1.8rem,3.5vw,2.8rem);font-weight:800;color:#fff;line-height:1.15;margin-bottom:18px}
        .htxt{color:#c8e6d6;font-size:.93rem;line-height:1.7;margin-bottom:28px}
        .bprim{display:inline-block;background:var(--o);color:#fff;padding:13px 26px;border-radius:10px;font-weight:700;text-decoration:none}
        .bprim:hover{background:var(--o2)}
        .himg{border-radius:var(--r);overflow:hidden;aspect-ratio:4/3}
        .himg img{width:100%;height:100%;object-fit:cover}
        #ueber{padding:80px 6%;display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:center}
        .stitle{font-size:clamp(1.5rem,2.8vw,2.2rem);font-weight:800;line-height:1.2;margin-bottom:18px}
        .slead{font-size:.97rem;font-weight:600;color:var(--g);margin-bottom:10px;line-height:1.6}
        .stxt{color:var(--mu);font-size:.93rem;line-height:1.75}
        .sgrid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:36px}
        .scard{background:var(--bg);border-radius:var(--r);padding:22px}
        .sico{width:38px;height:38px;background:var(--gd);border-radius:8px;display:flex;align-items:center;justify-content:center;margin-bottom:12px}
        .sico svg{width:18px;height:18px;fill:#fff}
        .slbl{font-size:.72rem;color:var(--mu);margin-bottom:3px}
        .sval{font-size:1.9rem;font-weight:800}
        .ssub{font-size:.75rem;color:var(--mu);margin-top:2px}
        .uimg{border-radius:var(--r);overflow:hidden;aspect-ratio:4/3}
        .uimg img{width:100%;height:100%;object-fit:cover}
        #leistungen{padding:80px 6%;background:var(--bg)}
        .shead{max-width:660px;margin-bottom:44px}
        .shead p{color:var(--mu);font-size:.93rem;line-height:1.7;margin-top:10px}
        .cgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
        .ccard{background:#fff;border-radius:var(--r);overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,.06);transition:transform .2s,box-shadow .2s}
        .ccard:hover{transform:translateY(-4px);box-shadow:0 8px 22px rgba(0,0,0,.1)}
        .cimg{aspect-ratio:16/9;overflow:hidden;position:relative;background:#ccc}
        .cimg img{width:100%;height:100%;object-fit:cover}
        .ctag{position:absolute;top:10px;left:10px;background:rgba(0,0,0,.5);color:#fff;font-size:.65rem;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;padding:3px 9px;border-radius:4px}
        .cbody{padding:18px}
        .cbody h3{font-size:1rem;font-weight:700;margin-bottom:7px}
        .cbody p{font-size:.85rem;color:var(--mu);line-height:1.6}
        #vorteile{background:var(--gd);padding:80px 6%;color:#fff}
        #vorteile .stitle{color:#fff}
        .vintro{color:#a8d5be;font-size:.93rem;line-height:1.7;max-width:580px;margin-bottom:38px}
        .vgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
        .vcard{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);border-radius:var(--r);padding:26px}
        .vico{width:42px;height:42px;background:var(--gl);border-radius:8px;display:flex;align-items:center;justify-content:center;margin-bottom:16px}
        .vico svg{width:20px;height:20px;fill:#fff}
        .vcard h3{font-size:.97rem;font-weight:700;margin-bottom:9px}
        .vcard p{font-size:.85rem;color:#a8d5be;line-height:1.65}
        #portfolio{padding:80px 6%;background:#fff}
        .pnbox{background:var(--bg);border-radius:var(--r);padding:30px;margin-bottom:28px}
        .pnlabels{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:14px}
        .pnlabel{font-size:.72rem;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--mu)}
        .pntext{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:18px}
        .pntext p{font-size:.88rem;color:var(--mu);line-height:1.6}
        .pnimgs{display:grid;grid-template-columns:1fr 1fr;gap:20px}
        .pnimgs img{width:100%;border-radius:8px;aspect-ratio:4/3;object-fit:cover}
        .imgph{width:100%;border-radius:8px;aspect-ratio:4/3;background:linear-gradient(135deg,var(--g),var(--gl));display:flex;align-items:center;justify-content:center;color:#a8d5be;font-size:.82rem;flex-direction:column;gap:8px}
        .imgph svg{width:36px;height:36px;fill:#a8d5be}
        #prozess{background:var(--gd);padding:80px 6%;color:#fff}
        #prozess .stitle{color:#fff;margin-bottom:40px}
        .prozgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
        .prozcard{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.15);border-radius:var(--r);padding:28px}
        .proznum{font-size:.68rem;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#a8d5be;margin-bottom:16px}
        .prozcard h3{font-size:1.1rem;font-weight:800;color:#fff;margin-bottom:12px}
        .prozcard p{font-size:.87rem;color:#a8d5be;line-height:1.65;margin-bottom:20px}
        .prozhr{border:none;border-top:1px solid rgba(255,255,255,.15);margin-bottom:16px}
        .proztag{font-size:.68rem;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#a8d5be}
        #faq{padding:80px 6%}
        .faqinner{display:grid;grid-template-columns:1fr 1.5fr;gap:60px;align-items:start}
        .faqbox{background:var(--bg);border-radius:var(--r);padding:28px;margin-top:32px}
        .favatar{width:48px;height:48px;border-radius:50%;background:var(--g);display:flex;align-items:center;justify-content:center;margin-bottom:14px}
        .favatar svg{width:24px;height:24px;fill:#fff}
        .faqbox h3{font-size:1.1rem;font-weight:800;margin-bottom:8px}
        .faqbox p{font-size:.87rem;color:var(--mu);line-height:1.6;margin-bottom:18px}
        .ftel{display:flex;align-items:center;gap:8px;font-size:.9rem;color:var(--tx);font-weight:600;margin-bottom:16px;text-decoration:none}
        .ftel svg{width:16px;height:16px;fill:var(--g)}
        .faqlist{display:flex;flex-direction:column;gap:12px}
        .faqitem{border:1.5px solid #e5e5e5;border-radius:10px;overflow:hidden}
        .faqq{display:flex;justify-content:space-between;align-items:center;padding:16px 20px;cursor:pointer;font-weight:600;font-size:.93rem;background:#fff;user-select:none}
        .faqq:hover{background:var(--bg)}
        .faqq svg{width:18px;height:18px;fill:var(--mu);flex-shrink:0;transition:transform .3s}
        .faqa{display:none;padding:0 20px 16px;font-size:.88rem;color:var(--mu);line-height:1.65}
        .faqitem.open .faqa{display:block}
        .faqitem.open .faqq svg{transform:rotate(45deg)}
        #kontakt{background:var(--g);padding:80px 6%;display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:start}
        .kform{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.15);border-radius:var(--r);padding:32px}
        .kform h2{font-size:1.5rem;font-weight:800;color:#fff;margin-bottom:24px;line-height:1.3}
        .frow{display:grid;grid-template-columns:1fr 1fr;gap:14px}
        .fg{display:flex;flex-direction:column;gap:5px;margin-bottom:14px}
        .fg label{font-size:.8rem;font-weight:600;color:#a8d5be}
        .fg input,.fg textarea,.fg select{padding:11px 14px;border:1.5px solid rgba(255,255,255,.2);border-radius:8px;font-family:inherit;font-size:.88rem;color:#fff;background:rgba(255,255,255,.08);outline:none;transition:border-color .2s}
        .fg input::placeholder,.fg textarea::placeholder{color:rgba(255,255,255,.4)}
        .fg input:focus,.fg textarea:focus{border-color:#fff}
        .fg select{color:#fff}
        .fg select option{color:var(--tx);background:#fff}
        .fg textarea{resize:vertical;min-height:90px}
        .bsub{width:100%;background:var(--o);color:#fff;border:none;padding:13px;border-radius:10px;font-weight:700;font-size:.97rem;cursor:pointer;margin-top:4px}
        .bsub:hover{background:var(--o2)}
        .kinfo{color:#fff}
        .kinfo h2{font-size:1.5rem;font-weight:800;margin-bottom:12px}
        .kinfo p{color:#a8d5be;font-size:.93rem;line-height:1.7;margin-bottom:28px}
        .kperks{display:flex;flex-direction:column;gap:12px;margin-bottom:32px}
        .kperk{display:flex;align-items:center;gap:10px;font-size:.93rem;color:#fff}
        .kperk svg{width:18px;height:18px;fill:#a8d5be;flex-shrink:0}
        .kdiv{border-top:1px solid rgba(255,255,255,.15);padding-top:24px;margin-top:8px}
        .kdiv p{font-size:.78rem;color:#a8d5be;text-transform:uppercase;letter-spacing:1px;margin-bottom:4px}
        .kdiv a,.kdiv span{display:block;font-size:1.2rem;font-weight:800;color:#fff;text-decoration:none;margin-bottom:16px}
        #footer{background:var(--gd);color:#a8d5be;padding:50px 6% 28px}
        .footergrid{display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:start;margin-bottom:32px}
        .fadrs p{font-size:.72rem;text-transform:uppercase;letter-spacing:1px;margin-bottom:10px}
        .fadrs h2{font-size:1.6rem;font-weight:800;color:#fff;line-height:1.3;margin-bottom:20px}
        .fdtl p{font-size:.72rem;text-transform:uppercase;letter-spacing:1px;margin-bottom:6px;color:#a8d5be}
        .fdtl a{display:block;font-size:1.3rem;font-weight:800;color:#fff;text-decoration:none;margin-bottom:20px}
        .fmap{border-radius:var(--r);overflow:hidden;height:200px;background:#2a4a3a}
        .fmap iframe{width:100%;height:100%;border:0;filter:grayscale(30%)}
        .fbot{border-top:1px solid rgba(255,255,255,.1);padding-top:20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;font-size:.8rem}
        .fbot a{color:#a8d5be;text-decoration:none}
        .fbot a:hover{color:#fff}
        @media(max-width:900px){
          #hero,#ueber,#kontakt{grid-template-columns:1fr}
          .cgrid,.vgrid,.prozgrid{grid-template-columns:1fr 1fr}
          .sgrid{grid-template-columns:1fr 1fr}
          .faqinner{grid-template-columns:1fr}
          .footergrid{grid-template-columns:1fr}
        }
        @media(max-width:580px){
          .nl{display:none}
          .cgrid,.vgrid,.prozgrid,.sgrid{grid-template-columns:1fr}
          .frow{grid-template-columns:1fr}
          #hero,#ueber,#leistungen,#vorteile,#portfolio,#prozess,#faq,#kontakt{padding:60px 5%}
          .pnimgs,.pnlabels,.pntext{grid-template-columns:1fr}
        }
      `}</style>

      {/* NAV */}
      <nav>
        <a href="#hero" className="logo">
          <div className="lb"><svg viewBox="0 0 24 24"><path d="M3 9.5L12 3l9 6.5V21H3V9.5z"/></svg></div>
          TF Baudienstleistungen
        </a>
        <ul className="nl">
          <li><a href="#ueber">Über uns</a></li>
          <li><a href="#leistungen">Leistungen</a></li>
          <li><a href="#portfolio">Projekte</a></li>
          <li><a href="#prozess">Ablauf</a></li>
          <li><a href="#faq">FAQ</a></li>
          <li><a href="#kontakt">Kontakt</a></li>
        </ul>
        <a href="#kontakt" className="bo">Kontaktieren Sie uns</a>
      </nav>

      {/* HERO */}
      <section id="hero">
        <div>
          <div className="hbadge">Qualität, der Sie vertrauen können</div>
          <h1>Baudienstleistungen,<br/>auf die Sie sich<br/>verlassen können</h1>
          <p className="htxt">Thomas Fernkorn Baudienstleistungen – Ihr zuverlässiger Partner für Baggerarbeiten, Pflaster, Abriss und Hausmeisterservice im Raum Leinefelde-Worbis.</p>
          <a href="#kontakt" className="bprim">Jetzt anfragen</a>
        </div>
        <div className="himg">
          <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80" alt="Baggerarbeiten"/>
        </div>
      </section>

      {/* ÜBER UNS */}
      <section id="ueber">
        <div>
          <h2 className="stitle">Ihr verlässlicher Partner<br/>im Eichsfeld</h2>
          <p className="slead">Thomas Fernkorn Baudienstleistungen – Qualität, Ehrlichkeit und persönlicher Service.</p>
          <p className="stxt">Wir setzen auf hochwertige Geräte, sorgfältige Ausführung und persönlichen Einsatz – für langlebige Ergebnisse, auf die Sie sich verlassen können.</p>
          <div className="sgrid">
            <div className="scard">
              <div className="sico"><svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg></div>
              <div className="slbl">Abschlussquote</div><div className="sval">100%</div><div className="ssub">pünktlich, immer</div>
            </div>
            <div className="scard">
              <div className="sico"><svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/></svg></div>
              <div className="slbl">Kundenzufriedenheit</div><div className="sval">TOP</div><div className="ssub">geprüfte Qualität</div>
            </div>
            <div className="scard">
              <div className="sico"><svg viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/></svg></div>
              <div className="slbl">Garantie</div><div className="sval">✓</div><div className="ssub">auf alle Arbeiten</div>
            </div>
            <div className="scard">
              <div className="sico"><svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg></div>
              <div className="slbl">Notfallservice</div><div className="sval">24/7</div><div className="ssub">auf Anfrage</div>
            </div>
          </div>
        </div>
        <div className="uimg">
          <img src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80" alt="Team"/>
        </div>
      </section>

      {/* LEISTUNGEN */}
      <section id="leistungen">
        <div className="shead">
          <h2 className="stitle">Unsere Leistungen</h2>
          <p>Umfassende Bau- und Dienstleistungen für Privathaushalte und Unternehmen – präzise und zuverlässig ausgeführt.</p>
        </div>
        <div className="cgrid">
          <div className="ccard">
            <div className="cimg">
              <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80" alt="Baggerarbeiten"/>
              <span className="ctag">Erdarbeiten</span>
            </div>
            <div className="cbody"><h3>Baggerarbeiten</h3><p>Professionelle Erdarbeiten und Aushub für Bauprojekte jeder Größenordnung.</p></div>
          </div>
          <div className="ccard">
            <div className="cimg">
              <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80" alt="Hausmeisterservice"/>
              <span className="ctag">Objektbetreuung</span>
            </div>
            <div className="cbody"><h3>Hausmeisterservice &amp; Objektbetreuung</h3><p>Zuverlässige Betreuung Ihrer Immobilie – Wartung und Pflege.</p></div>
          </div>
          <div className="ccard">
            <div className="cimg">
              <img src="https://images.unsplash.com/photo-1509923952002-0ff39fc99492?w=600&q=80" alt="Pflasterarbeiten"/>
              <span className="ctag">Langlebig</span>
            </div>
            <div className="cbody"><h3>Pflasterarbeiten</h3><p>Robuste Pflasterlösungen für Einfahrten, Wege und Außenflächen.</p></div>
          </div>
          <div className="ccard">
            <div className="cimg">
              <img src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&q=80" alt="Baugerätevermietung"/>
              <span className="ctag">Vermietung</span>
            </div>
            <div className="cbody"><h3>Baugerätevermietung</h3><p>Modernes Baugerät tages- oder wochenweise – flexibel und einsatzbereit.</p></div>
          </div>
          <div className="ccard">
            <div className="cimg">
              <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80" alt="Abrissarbeiten"/>
              <span className="ctag">Rückbau</span>
            </div>
            <div className="cbody"><h3>Abrissarbeiten</h3><p>Kontrollierter Rückbau von Gebäuden – sicher und fachgerecht.</p></div>
          </div>
          <div className="ccard">
            <div className="cimg" style={{background:'linear-gradient(135deg,#2d6a4f,#40916c)',display:'flex',alignItems:'center',justifyContent:'center',flexDirection:'column',gap:'8px',color:'#a8d5be',fontSize:'.82rem',textAlign:'center',padding:'16px'}}>
              <svg style={{width:'36px',height:'36px',fill:'#a8d5be'}} viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>
              Eigenes Bild einfügen
            </div>
            <div className="cbody"><h3>Weitere Leistungen</h3><p>Sprechen Sie uns an – wir finden die passende Lösung für Ihr Projekt.</p></div>
          </div>
        </div>
      </section>

      {/* VORTEILE */}
      <section id="vorteile">
        <h2 className="stitle">Warum Thomas Fernkorn<br/>Baudienstleistungen?</h2>
        <p className="vintro">Wir verbinden handwerkliche Erfahrung mit modernen Maschinen und persönlichem Einsatz.</p>
        <div className="vgrid">
          <div className="vcard">
            <div className="vico"><svg viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/></svg></div>
            <h3>Zuverlässigkeit</h3>
            <p>Pünktliche Ausführung und verlässliche Kommunikation – wir halten, was wir versprechen.</p>
          </div>
          <div className="vcard">
            <div className="vico"><svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/></svg></div>
            <h3>Qualität &amp; Sicherheit</h3>
            <p>Alle Arbeiten nach höchsten Standards mit professionellem Gerät – sauber und nachhaltig.</p>
          </div>
          <div className="vcard">
            <div className="vico"><svg viewBox="0 0 24 24"><path d="M16 11c1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 3-1.34 3-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg></div>
            <h3>Persönlicher Service</h3>
            <p>Direkter Ansprechpartner, ehrliche Beratung und individuelle Lösungen für jedes Projekt.</p>
          </div>
        </div>
      </section>

      {/* PORTFOLIO VORHER / NACHHER */}
      <section id="portfolio">
        <div className="shead">
          <h2 className="stitle">Bewährte Exzellenz in jedem Projekt</h2>
          <p>Unser Portfolio zeigt abgeschlossene Projekte und unser Engagement für Qualität und Präzision.</p>
        </div>

        <div className="pnbox">
          <div className="pnlabels"><span className="pnlabel">Vorher</span><span className="pnlabel">Nachher</span></div>
          <div className="pntext">
            <p>Der alte Bereich war in schlechtem Zustand und entsprach nicht mehr den Anforderungen.</p>
            <p>Nach unserer Arbeit: sauber, stabil und langlebig ausgeführt – zur vollsten Zufriedenheit des Kunden.</p>
          </div>
          <div className="pnimgs">
            <div className="imgph">
              <svg viewBox="0 0 24 24"><path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/></svg>
              Vorher-Bild einfügen
            </div>
            <div className="imgph">
              <svg viewBox="0 0 24 24"><path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/></svg>
              Nachher-Bild einfügen
            </div>
          </div>
        </div>

        <div className="pnbox">
          <div className="pnlabels"><span className="pnlabel">Vorher</span><span className="pnlabel">Nachher</span></div>
          <div className="pntext">
            <p>Unzureichende Ausführung führte zu Problemen und erhöhtem Wartungsaufwand.</p>
            <p>Nach der Sanierung: alle Probleme behoben, Qualität deutlich verbessert und langfristig gesichert.</p>
          </div>
          <div className="pnimgs">
            <div className="imgph">
              <svg viewBox="0 0 24 24"><path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/></svg>
              Vorher-Bild einfügen
            </div>
            <div className="imgph">
              <svg viewBox="0 0 24 24"><path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/></svg>
              Nachher-Bild einfügen
            </div>
          </div>
        </div>
      </section>

      {/* PROZESS */}
      <section id="prozess">
        <h2 className="stitle">Einfache Schritte zu einem<br/>starken Ergebnis</h2>
        <div className="prozgrid">
          <div className="prozcard">
            <div className="proznum">Schritt Eins</div>
            <h3>Erstberatung</h3>
            <p>Wir beginnen mit einer ausführlichen Besprechung, um Ihre Bedürfnisse zu verstehen und die Situation vor Ort zu beurteilen.</p>
            <hr className="prozhr"/>
            <span className="proztag">Besuch vor Ort – Anforderungsanalyse</span>
          </div>
          <div className="prozcard">
            <div className="proznum">Schritt Zwei</div>
            <h3>Detaillierte Schätzung</h3>
            <p>Sie erhalten einen transparenten, unverbindlichen Kostenvoranschlag, der den Leistungsumfang und die Kosten klar aufzeigt.</p>
            <hr className="prozhr"/>
            <span className="proztag">Klare Preise – Keine versteckten Gebühren</span>
          </div>
          <div className="prozcard">
            <div className="proznum">Schritt Drei</div>
            <h3>Professionelle Ausführung</h3>
            <p>Unser erfahrenes Team führt das Projekt präzise und effizient aus, um Störungen in Ihrem Alltag zu minimieren.</p>
            <hr className="prozhr"/>
            <span className="proztag">Erfahrenes Team – Pünktlich fertig</span>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq">
        <div className="faqinner">
          <div>
            <h2 className="stitle">Wissenswertes</h2>
            <p className="stxt">Wir haben die wichtigsten Fragen zusammengestellt, um Ihnen klare und hilfreiche Antworten zu geben.</p>
            <div className="faqbox">
              <div className="favatar">
                <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/></svg>
              </div>
              <h3>Haben Sie weitere Fragen?</h3>
              <p>Bei allen Fragen rund um Ihre Bauprojekte rufen Sie uns einfach an – wir beraten Sie gerne.</p>
              <a href="tel:01751654192" className="ftel">
                <svg viewBox="0 0 24 24"><path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C9.61 21 3 14.39 3 6a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1.02l-2.2 2.2z"/></svg>
                0175 1654192
              </a>
              <a href="#kontakt" className="bprim" style={{display:'inline-block',fontSize:'.88rem',padding:'10px 20px'}}>Kontaktieren Sie uns</a>
            </div>
          </div>
          <div className="faqlist">
            {[
              { q: 'Wie lange dauert ein typisches Bauprojekt?', a: 'Das hängt vom Umfang des Projekts ab. Kleinere Arbeiten wie Pflasterungen sind oft in 1–3 Tagen erledigt, größere Baggerarbeiten oder Abrissprojekte können mehrere Wochen in Anspruch nehmen. Nach der Besichtigung erhalten Sie eine genaue Zeitplanung.' },
              { q: 'Geben Sie eine Garantie auf Ihre Arbeit?', a: 'Ja, wir stehen hinter unserer Arbeit. Auf alle ausgeführten Leistungen geben wir eine Gewährleistung. Details besprechen wir gerne im persönlichen Gespräch.' },
              { q: 'In welchem Gebiet sind Sie tätig?', a: 'Wir sind hauptsächlich im Raum Leinefelde-Worbis und dem gesamten Eichsfeld tätig. Für größere Projekte kommen wir auch in der weiteren Umgebung zum Einsatz – einfach anfragen.' },
              { q: 'Was kostet eine Erstberatung?', a: 'Die Erstberatung und Besichtigung vor Ort ist für Sie kostenlos und unverbindlich. Danach erhalten Sie einen transparenten Kostenvoranschlag.' },
              { q: 'Können Sie auch Baugeräte ohne Personal vermieten?', a: 'Ja, wir vermieten Baugeräte tages- oder wochenweise – mit oder ohne Bedienpersonal. Die Geräte sind stets gewartet und einsatzbereit.' },
              { q: 'Was passiert im Notfall?', a: 'Bei dringenden Fällen sind wir auf Anfrage auch außerhalb der regulären Arbeitszeiten erreichbar. Rufen Sie uns einfach an und wir besprechen das weitere Vorgehen.' },
            ].map((faq, i) => (
              <div key={i} className={`faqitem ${openFaq === i ? 'open' : ''}`}>
                <div className="faqq" onClick={() => toggleFaq(i)}>
                  {faq.q}
                  <svg viewBox="0 0 24 24"><path d="M19 13H5v-2h14v2z"/><path d="M12 19V5" stroke="currentColor" strokeWidth="2"/></svg>
                </div>
                <div className="faqa">{faq.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KONTAKT */}
      <section id="kontakt">
        <div className="kform">
          <h2>Erzählen Sie uns von Ihrem Projekt</h2>
          <div className="frow">
            <div className="fg"><label>Vorname</label><input type="text" placeholder="Max"/></div>
            <div className="fg"><label>Nachname</label><input type="text" placeholder="Mustermann"/></div>
          </div>
          <div className="fg"><label>Telefon</label><input type="tel" placeholder="0175 123456"/></div>
          <div className="fg"><label>E-Mail</label><input type="email" placeholder="max@beispiel.de"/></div>
          <div className="fg">
            <label>Benötigte Leistung</label>
            <select defaultValue="">
              <option value="">Wählen Sie eine Option</option>
              <option>Baggerarbeiten</option>
              <option>Hausmeisterservice &amp; Objektbetreuung</option>
              <option>Pflasterarbeiten</option>
              <option>Baugerätevermietung</option>
              <option>Abrissarbeiten</option>
              <option>Sonstiges</option>
            </select>
          </div>
          <div className="fg"><label>Nachricht</label><textarea placeholder="Beschreiben Sie kurz Ihr Projekt..."></textarea></div>
          <button className="bsub">Anfrage senden</button>
        </div>
        <div className="kinfo">
          <h2>Kontaktieren Sie Thomas Fernkorn Baudienstleistungen</h2>
          <p>Bereit für Ihr Bauprojekt? Füllen Sie das Formular aus oder kontaktieren Sie uns direkt – wir melden uns schnell zurück.</p>
          <div className="kperks">
            <div className="kperk"><svg viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/></svg> Transparente Preise</div>
            <div className="kperk"><svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/></svg> Expertenberatung</div>
            <div className="kperk"><svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg> Zufriedenheitsgarantie</div>
          </div>
          <div className="kdiv">
            <p>Telefon</p>
            <a href="tel:01751654192">0175 1654192</a>
            <p>E-Mail</p>
            <a href="mailto:Info.thomasfernkorn@gmail.com">Info.thomasfernkorn@gmail.com</a>
            <p>Adresse</p>
            <span>Sommerbergstraße 1<br/>37339 Leinefelde-Worbis</span>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <section id="footer">
        <div className="footergrid">
          <div className="fadrs">
            <p>Hauptsitz</p>
            <h2>Sommerbergstraße 1,<br/>37339 Leinefelde-Worbis,<br/>Deutschland</h2>
            <div className="fdtl">
              <p>Telefon</p>
              <a href="tel:01751654192">0175 1654192</a>
              <p>E-Mail</p>
              <a href="mailto:Info.thomasfernkorn@gmail.com" style={{fontSize:'1rem'}}>Info.thomasfernkorn@gmail.com</a>
            </div>
          </div>
          <div className="fmap">
            <iframe
              src="https://www.openstreetmap.org/export/embed.html?bbox=10.2,51.37,10.4,51.47&layer=mapnik&marker=51.39,10.34"
              allowFullScreen 
              loading="lazy">
            </iframe>
          </div>
        </div>
        <div className="fbot">
          <span>© 2026 Thomas Fernkorn Baudienstleistungen. Alle Rechte vorbehalten.</span>
          <div style={{display:'flex',gap:'20px'}}>
            <a href="#">Impressum</a>
            <a href="#">Datenschutz</a>
          </div>
        </div>
      </section>
    </>
  )
}
