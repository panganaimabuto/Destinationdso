import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const YT_VIDEO_ID = "6GE9VAFP9M4";
const FC_END_DATE = new Date("05/07/2026");

// ── Styles ──────────────────────────────────────────────────────────────────
const styles = {
  ytCircleBtn: {
    display: "inline-flex", alignItems: "center", justifyContent: "center",
    width: 68, height: 68, borderRadius: "50%", backgroundColor: "#FF0000",
    textDecoration: "none", flexShrink: 0, position: "relative",
    transition: "background-color 0.2s ease, transform 0.2s ease", border: "none", cursor: "pointer",
  },
  ytModalOverlay: {
    position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)",
    zIndex: 9999, alignItems: "center", justifyContent: "center",
  },
  ytModalBox: {
    position: "relative", width: "90%", maxWidth: 860,
    aspectRatio: "16/9", background: "#000", borderRadius: 8,
    overflow: "hidden", boxShadow: "0 25px 60px rgba(0,0,0,0.6)",
  },
  ytModalClose: {
    position: "absolute", top: -38, right: 0, background: "none",
    border: "none", color: "#fff", fontSize: 28, cursor: "pointer", opacity: 0.8,
  },
  hsModalOverlay: {
    position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)",
    zIndex: 99999, alignItems: "center", justifyContent: "center",
  },
  hsModalBox: {
    position: "relative", background: "#fff", borderRadius: 12,
    padding: "40px 32px 32px", width: "90%", maxWidth: 560,
    maxHeight: "90vh", overflowY: "auto", boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
  },
  hsModalClose: {
    position: "absolute", top: 12, right: 16, background: "none",
    border: "none", fontSize: 26, cursor: "pointer", color: "#444",
  },
  floatingCountdown: {
    position: "fixed", bottom: 30, right: 30, zIndex: 9998,
    background: "linear-gradient(135deg, #1a1a2e, #16213e)",
    borderRadius: 16, padding: "18px 22px",
    boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
    border: "1px solid rgba(255,255,255,0.08)", minWidth: 260,
  },
  countdownNum: {
    background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 8, color: "#fff", fontSize: 22, fontWeight: 700,
    width: 48, height: 48, display: "flex", alignItems: "center", justifyContent: "center",
  },
  masonryGrid: { columnCount: 3, columnGap: "12px" },
  masonryItem: { breakInside: "avoid", marginBottom: "12px", display: "block" },
};

// ── Tab config ───────────────────────────────────────────────────────────────
const tabs = [
  { key: "info",      label: "Information", icon: "fas fa-info-circle",    contentClass: "tab-content1" },
  { key: "tourplan",  label: "Tour Plan",   icon: "fas fa-calendar",        contentClass: "tab-content2" },
  { key: "location",  label: "Location",    icon: "fas fa-map-marker-alt",  contentClass: "tab-content3" },
  { key: "gallery",   label: "Gallery",     icon: "fas fa-camera-retro",    contentClass: "tab-content4" },

  { key: "speakers",  label: "Speakers",    icon: "fas fa-microphone",      contentClass: "tab-content6" },
];

const galleryImages = ["z1", "z2", "z3", "z4"];

// ── YouTube Modal ────────────────────────────────────────────────────────────
const YTModal = ({ open, onClose }) => {
  if (!open) return null;
  return (
    <div
      style={{ ...styles.ytModalOverlay, display: "flex" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div style={styles.ytModalBox}>
        <button style={styles.ytModalClose} onClick={onClose}>&times;</button>
        <iframe
          src={`https://www.youtube.com/embed/${YT_VIDEO_ID}?autoplay=1&rel=0`}
          allowFullScreen
          allow="autoplay; encrypted-media"
          style={{ width: "100%", height: "100%", border: "none" }}
          title="YouTube Video"
        />
      </div>
    </div>
  );
};

// ── HubSpot Modal ────────────────────────────────────────────────────────────
const HSModal = ({ open, onClose }) => {
  const loaded = useRef(false);

  useEffect(() => {
    if (!open || loaded.current) return;
    loaded.current = true;
    const container = document.getElementById("hs-form-container");
    if (container) {
      container.innerHTML = `<div class="hs-form-frame" data-region="na1" data-form-id="8bc8c5f5-e7fd-4900-971e-05eec9721fbd" data-portal-id="44963686"></div>`;
    }
    const script = document.createElement("script");
    script.src = "https://js.hsforms.net/forms/embed/44963686.js";
    document.body.appendChild(script);
  }, [open]);

  if (!open) return null;
  return (
    <div
      style={{ ...styles.hsModalOverlay, display: "flex" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div style={styles.hsModalBox}>
        <button style={styles.hsModalClose} onClick={onClose}>&times;</button>
        <div id="hs-form-container" />
      </div>
    </div>
  );
};

// ── Floating Countdown ───────────────────────────────────────────────────────
const FloatingCountdown = () => {
  const [time, setTime] = useState({ days: "00", hours: "00", minutes: "00", seconds: "00" });
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const tick = () => {
      const diff = FC_END_DATE - new Date();
      if (diff <= 0) { setTime({ days: "00", hours: "00", minutes: "00", seconds: "00" }); return; }
      setTime({
        days:    String(Math.floor(diff / 86400000)).padStart(2, "0"),
        hours:   String(Math.floor((diff % 86400000) / 3600000)).padStart(2, "0"),
        minutes: String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0"),
        seconds: String(Math.floor((diff % 60000) / 1000)).padStart(2, "0"),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  if (hidden) return null;

  return (
    <div style={styles.floatingCountdown}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
        <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: "#f0a500" }}>
          ⏳ Destination Start In
        </span>
        <button
          onClick={() => setHidden(true)}
          style={{ background: "rgba(255,255,255,0.08)", border: "none", color: "#fff", width: 24, height: 24, borderRadius: "50%", cursor: "pointer", fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center" }}
        >&times;</button>
      </div>
      <div style={{ display: "flex", gap: 8, alignItems: "center", justifyContent: "center" }}>
        {[["days", "Days"], ["hours", "Hours"], ["minutes", "Mins"], ["seconds", "Secs"]].map(([key, lbl], i) => (
          <>
            {i > 0 && <span key={`sep-${i}`} style={{ color: "rgba(255,255,255,0.3)", fontSize: 20, marginBottom: 16 }}>:</span>}
            <div key={key} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <span style={styles.countdownNum}>{time[key]}</span>
              <span style={{ fontSize: 9, fontWeight: 600, letterSpacing: 1.5, textTransform: "uppercase", color: "rgba(255,255,255,0.4)" }}>{lbl}</span>
            </div>
          </>
        ))}
      </div>
    </div>
  );
};

// ── Star Rating Row ──────────────────────────────────────────────────────────
const StarRatingField = ({ label }) => (
  <div className="col-md-4 col-sm-6 col-auto">
    <div className="form-group rating-select">
      <label>{label}</label>
      <p className="stars">
        <span>
          {[1,2,3,4,5].map((n) => <a key={n} className={`star-${n}`} href="#">{n}</a>)}
        </span>
      </p>
    </div>
  </div>
);

// ── Main Component ───────────────────────────────────────────────────────────
const Beziers_France = () => {
  const [activeTab, setActiveTab] = useState("info");
  const [ytOpen, setYtOpen]       = useState(false);
  const [hsOpen, setHsOpen]       = useState(false);

  useEffect(() => {
    document.body.style.overflow = ytOpen || hsOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [ytOpen, hsOpen]);

  return (
    <div>
      {/* ── Breadcrumb ── */}
      <div
        className="breadcumb-wrapper"
        style={{
          backgroundImage: "url('/assets/img/breadcumb/breadcumb-bg.webp')",
          backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat",
        }}
      >
        <div className="container z-index-common">
          <div className="breadcumb-content">
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, textAlign: "center" }}>
              <h1 className="breadcumb-title" style={{ margin: 0 }}>United Kingdom - Beziers, France</h1>
              <button
                style={styles.ytCircleBtn}
                title="Watch on YouTube"
                onClick={() => setYtOpen(true)}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="white">
                  <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Section ── */}
      <section className="space-bottom">
        <div className="outer-wrap">

          {/* Filter Tabs */}
          <div className="filter-menu1 filter-menu-active wow fadeInUp wow-animated">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                className={`tab-button${activeTab === tab.key ? " active" : ""}`}
                data-filter={`.${tab.contentClass}`}
                onClick={() => setActiveTab(tab.key)}
              >
                <i className={tab.icon} /> {tab.label}
              </button>
            ))}
          </div>

          <div className="container">
            <div className="shadow-content1">
              <div className="row">

                {/* ── Main Content ── */}
                <div className="col-lg-9">
                  <div className="filter-active tour-booking-active">

                    {/* Tab 1: Information */}
                    <div className="filter-item tab-content1" style={{ display: activeTab === "info" ? "block" : "none" }}>
                      <div className="info-image">
                        <img src="/assets/img/tours/qa.webp" alt="DSO Béziers" />
                      </div>
                      <div className="tour-review"></div>
                      <div className="row justify-content-between align-items-center">
                        <div className="col-md-6">
                          <h3 className="tab-title">Destination DSO Béziers, France, UK</h3>
                          <h3 className="widget_title">7 – 10 May | 2026</h3>
                        </div>
                      </div>
                      <h3 className="tab-title">Destination Overview</h3>
                      <p>Early May is one of the most beautiful times to experience Southern France.<br /><br />
                        Average temperatures range between 16°C – 24°C (61°F – 75°F) with long sunny days and mild evenings.<br /><br />
                        The vineyards are lush and green during spring, making it an ideal season for outdoor networking, vineyard exploration, and scenic countryside experiences.
                      </p><br/>
                      <h3 className="tab-title">Weather in May</h3>
                      <p>Set in the sun-drenched Languedoc region of Southern France, Béziers is one of the oldest cities in Europe — where historic charm meets Mediterranean lifestyle.<br /><br />
                        Overlooking the Orb River, the city is surrounded by rolling vineyards, medieval architecture, and vibrant French culture. Béziers offers a rare combination of world-class wine country, elite rugby heritage, and relaxed Mediterranean luxury.<br /><br />
                        For executives attending Destination DSO, this location provides the perfect setting to combine strategic leadership conversations with unforgettable cultural experiences.
                      </p><br/>
                      <h3 className="tab-title">Key Attractions</h3>
                      <p>Béziers offers a blend of culture, sport, and world-class wine country.</p>
                      <h3 className="widget_title">Highlights include:</h3>
                      <div className="tour-plan">
                        <ul className="tp-list">
                          <li>Saint-Nazaire Cathedral – overlooking the Orb River valley</li>
                          <li>The historic Old Bridge (Pont Vieux) – a breathtaking medieval landmark</li>
                          <li>Languedoc Vineyards – some of France's most celebrated wine regions</li>
                          <li>As Béziers Rugby Stadium – home to one of France's most legendary rugby clubs</li>
                          <li>Mediterranean coastal towns just minutes away</li>
                          <li>This region embodies the French art of living — where heritage, cuisine, and landscape meet effortlessly.</li>
                        </ul>
                      </div>
                    </div>

                    {/* Tab 2: Tour Plan */}
                    <div className="filter-item tab-content2" style={{ display: activeTab === "tourplan" ? "block" : "none" }}>
                      <h3 className="tab-title">Tour Plan</h3>
                      <div className="tour-plan">
                        <span className="tour-card1">01</span>
                        <h4 className="tp-title">Day 1: Leadership Session &amp; Rugby Experience</h4>
                        <p className="tp-text">A powerful leadership session led by Springbok legend Bob Skinstad, focused on leadership mindset, elite performance, and building winning teams.</p>
                        <p className="tp-text">The day concludes with the electrifying atmosphere of a professional French rugby match, experiencing the passion and heritage of the sport in its cultural home.</p>
                      </div>
                      <div className="tour-plan">
                        <span className="tour-card1">02</span>
                        <h4 className="tp-title">Day 2: Vineyard Exploration &amp; Executive Networking</h4>
                        <p className="tp-text">Executives will spend the second day exploring the surrounding Languedoc vineyards, one of France's most renowned wine regions.</p>
                        <h3 className="widget_title">The experience includes:</h3>
                        <ul className="tp-list">
                          <li>Private vineyard tour</li>
                          <li>Wine tasting with regional experts</li>
                          <li>Scenic countryside exploration</li>
                          <li>Exclusive networking dinner with fellow leaders</li>
                        </ul>
                        <br />
                        <p className="tp-text">This setting creates the perfect atmosphere for meaningful conversations, partnerships, and executive connections.</p>
                      </div>
                    </div>

                    {/* Tab 3: Location */}
                    <div className="filter-item tab-content3" style={{ display: activeTab === "location" ? "block" : "none" }}>
                      <h3 className="tab-title">Location: Béziers City Center</h3>
                      <p className="tab-text">Where Leadership, Lifestyle, and Elite Experiences Converge. Extraordinary Leadership Experiences in Extraordinary Destinations</p>
                      <div className="google-map">
                        <iframe
                          src="https://maps.google.com/maps?q=Beziers%20France&t=&z=13&ie=UTF8&iwloc=&output=embed"
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                          title="Beziers Map"
                          style={{ width: "100%", border: "none" }}
                        />
                      </div>
                    </div>

                    {/* Tab 4: Gallery */}
                    <div className="filter-item tab-content4" style={{ display: activeTab === "gallery" ? "block" : "none" }}>
                      <h3 className="tab-title">Gallery</h3>
                      <p className="tab-text">Where Leadership, Lifestyle, and Elite Experiences Converge. Extraordinary Leadership Experiences in Extraordinary Destinations</p>
                    
                      <div className="gx-gy gallery-mesonary" style={styles.masonryGrid}>
                        {galleryImages.map((img) => {
                          const src = `/assets/img/gallery/${img}.webp`;
                          return (
                            <div className="grid-item" key={img} style={styles.masonryItem}>
                              <div className="gallery-img5">
                                <img src={src} alt="gallery" style={{ width: "100%", display: "block" }} />
                                <div className="gallery-content">
                                  <a href={src} className="popup-image"><i className="fas fa-plus" /></a>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Tab 5: Reviews */}
                    <div className="filter-item tab-content5" style={{ display: activeTab === "reviews" ? "block" : "none" }}>
                      <h3 className="tab-title">Reviews Scores and Score Breakdown</h3>
                      <p className="tab-text">Where Leadership, Lifestyle, and Elite Experiences Converge. Extraordinary Leadership Experiences in Extraordinary Destinations</p>
                      <div className="row">
                        {["Rating","Comfort","Foods","Hospitality","Wind turbines","Security"].map((label) => (
                          <div className="col-lg-4" key={label}>
                            <div className="progress-style1">
                              <div className="circle-progress" data-value="0.0"><span className="progress-value"></span></div>
                              <h3 className="progress-title h5">{label}</h3>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="rating-wrap">
                        <div className="vs-comment-form">
                          <div id="respond" className="comment-respond">
                            <h3 className="blog-inner-title">Post a Comment</h3>
                            <div className="row rating-post">
                              {["Rating","Comfort","Food","Hospitality","Hygiene","Reception"].map((label) => (
                                <StarRatingField key={label} label={label} />
                              ))}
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
                                  <label htmlFor="wp-comment-cookies-consent">Save my name, email, and website in this browser for the next time I comment.</label>
                                </div>
                              </div>
                              <div className="col-12 form-group">
                                <button className="vs-btn style4 w-100">Submit</button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Tab 6: Speakers */}
                    <div className="filter-item tab-content6" style={{ display: activeTab === "speakers" ? "block" : "none" }}>
                      <div className="blog-style4">
                        <div className="blog-image">
                          <img src="/assets/img/blog/sp.webp" alt="DSO Béziers image" />
                        </div>
                        <div
                          className="blog-content"
                          style={{
                            backgroundImage: "url('/assets/img/shape/blog-bg.webp')",
                            backgroundSize: "cover", backgroundPosition: "center",
                          }}
                        >
                          <h3 className="widget_title">Featured Speaker</h3>
                          <h3 className="blog-title"><Link to="/beziers_france">Bob Skinstad</Link></h3>
                          <h3 className="widget_title">Legendary Springbok Captain</h3>
                          <p className="blog-text">Bob Skinstad is a World Cup winning rugby captain, global business leader, and leadership strategist. His sessions combine elite sports leadership principles with real-world executive insights — sharing lessons on team culture, resilience, and high-performance leadership.</p>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>

                {/* ── Sidebar ── */}
                <div className="col-lg-3">
                  <div className="sidebar-area tours-sidebar">
                    <div className="widget">
                      <h3 className="widget_title">RSVP Beziers, France</h3>
                      <p className="widget_text">An Exclusive Executive Experience in Southern France</p>
                      <p className="widget_text">You could be invited to join a select group of leaders for an intimate two-day leadership experience in the historic city of Béziers, France.</p>
                      <p className="widget_text">This exclusive gathering combines leadership development, elite sport, world-class wine country, and meaningful executive connections.</p>
                <a href="/contact" className="vs-btn style4 w-100">More Info</a>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Modals & Countdown ── */}
      <YTModal open={ytOpen} onClose={() => setYtOpen(false)} />
      <HSModal open={hsOpen} onClose={() => setHsOpen(false)} />
      <FloatingCountdown />
    </div>
  );
};

export default Beziers_France;
