import React, { useState, useEffect, useRef } from 'react';

function Jacksonhole() {
  const [activeTab, setActiveTab] = useState('tab-content1');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showCountdown, setShowCountdown] = useState(true);
  const [timeLeft, setTimeLeft] = useState({ days: '00', hours: '00', minutes: '00', seconds: '00' });
  const iframeRef = useRef(null);
  const YT_VIDEO_ID = '6GE9VAFP9M4';

  const tabs = [
    { id: 'tab-content1', icon: 'fas fa-info-circle', label: 'Information' },
    { id: 'tab-content2', icon: 'fas fa-calendar', label: 'Tour Plan' },
    { id: 'tab-content3', icon: 'fas fa-map-marker-alt', label: 'Location' },
    { id: 'tab-content4', icon: 'fas fa-camera-retro', label: 'Gallery' },

    { id: 'tab-content6', icon: 'fas fa-microphone', label: 'Speakers' },
  ];

  const openYTModal = (e) => {
    e.preventDefault();
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeYTModal = () => {
    setIsModalOpen(false);
    if (iframeRef.current) iframeRef.current.src = '';
    document.body.style.overflow = '';
  };

  useEffect(() => {
    const handleEsc = (e) => { if (e.key === 'Escape') closeYTModal(); };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  useEffect(() => {
    const endDate = new Date('08/30/2026');
    const tick = () => {
      const diff = endDate - new Date();
      if (diff <= 0) return;
      setTimeLeft({
        days: String(Math.floor(diff / 86400000)).padStart(2, '0'),
        hours: String(Math.floor((diff % 86400000) / 3600000)).padStart(2, '0'),
        minutes: String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0'),
        seconds: String(Math.floor((diff % 60000) / 1000)).padStart(2, '0'),
      });
    };
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      {/* Breadcrumb */}
      <div
        className="breadcumb-wrapper"
        style={{ backgroundImage: "url('assets/img/breadcumb/e1.webp')", backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="container z-index-common">
          <div className="breadcumb-content">
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', textAlign: 'center' }}>
              <h1 className="breadcumb-title" style={{ margin: 0 }}>
                Jackson Hole, Wyoming – Executive Wilderness Experience, USA
              </h1>
              <button
                className="yt-circle-btn"
                title="Watch on YouTube"
                onClick={openYTModal}
                style={{
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  width: '68px', height: '68px', borderRadius: '50%', background: '#FF0000',
                  border: 'none', cursor: 'pointer', flexShrink: 0, position: 'relative',
                  transition: 'background 0.2s ease, transform 0.2s ease',
                }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="white">
                  <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Section */}
      <section className="space-bottom">
        <div className="outer-wrap">
          {/* Tab Buttons */}
          <div className="filter-menu1 filter-menu-active wow fadeInUp wow-animated">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <i className={tab.icon} /> {tab.label}
              </button>
            ))}
          </div>

          <div className="container">
            <div className="shadow-content1">
              <div className="row">
                <div className="col-lg-9">
                  <div className="filter-active tour-booking-active">

                    {/* Tab 1 - Information */}
                    {activeTab === 'tab-content1' && (
                      <div className="filter-item tab-content1">
                        <div className="info-image">
                          <img src="assets/img/tours/s2.webp" alt="tours-img" />
                        </div>
                        <div className="row justify-content-between align-items-center">
                          <div className="col-md-6">
                            <h3 className="tab-title">Jackson Hole, Wyoming – Executive Wilderness Experience, USA</h3>
                            <h3 className="widget_title">Aug 30 - Sep 1 | 2026</h3>
                          </div>
                        </div>
                        <h3 className="tab-title">Destination Overview</h3>
                        <p>
                          Nestled in the heart of the American Rocky Mountains, Jackson Hole, Wyoming is one of the most breathtaking destinations in North America.<br /><br />
                          Surrounded by the dramatic peaks of the Grand Teton Mountain Range and the vast wilderness of Yellowstone National Park, Jackson Hole offers an unmatched blend of rugged beauty, luxury mountain lodges, and authentic Western culture.<br /><br />
                          For executives attending Destination DSO, this iconic destination provides the perfect setting to step away from daily operations and engage in strategic thinking, leadership conversations, and unforgettable outdoor experiences.<br /><br />
                          Jackson Hole is widely known as a retreat destination for entrepreneurs, investors, and global leaders seeking inspiration in nature.
                        </p>
                        <h3 className="tab-title">Weather</h3>
                        <p>
                          The experience will take place during one of the most beautiful seasons in Wyoming.<br /><br />
                          Typical temperatures range between 12°C – 24°C (55°F – 75°F) depending on the time of year, with crisp mountain air and clear blue skies.<br /><br />
                          The region's natural landscapes come alive with lush valleys, wildlife sightings, and panoramic mountain views, creating an extraordinary backdrop for executive gatherings.
                        </p>
                        <h3 className="tab-title">Key Attractions</h3>
                        <p>Jackson Hole offers some of the most spectacular natural attractions in the United States.</p>
                        <br />
                        <h3 className="widget_title">Highlights include:</h3>
                        <div className="tour-plan">
                          <ul className="tp-list">
                            <li>Grand Teton National Park – one of America's most iconic mountain ranges</li>
                            <li>Jackson Town Square – famous for its elk antler arches and vibrant local culture</li>
                            <li>Yellowstone National Park – just a short drive away</li>
                            <li>Snake River Valley – known for scenic rafting and wildlife viewing</li>
                            <li>Luxury mountain lodges and ranch experiences</li>
                            <li>The destination offers a rare blend of wilderness adventure and refined mountain luxury.</li>
                          </ul>
                        </div>
                      </div>
                    )}

                    {/* Tab 2 - Tour Plan */}
                    {activeTab === 'tab-content2' && (
                      <div className="filter-item tab-content2">
                        <h3 className="tab-title">Executive Experience Activities (Program TBA)</h3>
                        <div className="tour-plan">
                          <p className="tp-text">
                            The Jackson Hole experience will be designed around leadership reflection, outdoor adventure, and meaningful executive networking.
                          </p>
                          <h3 className="widget_title">Potential curated experiences include:</h3>
                          <ul className="tp-list">
                            <li>Guided mountain excursions</li>
                            <li>Wildlife safaris in Grand Teton National Park</li>
                            <li>Private leadership discussions with industry experts</li>
                            <li>Scenic horseback riding through mountain valleys</li>
                            <li>Executive fireside networking sessions at luxury lodges</li>
                            <li>The goal is to create a setting where leaders can disconnect from routine and reconnect with vision, strategy, and purpose.</li>
                          </ul>
                        </div>
                      </div>
                    )}

                    {/* Tab 3 - Location */}
                    {activeTab === 'tab-content3' && (
                      <div className="filter-item tab-content3">
                        <h3 className="tab-title">Location: Jackson Hole, Wyoming</h3>
                        <p className="tab-text">Where Leadership, Lifestyle, and Elite Experiences Converge. Extraordinary Leadership Experiences in Extraordinary Destinations</p>
                        <div className="google-map">
                          <iframe
                            src="https://maps.google.com/maps?q=Jackson%20Hole%20Wyoming&t=&z=11&ie=UTF8&iwloc=&output=embed"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Jackson Hole Map"
                          />
                        </div>
                      </div>
                    )}

                    {/* Tab 4 - Gallery */}
                    {activeTab === 'tab-content4' && (
                      <div className="filter-item tab-content4">
                        <h3 className="tab-title">Gallery</h3>
                        <p className="tab-text">Where Leadership, Lifestyle, and Elite Experiences Converge. Extraordinary Leadership Experiences in Extraordinary Destinations</p>
                        <div className="gx-gy gallery-mesonary">
                          {['g1', 'g2', 'g3', 'g4'].map((g) => (
                            <div className="grid-item" key={g}>
                              <div className="gallery-img5">
                                <img src={`assets/img/gallery/${g}.webp`} alt="images" />
                                <div className="gallery-content">
                                  <a href={`assets/img/gallery/${g}.webp`} className="popup-image">
                                    <i className="fas fa-plus" />
                                  </a>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Tab 5 - Reviews */}
                    {activeTab === 'tab-content5' && (
                      <div className="filter-item tab-content5">
                        <h3 className="tab-title">Reviews Scores and Score Breakdown</h3>
                        <p className="tab-text">Where Leadership, Lifestyle, and Elite Experiences Converge. Extraordinary Leadership Experiences in Extraordinary Destinations</p>
                        <div className="row">
                          {['Rating', 'Comfort', 'Foods', 'Hospitality', 'Wind turbines', 'Security'].map((label) => (
                            <div className="col-lg-4" key={label}>
                              <div className="progress-style1">
                                <div className="circle-progress" data-value="0.0"><span className="progress-value" /></div>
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
                                {['Rating', 'Comfort', 'Food', 'Hospitality', 'Hygiene', 'Reception'].map((label) => (
                                  <div className="col-md-4 col-sm-6 col-auto" key={label}>
                                    <div className="form-group rating-select">
                                      <label>{label}</label>
                                      <p className="stars">
                                        <span>
                                          {[1, 2, 3, 4, 5].map((n) => (
                                            <a className={`star-${n}`} href="#" key={n}>{n}</a>
                                          ))}
                                        </span>
                                      </p>
                                    </div>
                                  </div>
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
                    )}

                    {/* Tab 6 - Speakers */}
                    {activeTab === 'tab-content6' && (
                      <div className="filter-item tab-content6">
                        <div className="blog-style4">
                          <div className="blog-image">
                            <img src="assets/img/blog/tba.webp" alt="blog image" />
                          </div>
                          <div className="blog-content" data-bg-src="assets/img/shape/blog-bg.webp">
                            <h3 className="widget_title">Featured Speaker</h3>
                            <h3 className="blog-title"><a href="Beziers-France.php">To Be Announced</a></h3>
                            <p className="blog-text">
                              The Jackson Hole experience will feature guest speakers and thought leaders who bring unique perspectives on leadership, innovation, and business growth.
                            </p>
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
                      <h3 className="widget_title">The Destination DSO Bullseye Summit</h3>
                      <p className="widget_text">You are invited to join a select group of leaders for a two-day executive experience designed around precision leadership and elite performance.</p>
                      <p className="widget_text">Set between the world-class SIG Sauer Academy and the historic Wentworth by the Sea Resort, this exclusive summit blends hands-on learning, leadership strategy, and executive networking.</p>
                      <a href="/rsvp" className="vs-btn style4 w-100" style={{ display: 'block', textAlign: 'center' }}>RSVP</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* YouTube Modal */}
      {isModalOpen && (
        <div
          style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)',
            zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
          onClick={(e) => { if (e.target === e.currentTarget) closeYTModal(); }}
        >
          <div style={{ position: 'relative', width: 'min(90vw, 860px)', aspectRatio: '16/9', background: '#000', borderRadius: '8px', overflow: 'hidden' }}>
            <button
              onClick={closeYTModal}
              style={{ position: 'absolute', top: '-38px', right: 0, background: 'none', border: 'none', color: '#fff', fontSize: '28px', cursor: 'pointer' }}
            >
              &times;
            </button>
            <iframe
              ref={iframeRef}
              src={`https://www.youtube.com/embed/${YT_VIDEO_ID}?autoplay=1&rel=0`}
              allowFullScreen
              allow="autoplay; encrypted-media"
              title="YouTube Video"
              style={{ width: '100%', height: '100%', border: 'none' }}
            />
          </div>
        </div>
      )}

      {/* Floating Countdown */}
      {showCountdown && (
        <div style={{
          position: 'fixed', bottom: '30px', right: '30px', zIndex: 9998,
          background: 'linear-gradient(135deg, #1a1a2e, #16213e)',
          borderRadius: '16px', padding: '18px 22px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
          border: '1px solid rgba(255,255,255,0.08)', minWidth: '260px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
            <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: '#f0a500' }}>
              ⏳ Destination Start In
            </span>
            <button
              onClick={() => setShowCountdown(false)}
              style={{ background: 'rgba(255,255,255,0.08)', border: 'none', color: '#fff', width: '24px', height: '24px', borderRadius: '50%', cursor: 'pointer', fontSize: '14px' }}
            >
              &times;
            </button>
          </div>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', justifyContent: 'center' }}>
            {[['days', 'Days'], ['hours', 'Hours'], ['minutes', 'Mins'], ['seconds', 'Secs']].map(([key, label], i) => (
              <React.Fragment key={key}>
                {i > 0 && <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '20px', marginBottom: '16px' }}>:</span>}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                  <span style={{
                    background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px', color: '#fff', fontSize: '22px', fontWeight: 700,
                    width: '48px', height: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {timeLeft[key]}
                  </span>
                  <span style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '1.5px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)' }}>
                    {label}
                  </span>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Jacksonhole;