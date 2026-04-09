import React from 'react';

function About() {
  return (
    <div>
      {/* FIX 1: Added inline style for breadcrumbs background */}
      <div
        className="breadcumb-wrapper"
        style={{
          backgroundImage: "url('/assets/img/breadcumb/about.webp')",
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="container z-index-common">
          <div className="breadcumb-content">
            <h1 className="breadcumb-title">About Us</h1>
            <div className="breadcumb-menu-wrap">
              <ul className="breadcumb-menu">
                <li><a href="/">Home</a></li>
                <li>About Us</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <section className="about-layout1 bg-smoke" style={{ paddingTop: '40px', paddingBottom: '40px' }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="about-content">
                <div className="title-area">
                  <h3 className="title">About Destination DSO</h3><br/>
                  <p className="sec-text">Destination DSO is an exclusive, invitation-only experience for a curated group of just 16 DSO leaders.
                    Designed for the C-suite executives, it creates 
                    a high-trust, distraction-free environment for meaningful dialogue, strategic alignment, and real business outcomes.</p>
               <p className="sec-text">Set in world-class destinations, it blends peer-level collaboration, 
                    premium experiences, and forward-thinking conversations—far beyond a traditional conference.</p>
              
              
                </div> 
             
                <ul className="about-list3">
                  <li className="list-item">
                    <div className="icon-content">
                      <h3 className="title">What sets Destination DSO apart:</h3>
                      <p className="text">
                      </p><div className="tour-plan">
                        <ul className="tp-list">
                          <li><b>Invite-Only: </b>Limited to 16 vetted DSO executives to ensure quality of conversation and alignment</li>
                          <li><b>High-Trust Environment:</b> Confidential, peer-level discussions with no distractions or sales noise</li>
                          <li><b>Strategic Depth: </b>Focused on scaling, operational excellence, and future-forward innovation</li>
                          <li><b>Curated Experience: </b>Premium destinations and experiences that foster genuine relationships</li>
                          <li><b>Meaningful Outcomes: </b>Designed to drive partnerships, ideas, and tangible business impact</li>
                        </ul>
                      </div>
                      <p className="sec-text">Destination DSO is where relationships are built, strategies are sharpened, and the future of DSOs is shaped—together.</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="img-box3">
               <div className="box1">
  <div className="media-box1" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '6px', color:'red'}}>
    <span className="media-info" style={{ fontSize: '3.5rem', fontWeight: '800', lineHeight: '1' }}>16</span>
    <p className="media-text" style={{ fontSize: '0.85rem', fontWeight: '800', letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0', lineHeight: '1.4' }}>
      Leaders <br /> Exclusively Invited
    </p>
  </div>
</div>
                <img className="img1" src="/assets/img/about/img-3-1.webp" alt="about image" />
                <div className="bottom-img">
                  <img className="img3" src="/assets/img/about/img-3-2.webp" alt="about image" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: '40px', paddingBottom: '40px' }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="image-box1">
                <img className="img1" src="/assets/img/about/img-2-1.webp" alt="about image1" />
                <img className="img2" src="/assets/img/about/img-2-2.webp" alt="about image2" />
                <div className="media-box1">
                  <span className="media-info">40 Years</span>
                  <p className="media-text">Of Experience</p>
                </div>
                <div className="media-box2">
                  <span className="media-info">480 +</span>
                  <p className="media-text">Happy Travellers</p>
                </div>
              </div>
            </div>
            <div className="col-lg-5">
              <div className="about-content">
                <div className="title-area">
                  <span className="sec-subtitle">We are DestinationDSO</span>
                  <h2 className="sec-title h1">Where DSO Leaders Shape The Future </h2>
                  <p className="sec-text">Destination DSO was born from a simple but powerful idea: bring the most forward-thinking 
                    leaders in the DSO industry together in one place
                    — not just to talk shop, but to build real relationships, exchange ideas, and move the industry forward.</p>
                  <span className="sec-subtitle">Key Highlights</span>
                </div>
                <ul className="about-list1">
                  <li>Invitation-Only Leadership Network </li>
                  <li>Powerful Industry Connections.</li>
                  <li> Strategic Peer Conversations.</li>
                  <li> Actionable Insights</li>
                  <li> Inspiring Global Destinations.</li>
                  <li>A Community Driving Progress.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-layout1 bg-smoke" style={{ paddingTop: '40px', paddingBottom: '40px' }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="about-content">
                <div className="title-area">
                  <h2 className="sec-title h1">Shaping the Future of DSO Leadership</h2>
                  <p className="sec-text">Our mission is to build a space where DSO leaders can come together, exchange ideas, and help shape what's next — not in a stuffy boardroom, but in a real, relaxed setting where conversations can flow and good ideas have room to grow.</p>
                </div>
                <ul className="about-list3">
                  <li className="list-item">
                    <div className="about-icon">
                      <img src="/assets/img/icons/about-icon1.webp" alt="about-icon" />
                    </div>
                    <div className="icon-content">
                      <h3 className="title">Building Real Connections</h3>
                      <p className="text">
                        What started as a gathering of a few passionate leaders has grown into a can't-miss event for executives and decision-makers across the industry.</p>
                    </div>
                  </li>
                  <li className="list-item">
                    <div className="about-icon">
                      <img src="/assets/img/icons/about-icon2.webp" alt="about-icon" />
                    </div>
                    <div className="icon-content">
                      <h3 className="title">Creating Lasting Impact</h3>
                      <p className="text">It's more than just another conference — it's a community of trailblazers who are shaping what's next in the industry.</p>
                    </div>
                  </li>
                </ul>
                <div className="about-bottom">
                  <a href="/contact" className="vs-btn style5">More Info</a>
                  <div className="item2">
                    <div className="item2__icon">
                      <img src="/assets/img/icons/phone-icon-2.svg" alt="phone icon 1" />
                    </div>
                    
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="img-box3">
                <div className="box1">
                </div>
                <img className="img1" src="/assets/img/about/qw.webp" alt="about image" />
                <div className="bottom-img">
                  <img className="img3" src="/assets/img/about/qe.webp" alt="about image" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <section className="benefits--layout1" style={{ paddingTop: '40px', paddingBottom: '40px' }}>
        <div className="benefits-element1" />
        
        <div 
          className="img1" 
          style={{ 
            backgroundImage: "url('/assets/img/benefits/b-4-1.webp')",
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }} 
        />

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
                <div className="item2">
                  <div className="item2__icon">
                    <img src="/assets/img/icons/phone-icon-2.svg" alt="phone icon 1" />
                  </div>
                  
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <br/><br/>
      <div className="row justify-content-center text-center" style={{ margin: '20px 0' }}>
        <div className="col-xxl-6 col-xl-7 col-lg-8 wow fadeInUp" data-wow-delay="0.3s">
          <div className="title-area">
            <h2 className="sec-title h1">Join our growing list Attendees</h2>
          </div>
        </div>
      </div>

      <section 
        className="brand--layout5"
        style={{
          backgroundImage: "url('/assets/img/bg/bg-5-1.webp')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          paddingTop: '40px',
          paddingBottom: '40px'
        }}
      >
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-30">
              <div className="brand__list">
                <span className="line one" />
                <span className="line two" />
                <span className="line three" />
                <div className="brand-item"><img src="/assets/img/brand/b1.webp" alt="about brand" /></div>
                <div className="brand-item"><img src="/assets/img/brand/b2.webp" alt="about brand" /></div>
                <div className="brand-item"><img src="/assets/img/brand/b3.webp" alt="about brand" /></div>
                <div className="brand-item"><img src="/assets/img/brand/b4.webp" alt="about brand" /></div>
                <div className="brand-item"><img src="/assets/img/brand/b5.webp" alt="about brand" /></div>
                <div className="brand-item"><img src="/assets/img/brand/b6.webp" alt="about brand" /></div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="brand__list">
                <span className="line one" />
                <span className="line two" />
                <span className="line three" />
                <div className="brand-item"><img src="/assets/img/brand/b7.webp" alt="about brand" /></div>
                <div className="brand-item"><img src="/assets/img/brand/b8.webp" alt="about brand" /></div>
                <div className="brand-item"><img src="/assets/img/brand/b9.webp" alt="about brand" /></div>
                <div className="brand-item"><img src="/assets/img/brand/b10.webp" alt="about brand" /></div>
                <div className="brand-item"><img src="/assets/img/brand/b11.webp" alt="about brand" /></div>
                <div className="brand-item"><img src="/assets/img/brand/b12.webp" alt="about brand" /></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container" style={{ paddingTop: '20px', paddingBottom: '20px' }}>
        <div className="row justify-content-center text-center">
          <div className="col-xxl-6 col-xl-7 col-lg-8 wow fadeInUp" data-wow-delay="0.3s">
            <div className="title-area">
              <a href="/contact" className="vs-btn style5">Join Sponsors</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
