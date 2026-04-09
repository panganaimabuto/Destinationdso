import React from 'react'
import Aboutsection from '../components/Aboutsection';
import Sponsors from '../components/Sponsors';
import Attendees from '../components/Attendees';

import Top from '../components/Top';
import Mainhero from '../components/Mainhero';
import Stats from '../components/Stats';
import Slider from '../components/Slider';
import Testhome from '../components/Testhome';
function Home() {
  return (



<div>

<Mainhero/>
  
 <div className="space-top space-extra-bottom blog-wrapper1 shape-mockup-wrap">
  {/* Shape 1: Converted data-top and data-left to inline style */}
  <div 
    className="shape-mockup d-none d-xl-block spin z-index-negative" 
    style={{ top: '-5%', left: '-5%' }}
  >
    <img src="/assets/img/shape/circle1.webp" alt="circle" />
  </div>
  
  {/* Shape 2: Converted data-bottom and data-right to inline style */}
  <div 
    className="shape-mockup d-none d-xl-block jump z-index-negative" 
    style={{ bottom: '5%', right: '5%' }}
  >
    <img src="/assets/img/shape/Dot.webp" alt="Dots" />
  </div>

  <div className="container">
    <div className="row justify-content-center text-center">
      <div className="col-xxl-6 col-xl-7 col-lg-8 wow fadeInUp" data-wow-delay="0.3s">
        <div className="title-area">
          <span className="sec-subtitle">Up Coming Destinations</span>
          <h2 className="sec-title h1">Built for Leaders. Designed for Experience.</h2>
        </div>
      </div>
    </div>
   
    {/* Blog Card */}
    <div className="blog-style4">
      <div className="blog-image">
        <img src="/assets/img/blog/sigs.webp" alt="blog image" />
        <div className="category-tag"><a href="#"><i className="fas fa-tag" /> Tips</a></div>
      </div>
      
      {/* Converted data-bg-src to inline style for background image */}
      <div 
        className="blog-content" 
        style={{ 
          backgroundImage: "url('/assets/img/shape/blog-bg.webp')",
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <a className="blog-date" href="/SigSauer"><i className="far fa-calendar-alt"></i> May 31 - June 2 | 2026</a>
        <h3 className="blog-title"><a href="/SigSauer">Destination DSO <br /> Bullseye Summit 2026 -New Hampshire, UK</a></h3>
        <p className="blog-text">Located in the scenic New England region of the United States, New Hampshire offers a blend of rugged natural beauty, historic coastal towns, and world-class training facilities...</p>
        <a className="vs-btn style4" href="/SigSauer">Read More</a>
      </div>
    </div>
  </div>
</div>


  <div className="container">
    <div className="row justify-content-center text-center">
      <div className="col-xxl-6 col-xl-7 col-lg-8 wow fadeInUp" data-wow-delay="0.3s">
        <div className="title-area">
          <a href="/destinations" className="vs-btn style5">More Destinations</a>
        </div>
      </div>
    </div>
  </div>
  <Aboutsection/>
  <Sponsors/>
   <Attendees/>
  <Stats/>
  <section className="space shape-mockup-wrap">
  <div className="shape-mockup d-none d-xl-block ripple-animation z-index-negative" data-top="10%" data-left="5%">
    <img src="assets/img/shape/Ballon.webp" alt="svg" />
  </div>
  <div className="shape-mockup d-none d-xl-block jump z-index-negative" data-top="10%" data-right="10%">
    <img src="assets/img/shape/up-arrow.webp" alt="svg" />
  </div>
  <div className="shape-mockup d-none d-xl-block jump z-index-negative" data-bottom="0%" data-left="0%">
    <img className="plane2" src="assets/img/shape/plane2.webp" alt="svg" />
  </div>
  <div className="shape-mockup d-none d-xl-block jump z-index-negative" data-bottom="15%" data-right="5%">
    <img src="assets/img/shape/Lines.webp" alt="svg" />
  </div>
  <div className="container">
    <div className="row align-items-center">
      <div className="col-xl-5">
        <div className="about-content">
          <div className="title-area">
            <h2 className="sec-title h1">Exclusive C-Suite Gathering</h2>
            <p className="sec-text">Destination DSO is an invitation-only experience for the leaders shaping the future of dental organizations.
              CEOs, founders, and industry innovators gather in extraordinary destinations to exchange ideas, build trusted relationships, and unlock new opportunities for growth.
              .</p>
          </div>
          <a href="speakers" className="vs-btn style4">Speakers and Attendees</a>
        </div>
      </div>
      <div className="col-xl-6">
        <div className="img-box3">
          <img className="img1" src="assets/img/about/about-1-1.webp" alt="about image" />
          <div className="bottom-img">
            <img className="img2" src="assets/img/about/about-1-2.webp" alt="about image" />
            <img className="img3" src="assets/img/about/about-1-3.webp" alt="about image" />
          </div>
        </div>
      </div>
    </div>
  </div>
</section><Testhome/>
<Slider/>


</div>






  )
}

export default Home