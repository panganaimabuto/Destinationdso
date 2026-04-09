import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const YT_VIDEO_ID = "6GE9VAFP9M4";
const FC_END_DATE = new Date("11/14/2026");

const styles = {
  ytCircleBtn: {
    display: "inline-flex", alignItems: "center", justifyContent: "center",
    width: 68, height: 68, borderRadius: "50%", backgroundColor: "#FF0000",
    flexShrink: 0, position: "relative", border: "none", cursor: "pointer",
    transition: "background-color 0.2s ease, transform 0.2s ease",
  },
  ytModalOverlay: {
    position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)",
    zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center",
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
  // ── CHANGED: grid layout instead of CSS columns ──
  galleryGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px" },
  galleryItem: { display: "block" },
  galleryImg:  { width: "100%", height: "200px", objectFit: "cover", display: "block" },
};

const tabs = [
  { key: "info",      label: "Information", icon: "fas fa-info-circle",   contentClass: "tab-content1" },
  { key: "tourplan",  label: "Tour Plan",   icon: "fas fa-calendar",       contentClass: "tab-content2" },
  { key: "location",  label: "Location",    icon: "fas fa-map-marker-alt", contentClass: "tab-content3" },
  { key: "gallery",   label: "Gallery",     icon: "fas fa-camera-retro",   contentClass: "tab-content4" },

  { key: "speakers",  label: "Speakers",    icon: "fas fa-microphone",     contentClass: "tab-content6" },
];

const galleryImages = ["t2", "t3", "t4", "t5"];

// ── Lightbox ─────────────────────────────────────────────────────────────────
const Lightbox = ({ images, currentIndex, onClose, onPrev, onNext }) => {
  useEffect(() => {
    if (currentIndex === null) return;
    const handleKey = (e) => {
      if (e.key === "ArrowLeft")  onPrev();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "Escape")     onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [currentIndex, onPrev, onNext, onClose]);

  if (currentIndex === null) return null;
  const src = `/assets/img/gallery/${images[currentIndex]}.webp`;

  return (
    <div
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.93)", zIndex: 10000, display: "flex", alignItems: "center", justifyContent: "center" }}
    >
      <button onClick={onClose} style={{ position: "fixed", top: 18, right: 26, background: "none", border: "none", color: "#fff", fontSize: 42, cursor: "pointer", lineHeight: 1, zIndex: 10001 }}>
        &times;
      </button>
      <button
        onClick={onPrev}
        onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.35)"}
        onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.18)"}
        style={{ position: "fixed", left: 16, background: "rgba(255,255,255,0.18)", border: "none", color: "#fff", fontSize: 40, borderRadius: "50%", width: 58, height: 58, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 10001 }}
      >&#8249;</button>
      <img src={src} alt="gallery" style={{ maxWidth: "90vw", maxHeight: "90vh", objectFit: "contain", borderRadius: 6, boxShadow: "0 8px 48px rgba(0,0,0,0.7)" }} />
      <button
        onClick={onNext}
        onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.35)"}
        onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.18)"}
        style={{ position: "fixed", right: 16, background: "rgba(255,255,255,0.18)", border: "none", color: "#fff", fontSize: 40, borderRadius: "50%", width: 58, height: 58, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 10001 }}
      >&#8250;</button>
      <div style={{ position: "fixed", bottom: 18, left: "50%", transform: "translateX(-50%)", color: "rgba(255,255,255,0.75)", fontSize: 15, zIndex: 10001, background: "rgba(0,0,0,0.4)", padding: "4px 14px", borderRadius: 20 }}>
        {currentIndex + 1} / {images.length}
      </div>
    </div>
  );
};

const YTModal = ({ open, onClose }) => {
  if (!open) return null;
  return (
    <div style={styles.ytModalOverlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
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
        {[["days","Days"],["hours","Hours"],["minutes","Mins"],["seconds","Secs"]].map(([key, lbl], i) => (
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

const Texa = () => {
  const [activeTab, setActiveTab] = useState("info");
  const [ytOpen, setYtOpen]       = useState(false);
  const [lbIndex, setLbIndex]     = useState(null);

  const openLb  = (i) => setLbIndex(i);
  const closeLb = () => setLbIndex(null);
  const prevLb  = () => setLbIndex((i) => (i === 0 ? galleryImages.length - 1 : i - 1));
  const nextLb  = () => setLbIndex((i) => (i === galleryImages.length - 1 ? 0 : i + 1));

  useEffect(() => {
    document.body.style.overflow = ytOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [ytOpen]);

  return (
    <div>
      {/* Breadcrumb */}
      <div
        className="breadcumb-wrapper"
        style={{
          backgroundImage: "url('/assets/img/breadcumb/t7.webp')",
          backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat",
        }}
      >
        <div className="container z-index-common">
          <div className="breadcumb-content">
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, textAlign: "center" }}>
              <h1 className="breadcumb-title" style={{ margin: 0 }}>Texas Ranch Experience, USA</h1>
              <button style={styles.ytCircleBtn} title="Watch on YouTube" onClick={() => setYtOpen(true)}>
                <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="white">
                  <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
                </svg>
              </button>
            </div>
          </div>
          <div className="offer--layout"><div className="container"></div></div>
        </div>
      </div>

      {/* Section */}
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

                {/* Main Content */}
                <div className="col-lg-9">
                  <div className="filter-active tour-booking-active">

                    {/* Tab 1: Information */}
                    <div className="filter-item tab-content1" style={{ display: activeTab === "info" ? "block" : "none" }}>
                      <div className="info-image">
                        <img src="/assets/img/tours/t6.webp" alt="tours-img" />
                      </div>
                      <div className="tour-review"></div>
                      <div className="row justify-content-between align-items-center">
                        <div className="col-md-6">
                          <h3 className="tab-title">Destination DSO Texas Ranch Experience, USA</h3><br/>
                          <h3 className="widget_title">Nov 14 - 17 | 2026</h3>
                        </div>
                      </div>
                      <h3 className="tab-title">Destination Overview</h3>
                      <p>Texas is synonymous with big landscapes, bold leadership, and authentic Western hospitality.<br /><br />
                        The Destination DSO Texas Ranch Experience will take place at a luxury ranch setting in the heart of Texas Hill Country, a region known for its rolling landscapes, world-class ranch resorts, and rich Western heritage.<br /><br />
                        This unique executive gathering blends leadership development, outdoor experiences, and relaxed networking in an iconic American ranch environment.<br /><br />
                        For many leaders, Texas represents a place where entrepreneurship, resilience, and independence are deeply rooted in culture — making it an ideal destination for meaningful executive conversations.
                      </p><br/>
                      <h3 className="tab-title">Weather</h3>
                      <p>Texas offers warm and inviting conditions during the event season.<br /><br />
                        Typical temperatures range between 20°C – 32°C (68°F – 90°F) with sunny skies and warm evenings perfect for outdoor gatherings.<br /><br />
                        The region's open landscapes create the ideal atmosphere for ranch activities, fireside networking, and scenic sunset experiences.
                      </p><br/>
                      <h3 className="tab-title">Key Attractions</h3>
                      <p>Texas ranch destinations provide a unique blend of adventure, luxury, and culture.</p><br/>
                      <h3 className="widget_title">Highlights include:</h3>
                      <div className="tour-plan">
                        <ul className="tp-list">
                          <li>Authentic Texas ranch landscapes and wide-open countryside</li>
                          <li>Horseback riding trails across scenic hill country</li>
                          <li>Traditional Texas barbecue and culinary experiences</li>
                          <li>Western heritage and cowboy culture</li>
                          <li>Luxury ranch lodges and outdoor firepit gatherings</li>
                          <li>This environment creates a relaxed yet inspiring setting for high-level leadership conversations.</li>
                        </ul>
                      </div>
                    </div>

                    {/* Tab 2: Tour Plan */}
                    <div className="filter-item tab-content2" style={{ display: activeTab === "tourplan" ? "block" : "none" }}>
                      <h3 className="tab-title">Executive Experience Activities (Program TBA)</h3>
                      <div className="tour-plan">
                        <p className="tp-text">The Texas Ranch Experience will focus on blending leadership development with authentic Western experiences.</p><br/>
                        <h3 className="widget_title">Potential activities include:</h3>
                        <ul className="tp-list">
                          <li>Horseback riding across scenic ranch landscapes</li>
                          <li>Executive leadership workshops and discussions</li>
                          <li>Ranch-style outdoor dinners under the Texas sky</li>
                          <li>Strategic networking sessions with fellow leaders</li>
                          <li>Western cultural experiences and live entertainment</li>
                          <li>The setting encourages leaders to connect, collaborate, and build lasting relationships in a relaxed environment.</li>
                        </ul>
                      </div>
                    </div>

                    {/* Tab 3: Location */}
                    <div className="filter-item tab-content3" style={{ display: activeTab === "location" ? "block" : "none" }}>
                      <h3 className="tab-title">Location: The Destination DSO Texas Ranch Experience</h3>
                      <p className="tab-text">Where Leadership, Lifestyle, and Elite Experiences Converge. Extraordinary Leadership Experiences in Extraordinary Destinations</p>
                      <div className="google-map">
                        <iframe
                          src="https://maps.google.com/maps?q=Texas%20Hill%20Country&t=&z=9&ie=UTF8&iwloc=&output=embed"
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                          title="Texas Hill Country Map"
                          style={{ width: "100%", border: "none" }}
                        />
                      </div>
                    </div>

                    {/* Tab 4: Gallery — 3 per row */}
                    <div className="filter-item tab-content4" style={{ display: activeTab === "gallery" ? "block" : "none" }}>
                      <h3 className="tab-title">Gallery</h3>
                      <p className="tab-text">Where Leadership, Lifestyle, and Elite Experiences Converge. Extraordinary Leadership Experiences in Extraordinary Destinations</p>
                      <div className="gx-gy gallery-mesonary" style={styles.galleryGrid}>
                        {galleryImages.map((img, index) => {
                          const src = `/assets/img/gallery/${img}.webp`;
                          return (
                            <div className="grid-item" key={img} style={styles.galleryItem}>
                              <div
                                className="gallery-img5"
                                onClick={() => openLb(index)}
                                style={{ cursor: "pointer", position: "relative", overflow: "hidden" }}
                              >
                                <img src={src} alt="gallery" style={styles.galleryImg} />
                                <div className="gallery-content">
                                  <span style={{ pointerEvents: "none" }}><i className="fas fa-plus" /></span>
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
                          <img src="/assets/img/blog/tba.webp" alt="blog image" />
                        </div>
                        <div
                          className="blog-content"
                          style={{ backgroundImage: "url('/assets/img/shape/blog-bg.webp')", backgroundSize: "cover", backgroundPosition: "center" }}
                        >
                          <h3 className="widget_title">Featured Speaker</h3>
                          <h3 className="blog-title"><Link to="/beziers-france">To Be Announced</Link></h3>
                          <p className="blog-text">The Texas experience will feature guest speakers and industry leaders sharing insights on leadership, entrepreneurship, and innovation.</p>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Sidebar */}
                <div className="col-lg-3">
                  <div className="sidebar-area tours-sidebar">
                    <div className="widget">
                      <h3 className="widget_title">The Destination DSO Bullseye Summit</h3>
                      <p className="widget_text">You could be  invited to join a select group of leaders for a two-day executive experience designed around precision leadership and elite performance.</p>
                      <p className="widget_text">Set between the world-class SIG Sauer Academy and the historic Wentworth by the Sea Resort, this exclusive summit blends hands-on learning, leadership strategy, and executive networking.</p>
                      <button className="vs-btn style4 w-100">RSVP</button>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modals & Countdown */}
      <YTModal open={ytOpen} onClose={() => setYtOpen(false)} />
      <Lightbox images={galleryImages} currentIndex={lbIndex} onClose={closeLb} onPrev={prevLb} onNext={nextLb} />
      <FloatingCountdown />
    </div>
  );
};

export default Texa;
