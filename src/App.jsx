import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ArrowLeft, ArrowRight, ArrowUpRight, Globe, Mail, Phone } from 'lucide-react';
import {
  ACADEMY,
  ADMISSION_CATEGORIES,
  ADMISSION_ITEMS,
  FACULTY_DEPARTMENTS,
  FEATURED_TRACKS,
  FOOTER_COLUMNS,
  LEARNING_FORMATS,
  MOSAIC_CARDS,
  PROGRAMME_TABS,
  PROGRAMMES,
  PUBLICATIONS,
  STATS,
  TOP_ACHIEVERS,
} from './data/academyData';
import { Navbar } from './components/Navbar';
import { ModalDrawer } from './components/ModalDrawer';
import { RadialFan, SunburstArc } from './components/RadialArtwork';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const rootRef = useRef(null);
  const lenisRef = useRef(null);
  const progViewportRef = useRef(null);
  const progTrackRef = useRef(null);
  const eventsGridRef = useRef(null);

  const [activeProgTab, setActiveProgTab] = useState('all');
  const [activeEventCat, setActiveEventCat] = useState('All Steps');
  const [drawerContent, setDrawerContent] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filteredProgrammes = useMemo(() => {
    if (activeProgTab === 'all') return PROGRAMMES;
    return PROGRAMMES.filter((p) => p.category === activeProgTab);
  }, [activeProgTab]);

  const filteredEvents = useMemo(() => {
    if (activeEventCat === 'All Steps') return ADMISSION_ITEMS;
    return ADMISSION_ITEMS.filter((e) => e.category === activeEventCat);
  }, [activeEventCat]);

  const leftAchievers = useMemo(
    () => TOP_ACHIEVERS.filter((t) => t.column === 'left'),
    []
  );
  const rightAchievers = useMemo(
    () => TOP_ACHIEVERS.filter((t) => t.column === 'right'),
    []
  );

  // Smooth anchor scrolling wired through Lenis
  const handleNavigate = (href) => {
    const target = document.querySelector(href);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.start();
      lenisRef.current.resize();
      lenisRef.current.scrollTo(target, { offset: -54, duration: 1.05, force: true });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openActionDrawer = (kind) => {
    setDrawerContent({ kind });
  };

  const openProgrammeDrawer = (prog) => {
    setDrawerContent({
      kind: 'detail',
      eyebrow: prog.tag.replace('/', ''),
      title: prog.title,
      meta: `${prog.meta}  ·  Fee: ${ACADEMY.feeNote}`,
      summary: prog.summary,
      bullets: prog.highlights,
      primaryLabel: 'Enquire About This Programme',
      onPrimaryAction: () => openActionDrawer('enrol'),
    });
  };

  const openPublicationDrawer = (pub) => {
    setDrawerContent({
      kind: 'detail',
      eyebrow: pub.tag,
      title: pub.title,
      meta: pub.meta,
      summary: pub.excerpt,
      bullets: pub.bullets,
      primaryLabel: 'Talk to a Counsellor',
      onPrimaryAction: () => openActionDrawer('counselling'),
    });
  };

  const openEventDrawer = (ev) => {
    setDrawerContent({
      kind: 'detail',
      eyebrow: ev.category,
      title: ev.title,
      meta: `${ev.date}  ·  ${ev.venue}`,
      summary: ev.summary,
      bullets: [
        `Phones: ${ACADEMY.phones.join(' · ')}`,
        `Email: ${ACADEMY.email}`,
        `${ACADEMY.hours.weekdays} · ${ACADEMY.hours.sunday}`,
      ],
      primaryLabel: 'Contact Admissions',
      onPrimaryAction: () => openActionDrawer('counselling'),
    });
  };

  const openTrackDrawer = (track) => {
    setDrawerContent({
      kind: 'detail',
      eyebrow: track.tag,
      title: track.title,
      meta: track.date,
      summary: `Available in Dual Mode (Online & Offline) at ${ACADEMY.address}. Fee structure: ${ACADEMY.feeNote}`,
      bullets: LEARNING_FORMATS,
      primaryLabel: 'Request Schedule & Fees',
      onPrimaryAction: () => openActionDrawer('enrol'),
    });
  };

  // Horizontal button scroll for Academic Programmes track
  const nudgeProgrammes = (dir) => {
    const vp = progViewportRef.current;
    if (!vp) return;
    vp.scrollBy({ left: dir * 360, behavior: 'smooth' });
  };

  // Master Lenis + GSAP + ScrollTrigger setup
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return undefined;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    const onLenisScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onLenisScroll);

    const rafTick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(rafTick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // 1. HERO: Fast crisp editorial arrival + scroll-linked image scale & masthead lift
      gsap.fromTo(
        '.hero__img',
        { scale: 1.09 },
        { scale: 1.0, duration: 1.35, ease: 'power3.out', clearProps: 'transform' }
      );
      gsap.from('.hero__reveal', {
        yPercent: 108,
        duration: 0.95,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.12,
      });

      gsap.to('.hero__media', {
        yPercent: 7,
        scale: 1.07,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.65,
        },
      });

      gsap.to('.hero__masthead-inner', {
        y: -14,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });

      // 2. BURGUNDY MANIFESTO (Frames 4s–6s): Line mask reveal + clipped mosaic + gentle opposing drift
      gsap.from('.manifesto__line', {
        yPercent: 105,
        duration: 0.9,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.manifesto__headline',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.utils.toArray('.mosaic__card').forEach((card, i) => {
        const img = card.querySelector('.mosaic__img');
        gsap.fromTo(
          card,
          { clipPath: 'inset(18% 0% 0% 0% round 12px)', y: 34 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 12px)',
            y: 0,
            duration: 1.0,
            ease: 'power3.out',
            delay: (i % 2) * 0.12,
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              once: true,
            },
          }
        );

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.18 },
            {
              scale: 1.04,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.7,
              },
            }
          );
        }
      });

      // Restrained opposing row drift echoing the staggered 4s -> 6s frames
      gsap.to('.mosaic__row--one', {
        yPercent: -5,
        ease: 'none',
        scrollTrigger: {
          trigger: '.mosaic',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.8,
        },
      });
      gsap.to('.mosaic__row--two', {
        yPercent: 4,
        ease: 'none',
        scrollTrigger: {
          trigger: '.mosaic',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.8,
        },
      });

      // 3. ACADEMIC PROGRAMMES (Frames 8s–12s): Crisp headline + staggered card entry
      gsap.from('.programmes__reveal', {
        yPercent: 105,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.programmes',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.prog-card', {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: '.programmes__viewport',
          start: 'top 85%',
          once: true,
        },
      });

      // 4. DEEP TEAL FACULTY (Frames 14s–16s): Alternating directional clip-path reveals + image zoom settle
      gsap.from('.faculty__line', {
        yPercent: 105,
        duration: 0.9,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.faculty__headline',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.utils.toArray('.faculty-row').forEach((row) => {
        const media = row.querySelector('.faculty-row__media');
        const img = row.querySelector('.faculty-row__img');
        const info = row.querySelector('.faculty-row__info');
        const isRight = row.classList.contains('faculty-row--media-right');

        if (media) {
          gsap.fromTo(
            media,
            {
              clipPath: isRight
                ? 'inset(0% 0% 0% 16% round 12px)'
                : 'inset(0% 16% 0% 0% round 12px)',
            },
            {
              clipPath: 'inset(0% 0% 0% 0% round 12px)',
              duration: 1.05,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: row,
                start: 'top 82%',
                once: true,
              },
            }
          );
        }

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.15 },
            {
              scale: 1.03,
              ease: 'none',
              scrollTrigger: {
                trigger: row,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.75,
              },
            }
          );
        }

        if (info) {
          gsap.from(info.children, {
            y: 26,
            opacity: 0,
            duration: 0.75,
            stagger: 0.07,
            ease: 'power3.out',
            clearProps: 'opacity,transform',
            scrollTrigger: {
              trigger: row,
              start: 'top 80%',
              once: true,
            },
          });
        }
      });

      // 5. STATS STRIP (Frame 18s top): Rolling numbers + top hairline draw
      gsap.utils.toArray('.stat-item').forEach((item, i) => {
        const numEl = item.querySelector('.stat-item__number');
        const target = Number(numEl?.dataset?.target || 0);
        const suffix = numEl?.dataset?.suffix || '';
        const counter = { val: 0 };

        if (numEl) {
          gsap.to(counter, {
            val: target,
            duration: 1.45,
            delay: i * 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.stats-band',
              start: 'top 84%',
              once: true,
            },
            onUpdate: () => {
              numEl.textContent = `${Math.round(counter.val).toLocaleString()}${suffix}`;
            },
          });
        }
      });

      // 6. ACADEMY LIFE (Frames 18s–20s): Crimson fan rotation + panoramic curtain reveal
      gsap.from('.academy-life__line', {
        yPercent: 105,
        duration: 0.9,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.academy-life__headline',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.fromTo(
        '.academy-life__art',
        { rotation: -12, scale: 0.92 },
        {
          rotation: 10,
          scale: 1.04,
          ease: 'none',
          scrollTrigger: {
            trigger: '.academy-life',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.85,
          },
        }
      );

      gsap.fromTo(
        '.academy-life__media',
        { clipPath: 'inset(10% 4% 0% 4% round 14px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 0px)',
          ease: 'none',
          scrollTrigger: {
            trigger: '.academy-life__media',
            start: 'top 92%',
            end: 'top 28%',
            scrub: 0.65,
          },
        }
      );

      gsap.fromTo(
        '.academy-life__img',
        { scale: 1.16 },
        {
          scale: 1.02,
          ease: 'none',
          scrollTrigger: {
            trigger: '.academy-life__media',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        }
      );

      // 7. PUBLICATIONS (Frame 22s): Staggered clipped image reveals
      gsap.utils.toArray('.pub-card__media').forEach((media, i) => {
        gsap.fromTo(
          media,
          { clipPath: 'inset(22% 0% 0% 0% round 12px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 12px)',
            duration: 0.9,
            delay: i * 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.publications__grid',
              start: 'top 84%',
              once: true,
            },
          }
        );
      });

      // 8. TESTIMONIALS STICKY SPLIT (Frames 24s–26s): Progress bar + subtle opposing column glide
      gsap.to('.testimonials__progress-bar', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '.testimonials',
          start: 'top 65%',
          end: 'bottom 70%',
          scrub: 0.4,
        },
      });

      if (window.matchMedia('(min-width: 901px)').matches) {
        gsap.fromTo(
          '.testimonials__col--left',
          { yPercent: 2 },
          {
            yPercent: -3,
            ease: 'none',
            scrollTrigger: {
              trigger: '.testimonials__grid',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.75,
            },
          }
        );
        gsap.fromTo(
          '.testimonials__col--right',
          { yPercent: 7 },
          {
            yPercent: -6,
            ease: 'none',
            scrollTrigger: {
              trigger: '.testimonials__grid',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.75,
            },
          }
        );
      }

      gsap.from('.t-card', {
        y: 34,
        opacity: 0,
        duration: 0.78,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: '.testimonials__grid',
          start: 'top 85%',
          once: true,
        },
      });

      // 9. EVENTS (Frame 28s): Staggered reveal
      gsap.from('.events__reveal', {
        yPercent: 105,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.events',
          start: 'top 82%',
          once: true,
        },
      });

      // 10. NEWS & ARTICLES (Frame 30s): Rotating sunburst seam + staggered cards
      gsap.to('.news__sunburst', {
        rotation: 55,
        ease: 'none',
        scrollTrigger: {
          trigger: '.news',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.85,
        },
      });

      gsap.from('.news-card', {
        y: 28,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: '.news__grid',
          start: 'top 86%',
          once: true,
        },
      });
    }, rootRef);

    // Pause background Lenis when modal drawer is open
    return () => {
      ctx.revert();
      lenis.off('scroll', onLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
      gsap.ticker.remove(rafTick);
    };
  }, []);

  // Lock Lenis scroll cleanly when drawer or mobile menu opens
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (drawerContent || mobileMenuOpen) lenis.stop();
    else lenis.start();
  }, [drawerContent, mobileMenuOpen]);

  // Crisp re-stagger animation when switching Programme category tabs
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const track = progTrackRef.current;
    const vp = progViewportRef.current;
    if (vp) vp.scrollTo({ left: 0, behavior: 'auto' });
    if (!track) return;
    const cards = track.querySelectorAll('.prog-card');
    gsap.fromTo(
      cards,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.45, stagger: 0.055, ease: 'power3.out', clearProps: 'opacity,transform' }
    );
  }, [activeProgTab]);

  // Crisp re-stagger animation when switching Event filters
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const grid = eventsGridRef.current;
    if (!grid) return;
    const cards = grid.querySelectorAll('.event-card');
    gsap.fromTo(
      cards,
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.42, stagger: 0.05, ease: 'power3.out', clearProps: 'opacity,transform' }
    );
  }, [activeEventCat]);

  return (
    <div ref={rootRef}>
      <Navbar
        onNavigate={handleNavigate}
        onOpenAction={openActionDrawer}
        onOpenProgramme={openProgrammeDrawer}
        onOpenPublication={openPublicationDrawer}
        onOpenTrack={openTrackDrawer}
        onMobileMenuChange={setMobileMenuOpen}
      />

      <main id="main-content">
        {/* ==================== 1. HERO (Frame 2s — Custom Cutout Shape) ==================== */}
        <section id="hero" className="hero" aria-label="Introduction">
          <div className="hero__frame">
            <div className="hero__visual">
              <div className="hero__media">
                <img
                  src="/images/hero-campus.jpg"
                  alt="Civil services scholar holding a notebook under sunlit classical academy colonnade"
                  className="hero__img"
                />
              </div>
              <div className="hero__scrim" aria-hidden="true" />
              {/* Mobile-only concave cutout shoulder that merges cleanly into the masthead below */}
              <div className="hero__mobile-notch" aria-hidden="true" />
            </div>

            <div className="hero__masthead">
              <div className="hero__masthead-inner">
                <h1 className="hero__title">
                  <span className="reveal-mask">
                    <span className="reveal-line hero__reveal">{ACADEMY.name}</span>
                  </span>
                  <span className="reveal-mask">
                    <span className="reveal-line hero__reveal">{ACADEMY.subname}</span>
                  </span>
                </h1>
                <p className="hero__sub">{ACADEMY.tagline}</p>
              </div>
            </div>

            <button
              type="button"
              className="hero__scroll-cue"
              onClick={() => handleNavigate('#programmes')}
            >
              Explore Programmes <ArrowRight size={14} />
            </button>
          </div>
        </section>

        {/* ==================== 2. BURGUNDY MANIFESTO & MOSAIC (Frames 4s–6s) ==================== */}
        <section id="manifesto" className="manifesto" aria-labelledby="manifesto-heading">
          <div className="manifesto__art" aria-hidden="true">
            <RadialFan stroke="#FFFFFF" opacity={0.32} count={24} />
          </div>

          <div className="container">
            <div className="manifesto__header">
              <span className="micro-label manifesto__label">
                About · Est. {ACADEMY.established} · {ACADEMY.rating}
              </span>
              <h2 id="manifesto-heading" className="manifesto__headline">
                <span className="reveal-mask">
                  <span className="reveal-line manifesto__line">Skill-building for</span>
                </span>
                <span className="reveal-mask">
                  <span className="reveal-line manifesto__line">UPSC &amp; TNPSC with</span>
                </span>
                <span className="reveal-mask">
                  <span className="reveal-line manifesto__line">mentored discipline</span>
                </span>
              </h2>
            </div>

            <div className="mosaic">
              <div className="mosaic__row mosaic__row--one">
                {MOSAIC_CARDS.slice(0, 2).map((card, idx) => (
                  <article
                    key={card.id}
                    className={`mosaic__card ${idx === 0 ? 'mosaic__card--r1a' : 'mosaic__card--r1b'}`}
                  >
                    <img src={card.image} alt={card.label} className="mosaic__img" />
                    <div className="mosaic__scrim" aria-hidden="true" />
                    <div className="mosaic__meta">
                      <h3 className="mosaic__title">{card.label}</h3>
                      <p className="mosaic__caption">{card.caption}</p>
                    </div>
                  </article>
                ))}
              </div>

              <div className="mosaic__row mosaic__row--two">
                {MOSAIC_CARDS.slice(2, 4).map((card, idx) => (
                  <article
                    key={card.id}
                    className={`mosaic__card ${idx === 0 ? 'mosaic__card--r2a' : 'mosaic__card--r2b'}`}
                  >
                    <img src={card.image} alt={card.label} className="mosaic__img" />
                    <div className="mosaic__scrim" aria-hidden="true" />
                    <div className="mosaic__meta">
                      <h3 className="mosaic__title">{card.label}</h3>
                      <p className="mosaic__caption">{card.caption}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 3. ACADEMIC PROGRAMMES — IVORY (Frames 8s–12s) ==================== */}
        <section id="programmes" className="programmes" aria-labelledby="programmes-heading">
          <div className="container">
            <div className="programmes__head">
              <div>
                <h2 id="programmes-heading" className="display-heading programmes__title">
                  <span className="reveal-mask">
                    <span className="reveal-line programmes__reveal">Courses &amp; Programs</span>
                  </span>
                </h2>
                <p className="programmes__desc">
                  Dual-mode (Online &amp; Offline) UPSC Foundation, Mains Answer Writing, Test Series, six Optional Subjects, 2027–2028 tracks, and TNPSC Group 1, 2 &amp; 4.
                </p>
              </div>
            </div>

            <div className="programmes__controls">
              <div className="programmes__tabs" role="tablist" aria-label="Filter programmes">
                {PROGRAMME_TABS.map((tab) => {
                  const isActive = activeProgTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`programmes__tab ${isActive ? 'programmes__tab--active' : ''}`}
                      onClick={() => setActiveProgTab(tab.id)}
                    >
                      <span>/</span>
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="programmes__arrows" aria-label="Scroll programmes">
                <button
                  type="button"
                  className="icon-circle-btn"
                  aria-label="Scroll left"
                  onClick={() => nudgeProgrammes(-1)}
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  className="icon-circle-btn"
                  aria-label="Scroll right"
                  onClick={() => nudgeProgrammes(1)}
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>

          <div ref={progViewportRef} className="programmes__viewport">
            <div ref={progTrackRef} className="programmes__track">
              {filteredProgrammes.map((prog) => (
                <button
                  key={prog.id}
                  type="button"
                  className="prog-card"
                  onClick={() => openProgrammeDrawer(prog)}
                >
                  <div>
                    <h3 className="prog-card__title">{prog.title}</h3>
                    <p className="prog-card__meta">{prog.meta}</p>
                  </div>
                  <div className="prog-card__footer">
                    <span className="prog-card__pill">{prog.tag}</span>
                    <span className="prog-card__arrow" aria-hidden="true">
                      <ArrowRight size={14} />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== 4. DISTINGUISHED FACULTY — DEEP TEAL (Frames 14s–16s) ==================== */}
        <section id="faculty" className="faculty" aria-labelledby="faculty-heading">
          <div className="container">
            <div className="faculty__header">
              <span className="micro-label faculty__label">Faculty</span>
              <h2 id="faculty-heading" className="faculty__headline">
                <span className="reveal-mask">
                  <span className="reveal-line faculty__line">Our skilled faculty</span>
                </span>
                <span className="reveal-mask">
                  <span className="reveal-line faculty__line">helps aspirants in</span>
                </span>
                <span className="reveal-mask">
                  <span className="reveal-line faculty__line">many disciplines</span>
                </span>
              </h2>
            </div>

            <div className="faculty__list">
              {FACULTY_DEPARTMENTS.map((dept) => (
                <article
                  key={dept.id}
                  className={`faculty-row faculty-row--${dept.align}`}
                >
                  <div className="faculty-row__media">
                    <img src={dept.image} alt={dept.title} className="faculty-row__img" />
                  </div>
                  <div className="faculty-row__info">
                    <span className="faculty-row__pill">{dept.badge}</span>
                    <h3 className="faculty-row__title">{dept.title}</h3>
                    <p className="faculty-row__desc">{dept.description}</p>
                    <div className="faculty-row__lead">
                      <strong>{dept.lead}</strong>
                      <span>{dept.role}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="faculty__cta-wrap">
              <button
                type="button"
                className="outline-pill-light"
                onClick={() => openActionDrawer('faculty')}
              >
                Meet All 7 Faculty <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </section>

        {/* ==================== 5. IMPACT STATS — WHITE (Frame 18s top) ==================== */}
        <section className="stats-band" aria-label="Academy outcomes">
          <div className="container">
            <div className="stats-grid">
              {STATS.map((stat) => (
                <div key={stat.id} className="stat-item">
                  <div className="stat-item__value-row">
                    <span
                      className="stat-item__number"
                      data-target={stat.target}
                      data-suffix={stat.suffix}
                    >
                      {stat.target.toLocaleString()}
                      {stat.suffix}
                    </span>
                    <span className="stat-item__label">{stat.label}</span>
                  </div>
                  <p className="stat-item__desc">{stat.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== 6. ACADEMY LIFE — OBSIDIAN BLACK (Frames 18s–20s) ==================== */}
        <section id="academy-life" className="academy-life" aria-labelledby="academy-life-heading">
          <div className="container">
            <div className="academy-life__top">
              <div className="academy-life__art" aria-hidden="true">
                <RadialFan stroke="#C81B41" opacity={0.8} count={32} />
              </div>
              <span className="micro-label academy-life__label">Learning Modes</span>
              <div className="academy-life__copy">
                <h2 id="academy-life-heading" className="academy-life__headline">
                  <span className="reveal-mask">
                    <span className="reveal-line academy-life__line">Dual mode</span>
                  </span>
                  <span className="reveal-mask">
                    <span className="reveal-line academy-life__line">online &amp; offline</span>
                  </span>
                  <span className="reveal-mask">
                    <span className="reveal-line academy-life__line">preparation.</span>
                  </span>
                </h2>
                <p className="academy-life__sub">
                  {LEARNING_FORMATS.join(' · ')}.
                </p>
              </div>
            </div>
          </div>

          <div className="academy-life__media">
            <img
              src="/images/academy-life-wide.jpg"
              alt="Three civil services aspirants walking together along the sunlit tree-lined campus walkway"
              className="academy-life__img"
            />
          </div>
        </section>

        {/* ==================== 7. CURRICULUM & STUDY PILLARS — WHITE (Frame 22s) ==================== */}
        <section id="publications" className="publications" aria-labelledby="publications-heading">
          <div className="container">
            <div className="publications__head">
              <h2 id="publications-heading" className="display-heading publications__title">
                Curriculum &amp;<br />Skill Pillars
              </h2>
              <p className="publications__intro">
                Structured General Studies foundations, daily answer writing, six specialist optional subjects, and exam-aligned Prelims and Mains testing at D&apos;code IAS Academy.
              </p>
            </div>

            <div className="publications__grid">
              {PUBLICATIONS.map((pub) => (
                <button
                  key={pub.id}
                  type="button"
                  className="pub-card"
                  onClick={() => openPublicationDrawer(pub)}
                >
                  <div className="pub-card__media">
                    <img src={pub.image} alt={pub.title} className="pub-card__img" />
                  </div>
                  <span className="pub-card__tag">{pub.tag}</span>
                  <h3 className="pub-card__title">{pub.title}</h3>
                  <span className="pub-card__meta">{pub.meta}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== 8. STICKY SPLIT TOP ACHIEVERS — BLACK (Frames 24s–26s) ==================== */}
        <section id="testimonials" className="testimonials" aria-labelledby="testimonials-heading">
          <div className="testimonials__art" aria-hidden="true">
            <RadialFan stroke="#C81B41" opacity={0.42} count={26} />
          </div>

          <div className="container">
            <div className="testimonials__layout">
              <div className="testimonials__sticky">
                <span className="micro-label testimonials__label">Results · {ACADEMY.rating}</span>
                <h2 id="testimonials-heading" className="testimonials__heading">
                  <em>Top Achievers</em>
                  <span>Roll of Honour</span>
                </h2>
                <p className="testimonials__note">
                  UPSC IAS (CSE) and UPSC IFoS rank holders mentored by {ACADEMY.founder.name} and the D&apos;code IAS Academy faculty team.
                </p>
                <div className="testimonials__progress" aria-hidden="true">
                  <div className="testimonials__progress-bar" />
                </div>
              </div>

              <div className="testimonials__grid">
                <div className="testimonials__col testimonials__col--left">
                  {leftAchievers.map((item) => (
                    <article key={item.id} className="t-card t-card--achiever">
                      <div className="t-card__achiever-top">
                        <span className="t-card__exam-pill">{item.exam}</span>
                        <span className="t-card__rank-display">{item.rank}</span>
                      </div>
                      <div className="t-card__author">
                        <span
                          className="t-card__avatar"
                          style={{ background: item.accent }}
                          aria-hidden="true"
                        >
                          {item.initials}
                        </span>
                        <div>
                          <strong className="t-card__name">{item.name}</strong>
                          <span className="t-card__rank">{item.exam} · {item.rank}</span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                <div className="testimonials__col testimonials__col--right">
                  {rightAchievers.map((item) => (
                    <article key={item.id} className="t-card t-card--achiever">
                      <div className="t-card__achiever-top">
                        <span className="t-card__exam-pill">{item.exam}</span>
                        <span className="t-card__rank-display">{item.rank}</span>
                      </div>
                      <div className="t-card__author">
                        <span
                          className="t-card__avatar"
                          style={{ background: item.accent }}
                          aria-hidden="true"
                        >
                          {item.initials}
                        </span>
                        <div>
                          <strong className="t-card__name">{item.name}</strong>
                          <span className="t-card__rank">{item.exam} · {item.rank}</span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 9. ADMISSIONS PROCESS — IVORY (Frame 28s) ==================== */}
        <section id="events" className="events" aria-labelledby="events-heading">
          <div className="container">
            <div className="events__top">
              <span className="micro-label events__label">Admissions Process</span>
              <h2 id="events-heading" className="display-heading events__headline">
                <span className="reveal-mask">
                  <span className="reveal-line events__reveal">Five Steps to</span>
                </span>
                <span className="reveal-mask">
                  <span className="reveal-line events__reveal">Begin Your Batch</span>
                </span>
              </h2>
            </div>

            <div className="events__body">
              <div className="events__filters" role="group" aria-label="Filter admissions and academy details">
                {ADMISSION_CATEGORIES.map((cat) => {
                  const isActive = activeEventCat === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      className={`events__filter-btn ${isActive ? 'events__filter-btn--active' : ''}`}
                      onClick={() => setActiveEventCat(cat)}
                      aria-pressed={isActive}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              <div ref={eventsGridRef} className="events__grid">
                {filteredEvents.map((ev) => (
                  <button
                    key={ev.id}
                    type="button"
                    className="event-card"
                    onClick={() => openEventDrawer(ev)}
                  >
                    <div>
                      <div className="event-card__meta">
                        <span className="event-card__date">{ev.date}</span>
                        <span className="event-card__pill">{ev.category}</span>
                      </div>
                      <h3 className="event-card__title">{ev.title}</h3>
                      <p className="event-card__summary">{ev.summary}</p>
                    </div>
                    <div className="event-card__footer">
                      <span className="event-card__venue">{ev.venue}</span>
                      <span className="event-card__arrow" aria-hidden="true">
                        <ArrowRight size={14} />
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 10. FEATURED TRACKS — WHITE (Frame 30s) ==================== */}
        <section id="news" className="news" aria-labelledby="news-heading">
          <div className="news__sunburst" aria-hidden="true">
            <SunburstArc stroke="#9E0B2B" rays={44} />
          </div>

          <div className="container">
            <div className="news__head">
              <h2 id="news-heading" className="display-heading news__title">
                Specialised Tracks
              </h2>
              <p className="news__sub">
                Dedicated 2027 &amp; 2028 UPSC cycles and TNPSC Group 1, 2 &amp; 4 batches delivered in dual mode (Online &amp; Offline).
              </p>
            </div>

            <div className="news__grid">
              {FEATURED_TRACKS.map((article) => (
                <button
                  key={article.id}
                  type="button"
                  className="news-card"
                  onClick={() =>
                    setDrawerContent({
                      kind: 'detail',
                      eyebrow: article.tag.replace('/', ''),
                      title: article.title,
                      meta: article.date,
                      summary: `Available in Dual Mode (Online & Offline) at ${ACADEMY.address}. Fee structure: ${ACADEMY.feeNote}`,
                      bullets: LEARNING_FORMATS,
                      primaryLabel: 'Request Schedule & Fees',
                      onPrimaryAction: () => openActionDrawer('enrol'),
                    })
                  }
                >
                  <div className="news-card__top">
                    <span className="news-card__pill">{article.tag}</span>
                    <span className="news-card__icon" aria-hidden="true">
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                  <div>
                    <h3 className="news-card__title">{article.title}</h3>
                    <span className="news-card__date">{article.date}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ==================== 11. ARCHITECTURAL FOOTER — BLACK (Frame 32s) ==================== */}
      <footer className="footer">
        <div className="container">
          <div className="footer__top">
            <div>
              <a
                href="#hero"
                className="footer__brand"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate('#hero');
                }}
                aria-label={`${ACADEMY.fullTitle} home`}
              >
                <span className="footer__logo-badge">
                  <img
                    src="/images/dcode-logo.png"
                    alt="D'code IAS Academy"
                    className="footer__logo-img"
                  />
                </span>
              </a>
              <p className="footer__contact">
                {ACADEMY.address}
                <br />
                {ACADEMY.email}
                <br />
                {ACADEMY.phones.join(' · ')}
                <br />
                {ACADEMY.hours.weekdays}
                <br />
                {ACADEMY.hours.sunday}
                <br />
                {ACADEMY.helpline}
              </p>
            </div>

            <div className="footer__nav">
              {FOOTER_COLUMNS.map((col) => (
                <div key={col.heading}>
                  <h3 className="footer__col-title">{col.heading}</h3>
                  <ul className="footer__list">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        {link.action ? (
                          <button
                            type="button"
                            className="footer__link"
                            onClick={() => openActionDrawer(link.action)}
                          >
                            {link.label}
                          </button>
                        ) : (
                          <a
                            href={link.href}
                            className="footer__link"
                            onClick={(e) => {
                              e.preventDefault();
                              handleNavigate(link.href);
                            }}
                          >
                            {link.label}
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="footer__ctas">
              <button
                type="button"
                className="footer__pill-btn"
                onClick={() => openActionDrawer('enrol')}
              >
                Enrol Now
              </button>
              <button
                type="button"
                className="footer__pill-btn"
                onClick={() => openActionDrawer('scholarship')}
              >
                Fee Details
              </button>
              <button
                type="button"
                className="footer__pill-btn"
                onClick={() => openActionDrawer('counselling')}
              >
                Counselling
              </button>
            </div>
          </div>

          <div className="footer__bottom">
            <span>© 2026 {ACADEMY.fullTitle}. {ACADEMY.rating}. All rights reserved.</span>
            <div className="footer__socials" aria-label="Academy channels">
              <a href={`mailto:${ACADEMY.email}`} className="footer__social-btn" aria-label="Email admissions">
                <Mail size={15} />
              </a>
              <a href={`tel:${ACADEMY.phones[0].replace(/\s+/g, '')}`} className="footer__social-btn" aria-label="Call admissions">
                <Phone size={15} />
              </a>
              <a href="#news" className="footer__social-btn" aria-label="YouTube lectures">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="5" width="20" height="14" rx="4" />
                  <polygon points="10 9 15 12 10 15 10 9" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a href="#publications" className="footer__social-btn" aria-label="Academy portal">
                <Globe size={15} />
              </a>
            </div>
          </div>
        </div>
      </footer>

      <ModalDrawer
        content={drawerContent}
        onClose={() => setDrawerContent(null)}
      />
    </div>
  );
}
