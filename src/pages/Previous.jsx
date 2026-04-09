import React from 'react';

function Previous() {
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

      {/* Blog/Road Map Section */}
      <div className="space-top space-extra-bottom blog-wrapper1 shape-mockup-wrap">
        {/* Shape 1 */}
        <div className="shape-mockup d-none d-xl-block spin z-index-negative" style={{ top: '-5%', left: '-5%' }}>
          <img src="/assets/img/shape/circle1.webp" alt="circle" />
        </div>
        
        {/* Shape 2 */}
        <div className="shape-mockup d-none d-xl-block jump z-index-negative" style={{ bottom: '5%', right: '5%' }}>
          <img src="/assets/img/shape/Dot.webp" alt="Dots" />
        </div>

        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-xxl-6 col-xl-7 col-lg-8 wow fadeInUp" data-wow-delay="0.3s">
              <div className="title-area">
                <span className="sec-subtitle">Past Destinations</span>
                <h2 className="sec-title h1"> Road Map</h2>
              </div>
            </div>
          </div>

          {/* Blog Card 1 */}
          <div className="blog-style4">
            <div className="blog-image">
              <img src="/assets/img/blog/cc.webp" alt="blog image" />
    
            </div>
            <div 
              className="blog-content" 
              style={{ 
                backgroundImage: "url('/assets/img/shape/blog-bg.webp')",
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              <a className="blog-date" href="/Pura"><i className="far fa-calendar-alt"></i> 13 - 17 Feb | 2026</a>
              <h3 className="blog-title"><a href="/Pura">Destination DSO <br />Costa Rica - Pura Vida</a></h3>
              <p className="blog-text">Discover the beauty of Costa Rica, a tropical paradise where the spirit of Pura Vida defines everyday life. From lush rainforests and stunning waterfalls to golden beaches and vibrant wildlife, Costa Rica offers an unforgettable travel experience.</p>
              <a className="vs-btn style4" href="/Pura">Read More</a>
            </div>
          </div>

          {/* Blog Card 2 */}
          <div className="blog-style4">
            <div className="blog-image">
              <img src="/assets/img/blog/baz.webp" alt="blog image" />
             
            </div>
            <div 
              className="blog-content" 
              style={{ 
                backgroundImage: "url('/assets/img/shape/blog-bg.webp')",
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              <a className="blog-date" href="/Beziers_France"><i className="far fa-calendar-alt"></i> 7 - 10 May | 2026</a>
              <h3 className="blog-title"><a href="/Beziers_France">Destination DSO <br /> Béziers, France , UK</a></h3>
              <p className="blog-text">Set in the sun-drenched Languedoc region of Southern France, Béziers is one of the oldest cities in Europe — where historic charm meets Mediterranean lifestyle...</p>
              <a className="vs-btn style4" href="/Beziers_France">Read More</a>
            </div>
          </div>

        </div>
      </div>

      {/* Top Destination Section */}
      <section className="space space-bottom">
        <div className="container">
          <div className="row justify-content-between align-items-center">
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
                <h4 className="destination-name"><a href="/gallery">-Atlanta</a></h4>
          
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
                <h4 className="destination-name"><a href="/gallery  ">Trailblazers</a></h4>
        
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}

export default Previous;