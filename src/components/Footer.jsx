import React from 'react'

function Footer() {
  return (
    <div>{/* CTA Block */}
<div className="offer--layout">
  <div className="container">
    <div 
      className="offer-block" 
      style={{ 
        backgroundImage: "url('/assets/img/bg/offer-bg-4.webp')",
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="row align-items-center">
        <div className="col-lg-8 mb-30">
          <div className="white-title">
            <span className="sec-subtitle">Special invite for you</span>
            <h2 className="sec-title mb-0">Start your Destination with us</h2>
          </div>
        </div>
        <div className="col-lg-4 text-md-end text-center mb-30">
          <a href="/speakers" className="vs-btn style5">View Network</a>
        </div>
      </div>
    </div>
  </div>
</div>

{/* Footer */}
<footer 
  className="footer-layout4 shape-mockup-wrap" 
  style={{ 
    backgroundImage: "url('/assets/img/bg/footer-bg-4.webp')",
    backgroundSize: 'cover',
    backgroundPosition: 'center'
  }}
>
  <div className="container">
    <div className="footer-newsletter2">
      <div className="row align-items-center justify-content-between">
        <div className="col-lg-4 col-md-6 col-sm-6">
          <div className="footer-logo text-center d-block text-md-start">
            <a href="/">
              <img 
                src="/assets/img/white-logo.svg" 
                alt="DestinationDso" 
                style={{ width: '50%', maxWidth: '50%' }} 
                className="logo" 
              />
            </a>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 col-sm-12">
          <div className="social-style1 text-center text-md-end">
            <a href="#" target="_blank"><i className="fab fa-facebook-f" /></a>
            <a href="#" target="_blank"><i className="fab fa-instagram" /></a>
            <a href="#" target="_blank"><i className="fab fa-linkedin" /></a>
          </div>
        </div>
      </div>
    </div>
  </div>
  
  <div className="widget-area2">
    <div className="container">
      <div className="row g-5 justify-content-between">
        <div className="col-md-6 col-xl-3">
          <div className="widget footer-widget">
            <div className="vs-widget-about">
              <h3 className="widget_title">About Destination Dso</h3>
              <p className="footer-text">We are committed to creating a platform where business leaders, innovators, and professionals can come together to exchange ideas.</p>
            </div>
          </div>
        </div>
        <div className="col-md-6 col-xl-4">
          <div className="widget widget_nav_menu footer-widget">
            <h3 className="widget_title">Useful Links</h3>
            <div className="menu-all-pages-container">
              <ul className="menu">
                <li><a href="/about">About Us</a></li>
                <li><a href="/destinations">Destinations</a></li>
                <li><a href="/privacy">Privacy Policy</a></li>
                <li><a href="/contact">Contact Now</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  
  <div className="container">
    <div className="copyright-wrap">
      <div className="row justify-content-between align-items-center">
        <div className="col-lg-auto">
          <p className="copyright-text">
            Copyright <i className="fal fa-copyright" />
            {/* Replaced <script> tag with React JS expression */}
            {new Date().getFullYear()} 
            <a href="/">Destination DSO</a>. © Copyright 2026 - Destination DSO. All Rights Reserved
          </p>
        </div>
        <div className="col-auto d-none d-lg-block">
          <div className="copyright-menu">
            <ul className="list-unstyled">
              <li><a href="/privacy">Privacy</a></li>
              <li><a href="#">Terms & Conditions</a></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</footer></div>
  )
}

export default Footer