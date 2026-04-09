import React from 'react';

const reducedSpacing = {
  sectionGap: { paddingTop: '40px', paddingBottom: '40px' },
  smallGap: { marginBottom: '24px' },
};

function Destinations() {
  return (
    <div>
      {/* Breadcrumb Section */}
      <div 
        className="breadcumb-wrapper" 
        style={{ 
          backgroundImage: "url('/assets/img/breadcumb/destination.webp')",
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="container z-index-common">
          <div className="breadcumb-content">
            <h1 className="breadcumb-title">Destinations</h1>
            <div className="breadcumb-menu-wrap">
              <ul className="breadcumb-menu">
                <li><a href="index.html">Home</a></li>
                <li>Destinations</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Blog / Road Map Section */}
      <div className="blog-wrapper1 shape-mockup-wrap" style={reducedSpacing.sectionGap}>
        {/* Shape 1 */}
        <div 
          className="shape-mockup d-none d-xl-block spin z-index-negative" 
          style={{ top: '-5%', left: '-5%' }}
        >
          <img src="/assets/img/shape/circle1.webp" alt="circle" />
        </div>
        
        {/* Shape 2 */}
        <div 
          className="shape-mockup d-none d-xl-block jump z-index-negative" 
          style={{ bottom: '5%', right: '5%' }}
        >
          <img src="/assets/img/shape/Dot.webp" alt="Dots" />
        </div>

        <div className="container">
          <div className="row justify-content-center text-center" style={reducedSpacing.smallGap}>
            <div className="col-xxl-6 col-xl-7 col-lg-8 wow fadeInUp" data-wow-delay="0.3s">
              <div className="title-area">
                <span className="sec-subtitle">2026 Destinations</span>
                <h2 className="sec-title h1"> Road Map</h2>
              </div>
            </div>
          </div>

          {/* Blog Card 1 */}
          <div className="blog-style4" style={{ marginBottom: '20px' }}>
            <div className="blog-image">
              <img src="/assets/img/blog/sigs.webp" alt="blog image" />
             
            </div>
            <div 
              className="blog-content" 
              style={{ 
                backgroundImage: "url('/assets/img/shape/blog-bg.webp')",
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              <a className="blog-date" href="/SigSauer"><i className="far fa-calendar-alt"></i> May 31 - Jun 2 | 2026</a>
              <h3 className="blog-title"><a href="/SigSauer">Destination DSO <br />Bullseye Summit 2026 -New Hampshire, USA</a></h3>
              <p className="blog-text">Located in the scenic New England region of the United States, New Hampshire offers a blend of rugged natural beauty, historic coastal towns, and world-class training facilities...</p>
              <a className="vs-btn style4" href="/SigSauer">Read More</a>
            </div>
          </div>

          {/* Blog Card 2 */}
          <div className="blog-style4" style={{ marginBottom: '20px' }}>
            <div className="blog-image">
              <img src="/assets/img/blog/jac3.webp" alt="blog image" />
           
            </div>
            <div 
              className="blog-content" 
              style={{ 
                backgroundImage: "url('/assets/img/shape/blog-bg.webp')",
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              <a className="blog-date" href="/Jacksonhole"><i className="far fa-calendar-alt"></i> Aug 30 - Sep 1 | 2026</a>
              <h3 className="blog-title"><a href="/Jacksonhole">Destination DSO <br />Jackson Hole, Wyoming – Executive Wilderness Experience , USA</a></h3>
              <p className="blog-text">Nestled in the heart of the American Rocky Mountains, Jackson Hole, Wyoming is one of the most breathtaking destinations in North America...</p>
              <a className="vs-btn style4" href="/Jacksonhole">Read More</a>
            </div>
          </div>

          {/* Blog Card 3 */}
          <div className="blog-style4" style={{ marginBottom: '20px' }}>
            <div className="blog-image">
              <img src="/assets/img/blog/texx4.webp" alt="blog image" />
          
            </div>
            <div 
              className="blog-content" 
              style={{ 
                backgroundImage: "url('/assets/img/shape/blog-bg.webp')",
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              <a className="blog-date" href="/texa"><i className="far fa-calendar-alt"></i> Nov 14 - 17 | 2026</a>
              <h3 className="blog-title"><a href="/texa">Destination DSO <br />Texas Ranch Experience , USA</a></h3>
              <p className="blog-text">Texas is synonymous with big landscapes, bold leadership, and authentic Western hospitality.The Destination DSO Texas Ranch Experience will take place at a luxury ranch setting in the heart of Texas Hill Country...</p>
              <a className="vs-btn style4" href="/texa">Read More</a>
            </div>
          </div>
        </div>
      </div>

      {/* Past Events Button */}
      <div className="container" style={{ marginBottom: '20px' }}>
        <div className="row justify-content-center text-center">
          <div className="col-xxl-6 col-xl-7 col-lg-8 wow fadeInUp" data-wow-delay="0.3s">
            <div className="title-area">
              <a href="/previous" className="vs-btn style5">Past Events</a>
            </div>
          </div>
        </div>
      </div>

      {/* Top Destination Section */}
      <section style={reducedSpacing.sectionGap}>
        <div className="container">
          <div className="row justify-content-between align-items-center" style={reducedSpacing.smallGap}>
            <div className="col-lg-7 mx-auto">
              <div className="title-area text-center">
                <span className="sec-subtitle">Top Destination</span>
                <h2 className="sec-title h1">Some of our Top Destination Around the World</h2>
              </div>
            </div>
          </div>
          
          <div className="destination-list">
            
            {/* Card 1 */}
            <div 
              className="destination-style3" 
              style={{ 
                cursor: 'pointer', 
                backgroundImage: "url('/assets/img/destinations/puravida.webp')",
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }} 
              onClick={() => window.location.href = '/gallery'}
            >
              <div className="destination-info">
                <h4 className="destination-name"><a href="/gallery">Costa Rica- Pura Vida</a></h4>
               
              </div>
            </div>

            {/* Card 2 */}
            <div 
              className="destination-style3" 
              style={{ 
                cursor: 'pointer', 
                backgroundImage: "url('/assets/img/destinations/braxton.webp')",
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }} 
              onClick={() => window.location.href = '/gallery'}
            >
              <div className="destination-info">
                <h4 className="destination-name"><a href="/gallery">Braxton</a></h4>
             
              </div>
            </div>

            {/* Card 3 */}
            <div 
              className="destination-style3" 
              style={{ 
                cursor: 'pointer', 
                backgroundImage: "url('/assets/img/destinations/atlanta.webp')",
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }} 
              onClick={() => window.location.href = '/gallery'}
            >
              <div className="destination-info">
                <h4 className="destination-name"><a href="/gallery">Atlanta</a></h4>
     
              </div>
            </div>

            {/* Card 4 */}
            <div 
              className="destination-style3" 
              style={{ 
                cursor: 'pointer', 
                backgroundImage: "url('/assets/img/destinations/wyoming.webp')",
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }} 
              onClick={() => window.location.href = '/gallery'}
            >
              <div className="destination-info">
                <h4 className="destination-name"><a href="/gallery">Wyoming</a></h4>
              
              </div>
            </div>

            {/* Card 5 */}
            <div 
              className="destination-style3" 
              style={{ 
                cursor: 'pointer', 
                backgroundImage: "url('/assets/img/destinations/trailblazers.webp')",
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }} 
              onClick={() => window.location.href = '/gallery'}
            >
              <div className="destination-info">
                <h4 className="destination-name"><a href="/gallery">Trailblazers</a></h4>
           
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}

export default Destinations;