import React, { useState, useEffect } from 'react';

function Testhome() {
  // --- Testimonials State ---
  const [activeIndex, setActiveIndex] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(2);
  const [isTransitioning, setIsTransitioning] = useState(true);

  // --- Video Modal State ---
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [videoUrl, setVideoUrl] = useState('');
  const videoId = 'MR05j6WskmQ';

  // --- Testimonials Data ---
  const testimonials = [
    {
      name: 'Betsy Engle',
      text: '"I loved every minute of it. Well planned, great content, and the experience on Tuesday was awesome. Nice job!".'
    },
    {
      name: 'Danielle Cuthbertson',
      text: '"The event was good and provide a lot of info!".'
    },
    {
      name: 'Dan Prestegaard',
      text: '"Love the creativity,great attendee list and i love and i like the relation building aspect!"'
    },
    {
      name: 'Santosh Patel',
      text: 'Great event! Hotel was great.Two night event in the future will be great for team building!'
    },
  
  ];

  // --- Responsive Slides Logic ---
  useEffect(() => {
    const handleResize = () => {
      const newSlides = window.innerWidth < 992 ? 1 : 2;
      setSlidesToShow(newSlides);
      // If resizing while in the cloned section, safely reset to start
      if (activeIndex >= testimonials.length) {
        setIsTransitioning(false);
        setActiveIndex(0);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [activeIndex, testimonials.length]);

  // Clone items for a seamless infinite loop
  const extendedTestimonials = [...testimonials, ...testimonials.slice(0, slidesToShow)];

  // --- Auto-play Logic (Infinite) ---
  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setActiveIndex((prev) => prev + 1);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // --- Reset position instantly when reaching cloned items ---
  const handleTransitionEnd = () => {
    if (activeIndex >= testimonials.length) {
      setIsTransitioning(false);
      setActiveIndex(0);
    }
  };

  // --- Video Modal Functions ---
  const openVideoModal = (e) => {
    e.preventDefault();
    setVideoUrl(`https://www.youtube.com/embed/${videoId}?autoplay=1&loop=1&playlist=${videoId}`);
    setIsVideoModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeVideoModal = () => {
    setVideoUrl('');
    setIsVideoModalOpen(false);
    document.body.style.overflow = '';
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) closeVideoModal();
  };

  // --- Escape Key Handler ---
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && isVideoModalOpen) closeVideoModal();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isVideoModalOpen]);

  return (
    <>
      {/* Inline Styles for responsive gallery height */}
      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 991px) {
          .gallery-style5 {
            min-height: 312px !important;
          }
        }
      `}} />

      {/* ================= TESTIMONIALS SECTION ================= */}
      <section
        className="space-top testimonial-style4"
        style={{
          backgroundImage: "url('/assets/img/bg/testimonial-bg-4.webp')",
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="container">
          <div className="row">
            {/* Left Column - Title */}
            <div className="col-lg-4">
              <div className="title-area white-title">
                <span className="sec-subtitle">Testimonials</span>
                <h2 className="sec-title h1">What Our Attendees Are Saying</h2>
                <p className="sec-text pe-xl-5">
                  From private equity leaders to DSO executives, hear firsthand how Destination DSO creates the conversations, connections, and partnerships driving the next chapter of dental industry growth.
                </p>
                <div className="pt-lg-3">
                  <a href="/testimonials" className="vs-btn style6">Discover More</a>
                </div>
              </div>
            </div>

            {/* Right Column - Slider */}
            <div className="col-lg-8">
              <div style={{ overflow: 'hidden', width: '100%' }}>
                <div
                  onTransitionEnd={handleTransitionEnd}
                  style={{
                    display: 'flex',
                    transition: isTransitioning ? 'transform 0.5s ease-in-out' : 'none',
                    transform: `translateX(-${activeIndex * (100 / slidesToShow)}%)`
                  }}
                >
                  {extendedTestimonials.map((item, index) => (
                    <div
                      key={index}
                      style={{
                        width: `${100 / slidesToShow}%`,
                        flexShrink: 0,
                        paddingLeft: '15px',
                        paddingRight: '15px',
                        boxSizing: 'border-box'
                      }}
                    >
                      <div className="testi-style3">
                        {/* Background Shape */}
                        <img className="testi-bg" src="/assets/img/shape/client-4.svg" alt="client" />
                        
                        <div className="testi-body">
                          <div className="testi-header">
                            <div className="testi-avater"></div>
                            <div className="testi-client">
                         
                              <h3 className="testi-name">{item.name}</h3>
                           
                            </div>
                          </div>
                          <p className="testi-text">{item.text}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= GALLERY / VIDEO SECTION ================= */}
      <section>
        <div className="container">
          <div
            className="gallery-style5"
            style={{
              backgroundImage: "url('/assets/img/gallery/gallery-4-1.webp')",
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              minHeight: '480px'
            }}
          >
            <div className="gallery-content">
              {/* Play Button */}
              <a href="#" className="play-btn style2" onClick={openVideoModal}>
                <i className="fas fa-play"></i>
              </a>

              <div className="white-title2">
                <span className="sec-subtitle">What DDSO Leaders say</span>
                <h2 className="sec-title h1">Breathtaking cities</h2>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= VIDEO MODAL ================= */}
      <div
        onClick={handleOverlayClick}
        style={{
          display: isVideoModalOpen ? 'flex' : 'none',
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'rgba(0,0,0,0.8)',
          zIndex: 9999,
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <div style={{ position: 'relative', width: '350px', height: '622px' }}>
          <button
            onClick={closeVideoModal}
            style={{
              position: 'absolute',
              top: '-40px',
              right: 0,
              background: 'none',
              border: 'none',
              color: '#fff',
              fontSize: '28px',
              cursor: 'pointer'
            }}
          >
            &times;
          </button>
          {videoUrl && (
            <iframe
              width="350"
              height="622"
              src={videoUrl}
              title="YouTube Short"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ borderRadius: '12px' }}
            />
          )}
        </div>
      </div>
    </>
  );
}

export default Testhome;