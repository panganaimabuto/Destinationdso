import { useState, useEffect, useRef, useCallback } from 'react';

const TABS = [
  { id: 'info',     label: 'Information',  icon: 'fas fa-info-circle' },
  { id: 'plan',     label: 'Tour Plan',    icon: 'fas fa-calendar' },
  { id: 'location', label: 'Location',     icon: 'fas fa-map-marker-alt' },
  { id: 'gallery',  label: 'Gallery',      icon: 'fas fa-camera-retro' },
  { id: 'reviews',  label: 'Reviews',      icon: 'fas fa-comments' },
  { id: 'speakers', label: 'Speakers',     icon: 'fas fa-microphone' },
];

const YT_VIDEO_ID = '6GE9VAFP9M4';
const FC_END_DATE = new Date('02/07/2026');

/* ── Gallery Lightbox ─────────────────────────────────────────────────────── */
function GalleryLightbox({ open, onClose, images, startIndex }) {
  const [idx, setIdx] = useState(startIndex ?? 0);
  const [dir, setDir] = useState(0);
  const [busy, setBusy] = useState(false);
  const touchX = useRef(null);

  useEffect(() => { setIdx(startIndex ?? 0); setDir(0); }, [startIndex]);

  const go = useCallback((next) => {
    if (busy) return;
    setBusy(true);
    setDir(next > idx ? 1 : -1);
    setIdx(next);
    setTimeout(() => setBusy(false), 300);
  }, [busy, idx]);

  const next = useCallback(() => go((idx + 1) % images.length), [go, idx, images.length]);
  const prev = useCallback(() => go((idx - 1 + images.length) % images.length), [go, idx, images.length]);

  useEffect(() => {
    if (!open) return;
    const fn = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') next();
      else if (e.key === 'ArrowLeft') prev();
    };
    document.addEventListener('keydown', fn);
    return () => document.removeEventListener('keydown', fn);
  }, [open, onClose, next, prev]);

  const onTS = (e) => { touchX.current = e.touches[0].clientX; };
  const onTE = (e) => {
    if (touchX.current === null) return;
    const d = touchX.current - e.changedTouches[0].clientX;
    if (Math.abs(d) > 50) d > 0 ? next() : prev();
    touchX.current = null;
  };

  if (!open || !images.length) return null;
  const src = `assets/img/gallery/${images[idx]}.webp`;

  return (
    <div
      style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.92)',
        zIndex: 100000, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column',
      }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {/* close */}
      <button
        onClick={onClose} aria-label="Close"
        style={{
          position: 'absolute', top: 16, right: 20,
          background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)',
          color: '#fff', width: 44, height: 44, borderRadius: '50%', cursor: 'pointer',
          fontSize: 22, display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 10, transition: 'background 0.2s',
        }}
        onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.25)'}
        onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
      >&times;</button>

      {/* counter */}
      <div style={{ position: 'absolute', top: 22, left: 24, color: 'rgba(255,255,255,0.6)', fontSize: 14, fontWeight: 600, letterSpacing: 1 }}>
        {idx + 1} / {images.length}
      </div>

      {/* prev */}
      <button
        onClick={e => { e.stopPropagation(); prev(); }} aria-label="Previous"
        style={{
          position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)',
          background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)',
          color: '#fff', width: 52, height: 52, borderRadius: '50%', cursor: 'pointer', fontSize: 24,
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10,
          transition: 'background 0.2s, transform 0.15s',
        }}
        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.2)'; e.currentTarget.style.transform = 'translateY(-50%) scale(1.08)'; }}
        onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.transform = 'translateY(-50%) scale(1)'; }}
      >&#8249;</button>

      {/* image */}
      <div
        onTouchStart={onTS} onTouchEnd={onTE}
        style={{ maxWidth: '85vw', maxHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}
      >
        <img
          key={idx} src={src} alt={`Gallery ${idx + 1}`} draggable={false}
          style={{
            maxWidth: '85vw', maxHeight: '80vh', objectFit: 'contain', borderRadius: 6,
            userSelect: 'none', pointerEvents: 'none',
            opacity: busy ? 0 : 1,
            transform: busy ? `translateX(${dir * 40}px)` : 'translateX(0)',
            transition: 'opacity 0.3s ease, transform 0.3s ease',
          }}
        />
      </div>

      {/* next */}
      <button
        onClick={e => { e.stopPropagation(); next(); }} aria-label="Next"
        style={{
          position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
          background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)',
          color: '#fff', width: 52, height: 52, borderRadius: '50%', cursor: 'pointer', fontSize: 24,
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10,
          transition: 'background 0.2s, transform 0.15s',
        }}
        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.2)'; e.currentTarget.style.transform = 'translateY(-50%) scale(1.08)'; }}
        onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.transform = 'translateY(-50%) scale(1)'; }}
      >&#8250;</button>

      {/* thumbnails */}
      <div style={{
        position: 'absolute', bottom: 16, left: '50%', transform: 'translateX(-50%)',
        display: 'flex', gap: 6, maxWidth: '80vw', overflowX: 'auto', padding: '8px 12px',
        background: 'rgba(0,0,0,0.5)', borderRadius: 12, border: '1px solid rgba(255,255,255,0.08)',
        scrollbarWidth: 'thin', scrollbarColor: 'rgba(255,255,255,0.2) transparent',
      }}>
        {images.map((img, i) => {
          const active = i === idx;
          return (
            <button
              key={i} onClick={e => { e.stopPropagation(); go(i); }} aria-label={`Go to image ${i + 1}`}
              style={{
                flexShrink: 0, width: 52, height: 38, borderRadius: 6, padding: 0,
                border: active ? '2px solid #f0a500' : '2px solid transparent',
                overflow: 'hidden', cursor: 'pointer', opacity: active ? 1 : 0.5,
                transition: 'opacity 0.2s, border-color 0.2s', background: 'none',
              }}
              onMouseEnter={e => { if (!active) e.currentTarget.style.opacity = '0.8'; }}
              onMouseLeave={e => { if (!active) e.currentTarget.style.opacity = '0.5'; }}
            >
              <img src={`assets/img/gallery/${img}.webp`} alt={`Thumb ${i + 1}`} draggable={false}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ── Main Component ───────────────────────────────────────────────────────── */
export default function Pura() {
  const [activeTab, setActiveTab] = useState('info');
  const [ytOpen, setYtOpen] = useState(false);
  const [countdownHidden, setCountdownHidden] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ days: '00', hours: '00', minutes: '00', seconds: '00' });
  const [lbOpen, setLbOpen] = useState(false);
  const [lbStart, setLbStart] = useState(0);
  const iframeRef = useRef(null);

  // Countdown timer
  useEffect(() => {
    function tick() {
      const diff = FC_END_DATE - new Date();
      if (diff <= 0) {
        setTimeLeft({ days: '00', hours: '00', minutes: '00', seconds: '00' });
        return;
      }
      setTimeLeft({
        days:    String(Math.floor(diff / 86400000)).padStart(2, '0'),
        hours:   String(Math.floor((diff % 86400000) / 3600000)).padStart(2, '0'),
        minutes: String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0'),
        seconds: String(Math.floor((diff % 60000) / 1000)).padStart(2, '0'),
      });
    }
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  // body scroll lock for both modals
  useEffect(() => {
    document.body.style.overflow = (ytOpen || lbOpen) ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [ytOpen, lbOpen]);

  function openYT(e) { e.preventDefault(); setYtOpen(true); }
  function closeYT() { if (iframeRef.current) iframeRef.current.src = ''; setYtOpen(false); }
  function openLightbox(index) { setLbStart(index); setLbOpen(true); }

  const ratings = [
    { label: 'Rating',        value: 90 },
    { label: 'Comfort',       value: 90 },
    { label: 'Foods',         value: 85 },
    { label: 'Hospitality',   value: 87 },
    { label: 'Wind turbines', value: 90 },
    { label: 'Security',      value: 90 },
  ];

  const galleryImages = ['p1', 'p2', 'p3', 'p4'];

  return (
    <>
      {/* YouTube Modal */}
      {ytOpen && (
        <div
          className="yt-modal-overlay active"
          onClick={(e) => { if (e.target === e.currentTarget) closeYT(); }}
          style={styles.ytOverlay}
        >
          <div style={styles.ytBox}>
            <button style={styles.ytClose} onClick={closeYT}>&times;</button>
            <iframe
              ref={iframeRef}
              src={`https://www.youtube.com/embed/${YT_VIDEO_ID}?autoplay=1&rel=0`}
              allowFullScreen
              allow="autoplay; encrypted-media"
              style={{ width: '100%', height: '100%', border: 'none' }}
            />
          </div>
        </div>
      )}

      {/* Gallery Lightbox */}
      <GalleryLightbox open={lbOpen} onClose={() => setLbOpen(false)} images={galleryImages} startIndex={lbStart} />

      {/* Breadcrumb */}
      <div className="breadcumb-wrapper" data-bg-src="assets/img/breadcumb/pv.webp">
        <div className="container z-index-common">
          <div className="breadcumb-content">
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, textAlign: 'center' }}>
              <h1 className="breadcumb-title" style={{ margin: 0 }}>
                Destination DSO{'\n'}Costa Rica - Pura Vida
              </h1>
              <a href="#" className="yt-circle-btn" title="Watch on YouTube" onClick={openYT} style={styles.ytBtn}>
                <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="white">
                  <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs + Content */}
      <section className="space-bottom">
        <div className="outer-wrap">
          <div className="filter-menu1 filter-menu-active wow fadeInUp">
            {TABS.map(tab => (
              <button
                key={tab.id}
                className={`tab-button${activeTab === tab.id ? ' active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <i className={tab.icon}></i> {tab.label}
              </button>
            ))}
          </div>

          <div className="container">
            <div className="shadow-content1">
              <div className="row">
                <div className="col-lg-9">
                  <div className="filter-active tour-booking-active">

                    {/* Information */}
                    {activeTab === 'info' && (
                      <div className="filter-item tab-content1">
                        <div className="info-image">
                          <img src="assets/img/tours/pg.webp" alt="tours-img" />
                        </div>
                        <div className="row justify-content-between align-items-center">
                          <div className="col-md-6">
                            <h3 className="tab-title">Destination DSO Costa Rica - Pura Vida</h3><br/>
                            <h3 className="widget_title">13 - 17 Feb | 2026</h3>
                          </div>
                        </div>
                        <h3 className="tab-title">Destination Overview</h3>
                        <p>Discover the beauty of Costa Rica, a tropical paradise where the spirit of Pura Vida defines everyday life. From lush rainforests and stunning waterfalls to golden beaches and vibrant wildlife, Costa Rica offers an unforgettable travel experience.</p>
                        <br />
                        <p>Explore breathtaking natural wonders like Arenal Volcano, relax on the pristine beaches of Tamarindo, or encounter incredible wildlife in Manuel Antonio National Park. Adventure seekers can enjoy zip-lining, surfing, hiking, and exploring the magical cloud forests of Monteverde Cloud Forest Reserve.</p><br/>
                        <h3 className="tab-title">Weather</h3>
                        <p>
                          February is one of the best months to visit Costa Rica because it falls in the dry season. The weather is usually sunny, warm, and perfect for beaches and outdoor adventures. Average Temperature: Daytime: 27–32 °C, Night: 20–24 °C. Coastal areas can feel hotter and more humid.
                          <br /><br />
                          <h3 className="widget_title">Highlights include:</h3>
                        </p>
                        <div className="tour-plan">
                          <ul className="tp-list">
                            <li>Clear skies and excellent beach weather</li>
                            <li>Ideal for wildlife watching and national park tours</li>
                            <li>Great conditions for zip-lining, surfing, and hiking</li>
                            <li>Snake River Valley – known for scenic rafting and wildlife viewing</li>
                            <li>Luxury mountain lodges and ranch experiences</li>
                            <li>The destination offers a rare blend of wilderness adventure and refined mountain luxury.</li>
                          </ul>
                        </div>
                      </div>
                    )}

                    {/* Tour Plan */}
                    {activeTab === 'plan' && (
                      <div className="filter-item tab-content2">
                        <h3 className="tab-title">Executive Experience Activities (ENDED)</h3>
                        <div className="tour-plan">
                          <h3 className="widget_title">Potential curated experiences include:</h3>
                          <ul className="tp-list">
                            <li><strong>Private Rainforest Exploration</strong> — Enjoy a guided luxury tour through the lush rainforests of Monteverde Cloud Forest Reserve, where guests can observe rare wildlife, exotic birds, and breathtaking natural scenery.</li>
                            <li><strong>Exclusive Volcano &amp; Hot Springs Experience</strong> — Take a private excursion to Arenal Volcano and relax in natural hot springs surrounded by tropical forests and mountain views.</li>
                            <li><strong>Luxury Beach &amp; Sunset Cruise</strong> — Experience a private catamaran cruise along the Pacific coast near Tamarindo with gourmet dining, snorkeling, and spectacular sunset views.</li>
                            <li><strong>VIP Wildlife Safari Tour</strong> — Explore the rich biodiversity of Manuel Antonio National Park with a professional naturalist guide to see monkeys, sloths, and tropical birds.</li>
                            <li><strong>Helicopter Scenic Tour</strong> — Take an unforgettable helicopter flight over Costa Rica's rainforests, volcanoes, and coastlines for a panoramic luxury experience.</li>
                            <li><strong>Gourmet Costa Rican Dining Experience</strong> — Enjoy a private fine-dining experience featuring authentic Costa Rican cuisine prepared by top chefs using fresh local ingredients.</li>
                          </ul>
                        </div>
                      </div>
                    )}

                    {/* Location */}
                    {activeTab === 'location' && (
                      <div className="filter-item tab-content3">
                        <h3 className="tab-title">Destination DSO Costa Rica - Pura Vida</h3>
                        <p className="tab-text">Where Leadership, Lifestyle, and Elite Experiences Converge. Extraordinary Leadership Experiences in Extraordinary Destinations</p>
                        <div className="google-map">
                          <iframe
                            src="https://www.google.com/maps?q=Costa+Rica&output=embed"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Costa Rica Map"
                          />
                        </div>
                      </div>
                    )}

                    {/* Gallery — 3 per row + lightbox */}
                    {activeTab === 'gallery' && (
                      <div className="filter-item tab-content4">
                        <h3 className="tab-title">Gallery</h3>
                        <p className="tab-text">Where Leadership, Lifestyle, and Elite Experiences Converge. Extraordinary Leadership Experiences in Extraordinary Destinations</p>
                        <div style={styles.galleryGrid}>
                          {galleryImages.map((img, i) => (
                            <div
                              key={img}
                              style={styles.galleryCell}
                              onClick={() => openLightbox(i)}
                            >
                              <div style={styles.galleryImgWrap}>
                                <img
                                  src={`assets/img/gallery/${img}.webp`}
                                  alt="images"
                                  style={styles.galleryThumb}
                                />
                                <div style={styles.galleryOverlay}>
                                  <i className="fas fa-expand" style={{ color: '#fff', fontSize: 20 }}></i>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Reviews */}
                    {activeTab === 'reviews' && (
                      <div className="filter-item tab-content5">
                        <h3 className="tab-title">Reviews Scores and Score Breakdown</h3>
                        <p className="tab-text">Where Leadership, Lifestyle, and Elite Experiences Converge. Extraordinary Leadership Experiences in Extraordinary Destinations</p>
                        <div className="row">
                          {ratings.map(r => (
                            <div className="col-lg-4" key={r.label}>
                              <div className="progress-style1">
                                <div className="circle-progress" data-value={r.value / 100}>
                                  <span className="progress-value">{r.value}%</span>
                                </div>
                                <h3 className="progress-title h5">{r.label}</h3>
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="rating-wrap">
                          <div className="vs-comment-form">
                            <div id="respond" className="comment-respond">
                              <h3 className="blog-inner-title">Post a Comment</h3>
                              <ReviewForm />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Speakers */}
                    {activeTab === 'speakers' && (
                      <div className="filter-item tab-content6">
                        <div className="blog-style4">
                          <div className="blog-image">
                            <img src="assets/img/blog/tba.webp" alt="blog image" />
                          </div>
                          <div className="blog-content" data-bg-src="assets/img/shape/blog-bg.webp">
                            <h3 className="widget_title">Featured Speaker</h3>
                            <h3 className="blog-title"><a href="/Beziers_France">To Be Announced</a></h3>
                            <p className="blog-text">The Jackson Hole experience will feature guest speakers and thought leaders who bring unique perspectives on leadership, innovation, and business growth.</p>
                          </div>
                        </div>
                      </div>
                    )}

                  </div>
                </div>

                {/* Sidebar */}
                <div className="col-lg-3">
                  <div className="sidebar-area tours-sidebar">
                    <div className="widget">
                      <h3 className="widget_title">Destination DSO Costa Rica - Pura Vida</h3>
                      <p className="widget_text">CLOSED.</p>
                      <form className="booking-form" action="/rsvp" method="GET">
                        <button type="submit" className="vs-btn style4 w-100">RSVP</button>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Countdown */}
      {!countdownHidden && (
        <div className="floating-countdown" style={styles.floatingCountdown}>
          <div style={styles.floatingHeader}>
            <span style={styles.floatingLabel}>⏳ Destination Ended</span>
            <button style={styles.floatingClose} onClick={() => setCountdownHidden(true)} title="Close">&times;</button>
          </div>
          <div style={styles.timerRow}>
            {[
              { id: 'days',    val: timeLeft.days,    lbl: 'Days' },
              { id: 'hours',   val: timeLeft.hours,   lbl: 'Hours' },
              { id: 'minutes', val: timeLeft.minutes, lbl: 'Mins' },
              { id: 'seconds', val: timeLeft.seconds, lbl: 'Secs' },
            ].map((unit, i) => (
              <>
                <div key={unit.id} style={styles.countdownUnit}>
                  <span style={styles.numBox}>{unit.val}</span>
                  <span style={styles.lbl}>{unit.lbl}</span>
                </div>
                {i < 3 && <span key={`sep-${i}`} style={styles.sep}>:</span>}
              </>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

function StarRating({ label }) {
  return (
    <div className="col-md-4 col-sm-6 col-auto">
      <div className="form-group rating-select">
        <label>{label}</label>
        <p className="stars">
          <span>
            {[1,2,3,4,5].map(n => <a key={n} className={`star-${n}`} href="#">{n}</a>)}
          </span>
        </p>
      </div>
    </div>
  );
}

function ReviewForm() {
  const ratingLabels = ['Rating', 'Comfort', 'Food', 'Hospitality', 'Hygiene', 'Reception'];
  return (
    <>
      <div className="row rating-post">
        {ratingLabels.map(l => <StarRating key={l} label={l} />)}
      </div>
      <div className="row">
        <div className="col-md-6 form-group">
          <input type="text" className="form-control" placeholder="Enter Your Name" />
        </div>
        <div className="col-md-6 form-group">
          <input type="email" className="form-control" placeholder="Email Address" />
        </div>
        <div className="col-12 form-group">
          <textarea className="form-control" placeholder="Write Your Comment" />
        </div>
        <div className="col-12">
          <div className="custom-checkbox notice">
            <input id="wp-comment-cookies-consent" name="wp-comment-cookies-consent" type="checkbox" value="yes" />
            <label htmlFor="wp-comment-cookies-consent"> Save my name, email, and website in this browser for the next time I comment.</label>
          </div>
        </div>
        <div className="col-12 form-group">
          <button className="vs-btn style4 w-100">Submit</button>
        </div>
      </div>
    </>
  );
}

const styles = {
  ytOverlay: {
    position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)',
    zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  ytBox: {
    position: 'relative', width: '90%', maxWidth: 860, aspectRatio: '16/9',
    background: '#000', borderRadius: 8, overflow: 'hidden',
    boxShadow: '0 25px 60px rgba(0,0,0,0.6)',
  },
  ytClose: {
    position: 'absolute', top: -38, right: 0, background: 'none',
    border: 'none', color: '#fff', fontSize: 28, cursor: 'pointer', opacity: 0.8,
  },
  ytBtn: {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    width: 68, height: 68, borderRadius: '50%', backgroundColor: '#FF0000',
    textDecoration: 'none', flexShrink: 0,
  },
  /* ── Gallery grid: exactly 3 per row ── */
  galleryGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '12px',
  },
  galleryCell: {
    cursor: 'pointer',
  },
  galleryImgWrap: {
    position: 'relative',
    overflow: 'hidden',
    borderRadius: 8,
    aspectRatio: '4 / 3',
    background: '#111',
  },
  galleryThumb: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
    transition: 'transform 0.4s ease',
  },
  galleryOverlay: {
    position: 'absolute',
    inset: 0,
    background: 'rgba(0,0,0,0.35)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0,
    transition: 'opacity 0.3s ease',
  },
  /* ── Countdown ── */
  floatingCountdown: {
    position: 'fixed', bottom: 30, right: 30, zIndex: 9998,
    background: 'linear-gradient(135deg, #1a1a2e, #16213e)',
    borderRadius: 16, padding: '18px 22px',
    boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
    border: '1px solid rgba(255,255,255,0.08)', minWidth: 260,
  },
  floatingHeader: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 },
  floatingLabel: { fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: '#f0a500' },
  floatingClose: {
    background: 'rgba(255,255,255,0.08)', border: 'none', color: '#fff',
    width: 24, height: 24, borderRadius: '50%', cursor: 'pointer', fontSize: 14,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  timerRow: { display: 'flex', gap: 8, alignItems: 'center', justifyContent: 'center' },
  countdownUnit: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 },
  numBox: {
    background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 8, color: '#fff', fontSize: 22, fontWeight: 700,
    width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  lbl: { fontSize: 9, fontWeight: 600, letterSpacing: 1.5, textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)' },
  sep: { color: 'rgba(255,255,255,0.3)', fontSize: 20, fontWeight: 300, marginBottom: 16 },
};