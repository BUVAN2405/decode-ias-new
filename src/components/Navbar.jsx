import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { ACADEMY, NAV_LINKS } from '../data/academyData';
import { MEGA_MENU_CONFIG } from '../data/megaMenuData';

export function Navbar({ onNavigate, onOpenAction, onOpenProgramme, onOpenPublication, onOpenTrack }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMega, setActiveMega] = useState(null);
  const closeTimerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveMega(null);
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const cancelClose = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openMega = (href) => {
    cancelClose();
    if (window.matchMedia('(min-width: 1121px)').matches) {
      setActiveMega(href);
    }
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimerRef.current = setTimeout(() => {
      setActiveMega(null);
    }, 140);
  };

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    setActiveMega(null);
    onNavigate(href);
  };

  const handleMegaItemClick = (e, item) => {
    setActiveMega(null);
    if (item.action) {
      e.preventDefault();
      onOpenAction(item.action);
      return;
    }
    if (item.drawerType === 'programme' && item.payload && onOpenProgramme) {
      e.preventDefault();
      onOpenProgramme(item.payload);
      return;
    }
    if (item.drawerType === 'publication' && item.payload && onOpenPublication) {
      e.preventDefault();
      onOpenPublication(item.payload);
      return;
    }
    if (item.drawerType === 'track' && item.payload && onOpenTrack) {
      e.preventDefault();
      onOpenTrack(item.payload);
      return;
    }
    if (item.href) {
      e.preventDefault();
      onNavigate(item.href);
    }
  };

  const currentMega = activeMega ? MEGA_MENU_CONFIG[activeMega] : null;

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header
        className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${activeMega ? 'navbar--mega-open' : ''}`}
        onMouseLeave={scheduleClose}
      >
        <div className="navbar__inner">
          <a
            href="#hero"
            className="navbar__brand"
            onClick={(e) => handleLinkClick(e, '#hero')}
            aria-label={`${ACADEMY.fullTitle} home`}
          >
            <img
              src="/images/dcode-mark.png"
              alt="D'code IAS Academy emblem"
              className="navbar__logo-mark"
            />
            <span className="navbar__brand-text">
              <span>{ACADEMY.name}</span>
              <span>{ACADEMY.subname}</span>
            </span>
          </a>

          <nav className="navbar__links" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeMega === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                  aria-expanded={isActive}
                  aria-haspopup="true"
                  onMouseEnter={() => openMega(link.href)}
                  onFocus={() => openMega(link.href)}
                  onClick={(e) => handleLinkClick(e, link.href)}
                >
                  <span>{link.label}</span>
                  <ChevronDown
                    size={12}
                    className={`navbar__chevron ${isActive ? 'navbar__chevron--open' : ''}`}
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </nav>

          <div className="navbar__actions">
            <button
              type="button"
              className="navbar__cta"
              onMouseEnter={() => setActiveMega(null)}
              onClick={() => {
                setActiveMega(null);
                onOpenAction('enrol');
              }}
            >
              Enrol
            </button>
            <button
              type="button"
              className="navbar__menu-btn"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Full-width Desktop Mega Menu Panel */}
        <div
          className={`mega-panel ${currentMega ? 'mega-panel--open' : ''}`}
          aria-hidden={!currentMega}
          onMouseEnter={cancelClose}
          onMouseLeave={scheduleClose}
        >
          {currentMega && (
            <div className="mega-panel__inner" key={activeMega}>
              <div className="mega-panel__head">
                <span className="micro-label mega-panel__eyebrow">{currentMega.eyebrow}</span>
                <p className="mega-panel__headline">{currentMega.headline}</p>
              </div>

              <div className="mega-panel__grid">
                {currentMega.columns.map((col) => (
                  <div key={col.heading} className="mega-panel__col">
                    <h3 className="mega-panel__col-title">{col.heading}</h3>
                    <ul className="mega-panel__list">
                      {col.items.map((item) => (
                        <li key={item.label}>
                          <a
                            href={item.href || '#'}
                            className="mega-panel__item"
                            onClick={(e) => handleMegaItemClick(e, item)}
                          >
                            <span className="mega-panel__item-label">{item.label}</span>
                            {item.sub && (
                              <span
                                className={`mega-panel__item-sub ${item.numericSub ? 'mega-panel__item-sub--num' : ''}`}
                              >
                                {item.sub}
                              </span>
                            )}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                {/* Right Spotlight Card */}
                {currentMega.spotlight && (
                  <div className={`mega-spotlight mega-spotlight--${currentMega.spotlight.variant}`}>
                    {currentMega.spotlight.variant === 'image' && (
                      <div className="mega-spotlight__media">
                        <img
                          src={currentMega.spotlight.image}
                          alt={currentMega.spotlight.title}
                          className="mega-spotlight__img"
                        />
                      </div>
                    )}
                    {currentMega.spotlight.variant === 'logo' && (
                      <div className="mega-spotlight__logo-wrap">
                        <img
                          src={currentMega.spotlight.image}
                          alt="D'code IAS Academy"
                          className="mega-spotlight__logo"
                        />
                      </div>
                    )}
                    {currentMega.spotlight.stat && (
                      <span className="mega-spotlight__stat">{currentMega.spotlight.stat}</span>
                    )}
                    <div className="mega-spotlight__body">
                      <span className="micro-label mega-spotlight__eyebrow">
                        {currentMega.spotlight.eyebrow}
                      </span>
                      <h4 className="mega-spotlight__title">{currentMega.spotlight.title}</h4>
                      <p className="mega-spotlight__desc">{currentMega.spotlight.desc}</p>
                      <a
                        href={currentMega.spotlight.href || '#'}
                        className="mega-spotlight__cta"
                        onClick={(e) => handleMegaItemClick(e, currentMega.spotlight)}
                      >
                        {currentMega.spotlight.ctaLabel} <ArrowRight size={13} />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Subtle backdrop dimmer when mega menu is open */}
      <div
        className={`mega-backdrop ${currentMega ? 'mega-backdrop--open' : ''}`}
        aria-hidden="true"
        onMouseEnter={scheduleClose}
        onClick={() => setActiveMega(null)}
      />

      <div
        className={`mobile-menu ${menuOpen ? 'mobile-menu--open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="mobile-menu__links">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="mobile-menu__link"
              onClick={(e) => handleLinkClick(e, link.href)}
            >
              {link.label}
            </a>
          ))}
        </div>
        <button
          type="button"
          className="outline-pill-light"
          onClick={() => {
            setMenuOpen(false);
            onOpenAction('enrol');
          }}
        >
          Apply for 2027 Cohort
        </button>
      </div>
    </>
  );
}
