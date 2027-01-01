import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, Phone, X } from 'lucide-react';
import { ACADEMY, NAV_LINKS } from '../data/academyData';
import { MEGA_MENU_CONFIG } from '../data/megaMenuData';

export function Navbar({
  onNavigate,
  onOpenAction,
  onOpenProgramme,
  onOpenPublication,
  onOpenTrack,
  onMobileMenuChange,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMega, setActiveMega] = useState(null);
  const [expandedMobile, setExpandedMobile] = useState(null);
  const closeTimerRef = useRef(null);
  const lockedScrollYRef = useRef(0);
  const skipRestoreRef = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Hermetic scroll lock (iOS/Android/Desktop wheel + Lenis) while mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      lockedScrollYRef.current = window.scrollY;
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.top = `-${lockedScrollYRef.current}px`;
      document.body.style.left = '0';
      document.body.style.right = '0';
      document.body.style.width = '100%';
    } else {
      const wasFixed = document.body.style.position === 'fixed';
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.left = '';
      document.body.style.right = '';
      document.body.style.width = '';
      if (wasFixed && !skipRestoreRef.current) {
        window.scrollTo({ top: lockedScrollYRef.current, behavior: 'auto' });
      }
      skipRestoreRef.current = false;
      setExpandedMobile(null);
    }
    if (onMobileMenuChange) onMobileMenuChange(menuOpen);
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.left = '';
      document.body.style.right = '';
      document.body.style.width = '';
    };
  }, [menuOpen, onMobileMenuChange]);

  // Close mobile menu cleanly if resized up to desktop
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1121px)');
    const onChange = (e) => {
      if (e.matches) setMenuOpen(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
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

  const closeAllMenus = () => {
    setMenuOpen(false);
    setActiveMega(null);
    setExpandedMobile(null);
  };

  const unlockBodyScroll = (restore = false) => {
    const wasFixed = document.body.style.position === 'fixed';
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.left = '';
    document.body.style.right = '';
    document.body.style.width = '';
    if (wasFixed && restore) {
      window.scrollTo({ top: lockedScrollYRef.current, behavior: 'auto' });
    }
  };

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const wasOpen = menuOpen;
    if (wasOpen) {
      skipRestoreRef.current = true;
      unlockBodyScroll(false);
    }
    closeAllMenus();
    if (wasOpen) {
      setTimeout(() => onNavigate(href), 70);
    } else {
      onNavigate(href);
    }
  };

  const handleMegaItemClick = (e, item) => {
    const wasOpen = menuOpen;
    if (wasOpen && !item.action && !item.drawerType) {
      skipRestoreRef.current = true;
      unlockBodyScroll(false);
    }
    closeAllMenus();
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
      if (wasOpen) {
        setTimeout(() => onNavigate(item.href), 70);
      } else {
        onNavigate(item.href);
      }
    }
  };

  const currentMega = activeMega ? MEGA_MENU_CONFIG[activeMega] : null;

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header
        className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${activeMega ? 'navbar--mega-open' : ''} ${menuOpen ? 'navbar--mobile-open' : ''}`}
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
                closeAllMenus();
                onOpenAction('enrol');
              }}
            >
              Enrol
            </button>
            <button
              type="button"
              className={`navbar__menu-btn ${menuOpen ? 'navbar__menu-btn--open' : ''}`}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={19} strokeWidth={2} /> : <Menu size={19} strokeWidth={2} />}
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

      {/* Subtle backdrop dimmer when desktop mega menu is open */}
      <div
        className={`mega-backdrop ${currentMega ? 'mega-backdrop--open' : ''}`}
        aria-hidden="true"
        onMouseEnter={scheduleClose}
        onClick={() => setActiveMega(null)}
      />

      {/* Optimized Mobile / Tablet Navigation Drawer with Expandable Accordions */}
      <nav
        id="mobile-navigation"
        className={`mobile-menu ${menuOpen ? 'mobile-menu--open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <div
          className="mobile-menu__scroll"
          data-lenis-prevent
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
        >
          <div className="mobile-menu__list">
            {NAV_LINKS.map((link) => {
              const cfg = MEGA_MENU_CONFIG[link.href];
              const isOpen = expandedMobile === link.href;
              return (
                <div
                  key={link.href}
                  className={`m-acc ${isOpen ? 'm-acc--open' : ''}`}
                >
                  <button
                    type="button"
                    className="m-acc__trigger"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedMobile(isOpen ? null : link.href)}
                  >
                    <span className="m-acc__label">{link.label}</span>
                    <ChevronDown
                      size={18}
                      className={`m-acc__chevron ${isOpen ? 'm-acc__chevron--open' : ''}`}
                      aria-hidden="true"
                    />
                  </button>

                  <div className="m-acc__collapse" aria-hidden={!isOpen}>
                    <div className="m-acc__content">
                      {cfg && (
                        <>
                          {cfg.columns.map((col) => (
                            <div key={col.heading} className="m-acc__group">
                              <span className="m-acc__group-title">{col.heading}</span>
                              <ul className="m-acc__items">
                                {col.items.map((item) => (
                                  <li key={item.label}>
                                    <a
                                      href={item.href || '#'}
                                      className="m-acc__item"
                                      onClick={(e) => handleMegaItemClick(e, item)}
                                    >
                                      <span className="m-acc__item-label">{item.label}</span>
                                      {item.sub && (
                                        <span
                                          className={`m-acc__item-sub ${item.numericSub ? 'm-acc__item-sub--num' : ''}`}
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
                          <a
                            href={link.href}
                            className="m-acc__jump"
                            onClick={(e) => handleLinkClick(e, link.href)}
                          >
                            Go to {link.label} <ArrowRight size={13} />
                          </a>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mobile-menu__info">
            <p className="mobile-menu__address">{ACADEMY.address}</p>
            <p className="mobile-menu__hours">
              {ACADEMY.hours.weekdays} · {ACADEMY.hours.sunday}
            </p>
            <p className="mobile-menu__helpline">{ACADEMY.helpline}</p>
          </div>
        </div>

        <div className="mobile-menu__dock">
          <button
            type="button"
            className="mobile-menu__cta-primary"
            onClick={() => {
              closeAllMenus();
              onOpenAction('enrol');
            }}
          >
            Enrol Now
          </button>
          <a
            href={`tel:${ACADEMY.phones[0].replace(/\s+/g, '')}`}
            className="mobile-menu__cta-call"
            aria-label={`Call ${ACADEMY.phones[0]}`}
          >
            <Phone size={15} />
            <span>Call Helpline</span>
          </a>
        </div>
      </nav>
    </>
  );
}
