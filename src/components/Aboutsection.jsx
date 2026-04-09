import React from 'react';

const Aboutsection = () => {
  // Array of differentiators to keep the code clean and easily updatable
  const differentiators = [
    'Invite-Only',
    'High-Trust Environment',
    'Strategic Depth',
    'Curated Experience',
    'Meaningful Outcomes',
  ];

  return (
    <section className="about--layout4 space shape-mockup-wrap">
      <div className="container">
        <div className="row align-items-center justify-content-between">
          
          {/* Left Column - Images */}
          <div className="col-xl-6">
            <div className="img-box4">
              <div className="img-box4__img1">
                <img className="img1" src="assets/img/about/about-4-1.webp" alt="about image" />
              </div>
              <div className="img-box4__img2">
                <img className="img2" src="assets/img/about/about-4-2.webp" alt="about image" />
                <img className="img3" src="assets/img/about/about-4-3.webp" alt="about image" />
              </div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="col-xl-6">
            <div className="about-content">
              <div className="title-area">
                <span className="sec-subtitle">About Destination DSO</span>
                <h2 className="sec-title h1">Where DSO Leaders Shape The Future</h2>
                <p className="sec-text">
                  Destination DSO is an exclusive, invitation-only experience for a curated group of 
                  just 16 DSO leaders. Designed for the C-suite, it creates a high-trust, distraction-free environment 
                  for meaningful dialogue, strategic alignment, and real business outcomes.
                </p>
                <p className="sec-text">
                  Set in world-class destinations, it blends peer-level collaboration, premium experiences, and forward-thinking conversations—far beyond a traditional conference.
                </p>
                <span className="sec-subtitle">What sets Destination DSO apart:</span>
              </div>
              
              <ul className="about-list2">
                {differentiators.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>

              <a href="/about" className="vs-btn style5">
                More About Us
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Aboutsection;