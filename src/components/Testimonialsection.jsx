import React, { useState, useEffect } from 'react';

function Testimonialsection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(2);
  const [isTransitioning, setIsTransitioning] = useState(true);

  // Testimonial Data
  const testimonials = [
    {
      text: '"I love every minute of it. Well planned, great content and the experience on Tuesday was awesome. Nice job!"',
      name: 'Betsy Engle',
      stars: 4
    },
    {
      text: '"The event was good and provide a ton of info!"',
      name: 'Danielle Cuthbertson',
      stars: 4
    },
  
    {
      text: '"Love the creativity, great attendee list and I love the relation building aspect!"',
      name: 'Dan Prestegaard',
      stars: 4
    }
  ];

  // Handle Responsive Slides
  useEffect(() => {
    const handleResize = () => {
      const newSlides = window.innerWidth < 768 ? 1 : 2;
      setSlidesToShow(newSlides);
      if (activeIndex >= testimonials.length) {
        setIsTransitioning(false);
        setActiveIndex(0);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [activeIndex, testimonials.length]);

  // Clone items for seamless infinite loop
  const extendedTestimonials = [...testimonials, ...testimonials.slice(0, slidesToShow)];

  // Auto-play (infinite)
  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setActiveIndex((prev) => prev + 1);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Reset position instantly when reaching cloned items
  const handleTransitionEnd = () => {
    if (activeIndex >= testimonials.length) {
      setIsTransitioning(false);
      setActiveIndex(0);
    }
  };

  return (
    <section
      className="space testimonial-style2"
      style={{
        backgroundImage: "url('/assets/img/bg/testimonial-bg-2.webp')",
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="container">
        <div className="row">
          <div className="col-lg-6 col-md-6">
            <div className="title-area white-title">
              <h2 className="sec-title h1">What Our Attendees Say</h2>
            </div>
          </div>
        </div>

        {/* Seamless infinite carousel */}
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
                <div className="testi-style2">
                  <div className="testi-body">
                    <p className="testi-text">{item.text}</p>
                    <div className="testi-rating">
                  
                    </div>
                  </div>
                  <h3 className="testi-name">{item.name}</h3>
                  <span className="testi-degi"></span>
                  <div className="testi-avater"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default Testimonialsection;