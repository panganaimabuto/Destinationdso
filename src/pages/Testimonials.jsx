import React, { useState, useRef, useEffect } from 'react';
import TestimonialSection from '../components/Testimonialsection';

function Testimonials() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [videoUrl, setVideoUrl] = useState('');
  const iframeRef = useRef(null);

  const openYTModal = (url) => {
    const separator = url.includes('?') ? '&' : '?';
    setVideoUrl(`${url}${separator}autoplay=1&rel=0`);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeYTModal = () => {
    setIsModalOpen(false);
    setVideoUrl('');
    document.body.style.overflow = '';
  };

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && isModalOpen) closeYTModal();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isModalOpen]);

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) closeYTModal();
  };

  const videos = [
    { thumb: '/assets/img/tours/tt1.webp', name: 'Andrew Taylor', role: "CIO, Children's Surgery Centers", url: 'https://www.youtube.com/embed/ScVXOBOq3O4' },
    { thumb: '/assets/img/tours/tt.webp', name: 'Chris Martin', role: 'CEO, Village Dental', url: 'https://www.youtube.com/embed/KjSdEEpDFu0' },
    { thumb: '/assets/img/tours/tt1.webp', name: 'Jeffly Archelus', role: 'Revenue Cycle Director, ICON Dental Partners', url: 'https://www.youtube.com/embed/H4M8wuDC8gg' },
    { thumb: '/assets/img/tours/tt1.webp', name: 'Matthew McGaw', role: 'Founder, DSO Compass', url: 'https://www.youtube.com/embed/MR05j6WskmQ' },
  ];

  return (
    <div>
      {/* Breadcrumbs */}
      <div
        className="breadcumb-wrapper"
        style={{
          backgroundImage: "url('/assets/img/breadcumb/test.webp')",
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="container z-index-common">
          <div className="breadcumb-content">
            <h1 className="breadcumb-title">Testimonials</h1>
            <div className="breadcumb-menu-wrap">
              <ul className="breadcumb-menu">
                <li><a href="/">Home</a></li>
                <li>Testimonials</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <section className="space-bottom">
        <div className="outer-wrap">
          <div className="filter-menu1 filter-menu-active wow fadeInUp wow-animated">
            <button className="tab-button active" data-filter="*">
              <i className="fas fa-sort-alpha-up" /> Visual Testimonials (A - Z)
            </button>
          </div>

          <style dangerouslySetInnerHTML={{__html: `
            .package-img { position: relative; overflow: hidden; }
            .yt-btn {
              position: absolute; top: 50%; left: 50%;
              transform: translate(-50%, -50%);
              width: 60px; height: 60px;
              background: rgba(255, 0, 0, 0.9); border-radius: 50%;
              display: flex; align-items: center; justify-content: center;
              cursor: pointer; transition: transform 0.2s ease, background 0.2s ease;
              z-index: 10; border: none; box-shadow: 0 4px 15px rgba(0,0,0,0.4);
            }
            .yt-btn:hover { transform: translate(-50%, -50%) scale(1.15); background: rgba(200, 0, 0, 1); }
            .yt-btn svg { margin-left: 4px; }
            .yt-modal-overlay {
              display: ${isModalOpen ? 'flex' : 'none'};
              position: fixed; inset: 0; background: rgba(0,0,0,0.85);
              z-index: 9999; align-items: center; justify-content: center;
            }
            .yt-modal-box {
              position: relative; width: min(90vw, 400px); aspect-ratio: 9/16;
              background: #000; border-radius: 12px; overflow: hidden;
              box-shadow: 0 20px 60px rgba(0,0,0,0.8);
            }
            .yt-modal-box iframe { width: 100%; height: 100%; border: none; }
            .yt-close {
              position: absolute; top: -40px; right: 0; background: none; border: none;
              color: #fff; font-size: 32px; cursor: pointer; line-height: 1; z-index: 10;
            }
            .yt-close:hover { color: #ff4444; }
          `}} />

          {/* YouTube Modal */}
          <div className="yt-modal-overlay" onClick={handleOverlayClick}>
            <div className="yt-modal-box">
              <button className="yt-close" onClick={closeYTModal}>✕</button>
              {videoUrl && (
                <iframe ref={iframeRef} src={videoUrl} allowFullScreen allow="autoplay; encrypted-media" title="YouTube Video" />
              )}
            </div>
          </div>

          <div className="container">
            <div className="shadow-content1">
              <h2 className="sec-title h1">Watch What Attendees Are Saying</h2>
              <p className="blog-text">From private equity leaders to DSO executives, hear firsthand how Destination DSO creates the conversations, connections, and partnerships driving the next chapter of dental industry growth.</p>
              <br /><br />

              <div className="row filter-active tours-active">
                {videos.map((v) => (
                  <div className="col-xl-3 col-lg-6 col-sm-6 filter-item hightTolow" key={v.url}>
                    <div className="package-style1">
                      <div className="package-img">
                        <img src={v.thumb} alt={v.name} />
                        <button className="yt-btn" onClick={() => openYTModal(v.url)}>
                          <svg width={22} height={22} viewBox="0 0 24 24" fill="white">
                            <polygon points="6,4 20,12 6,20" />
                          </svg>
                        </button>
                      </div>
                      <div className="package-content">
                        <div style={{ textAlign: 'center', marginTop: '12px' }}>
                          <p style={{ fontSize: '16px', fontWeight: '600', margin: '0 0 4px 0', color: '#333' }}>
                            {v.name}
                          </p>
                          {v.role.split(',').map((part, i) => (
                            <p key={i} style={{ fontSize: '13px', fontWeight: '400', margin: '0', color: '#555', lineHeight: '1.5' }}>
                              {part.trim()}
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <TestimonialSection />
      </section>

      <section className="benefits--layout1 space-top space-extra-bottom">
        <div className="benefits-element1" />
        <div
          className="img1"
          style={{
            backgroundImage: "url('/assets/img/benefits/b-4-1.webp')",
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        <br /><br /><br /><br />
        <div className="container">
          <div className="row justify-content-end">
            <div className="col-lg-6 mb-30">
              <div className="title-area">
                <span className="sec-subtitle">Sponsorship Opportunities</span>
                <h2 className="sec-title h1">Connect With DSO Decision-Makers</h2>
                <p className="sec-text pe-xl-5">
                  If you're looking to connect with DSO decision-makers in a meaningful way, sponsoring Destination DSO is a great move. It's not just about logos and lanyards — it's about being part of the conversation and building relationships that last beyond the event.
                </p>
              </div>
              <div className="about-bottom">
                <a href="speakers" className="vs-btn style5">More info</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Testimonials;