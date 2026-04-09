import React from 'react'

function Top() {
  return (
   <div>
  
  <div className="offcanvas__overlay" />
  <div className="search-wrap">
    <div className="search-inner">
      <i className="fas fa-times search-close" id="search-close" />
      <div className="search-cell">
        <form method="get">
          <div className="search-field-holder">
            <input type="search" className="main-search-input" placeholder="Search..." />
          </div>
        </form>
      </div>
    </div>
  </div>
  {/* =====================================================
   TOP DESTINATION SECTION
   HOW TO ADD IMAGES PER DESTINATION:
   - Each .new-top-desti-thumb gets data-gallery="unique-key"
   - The data-images attribute holds a JSON array of objects:
       [{"src":"path/to/img.webp","label":"Photo Title"}, ...]
   - Add as many images as you want per destination
    ====================================================== */}
  <section className="top-destination-section section-padding fix">
    <div className="container">
      <div className="section-title text-center">
        <span className="sub-title wow fadeInUp">Top Destination</span>
        <h2 className="wow fadeInUp" data-wow-delay=".3s">DDSO Popular Destinations</h2>
      </div>
      <div className="new-top-destination-wrapper">
        <div className="row">
          <div className="col-lg-6">
            <div className="row">
              <div className="col-md-6">
                {/* DESTINATION 1: United Kingdom */}
                <div className="new-top-desti-thumb" data-gallery="Atlanta" data-images="[
                                   {&quot;src&quot;:&quot;slider/img/destination/new/1.webp&quot;,&quot;label&quot;:&quot;Atlanta&quot;},
                                   {&quot;src&quot;:&quot;slider/img/destination/new/2.webp&quot;,&quot;label&quot;:&quot;Atlanta&quot;},
                                   {&quot;src&quot;:&quot;slider/img/destination/new/3.webp&quot;,&quot;label&quot;:&quot;Atlanta&quot;}
                                   
                               ]">
                  <img src="slider/img/destination/new/4.webp" alt="img" />
                  <a className="icon">
                    <i className="fa-regular fa-plus" />
                  </a>
                  <div className="content">
                    <h4><a href="destination-details.html">Atlanta </a></h4>
                    <p>40 Travelers</p>
                  </div>
                </div>
                {/* DESTINATION 2: France */}
                <div className="new-top-desti-thumb" data-gallery="Wyoming" data-images="[
                                   {&quot;src&quot;:&quot;slider/img/destination/new/aa.webp&quot;,&quot;label&quot;:&quot;Wyoming&quot;},
                                   {&quot;src&quot;:&quot;slider/img/destination/new/bb.webp&quot;,&quot;label&quot;:&quot;Wyoming&quot;}
                               ]">
                  <img src="slider/img/destination/new/cc.webp" alt="img" />
                  <a className="icon">
                    <i className="fa-regular fa-plus" />
                  </a>
                  <div className="content">
                    <h4><a href="destination-details.html"> Wyoming</a></h4>
                    <p>40+  Travelers</p>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                {/* DESTINATION 3: Italy */}
                <div className="new-top-desti-thumb" data-gallery="TrailBlazers" data-images="[
                                   {&quot;src&quot;:&quot;slider/img/destination/new/q.webp&quot;,&quot;label&quot;:&quot;TrailBlazers&quot;},
                                   {&quot;src&quot;:&quot;slider/img/destination/new/w.webp&quot;,&quot;label&quot;:&quot;TrailBlazers&quot;},
                                   {&quot;src&quot;:&quot;slider/img/destination/new/e.webp&quot;,&quot;label&quot;:&quot;TrailBlazers&quot;}
                               ]">
                  <img src="slider/img/destination/new/07.webp" alt="img" />
                  <a className="icon">
                    <i className="fa-regular fa-plus" />
                  </a>
                  <div className="content">
                    <h4><a href="destination-details.html">TrailBlazers</a></h4>
                    <p>40+  Travelers</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="row">
              <div className="col-md-6">
                {/* DESTINATION 4: Spain */}
                <div className="new-top-desti-thumb" data-gallery="spain" data-images="[
                                   {&quot;src&quot;:&quot;slider/img/destination/new/z.webp&quot;,&quot;label&quot;:&quot;Spain - Barcelona&quot;},
                                   {&quot;src&quot;:&quot;slider/img/destination/new/c.webp&quot;,&quot;label&quot;:&quot;Spain - Madrid&quot;}
                               ]">
                  <img src="slider/img/destination/new/v.webp" alt="img" />
                  <a className="icon">
                    <i className="fa-regular fa-plus" />
                  </a>
                  <div className="content">
                    <h4><a href="destination-details.html">OutDoor</a></h4>
                    <p>40+  Travelers</p>
                  </div>
                </div>
                {/* DESTINATION 5: Germany */}
                <div className="new-top-desti-thumb" data-gallery="germany" data-images="[
                                   {&quot;src&quot;:&quot;slider/img/destination/new/66.webp&quot;,&quot;label&quot;:&quot;Germany - Berlin&quot;},
                                   {&quot;src&quot;:&quot;slider/img/destination/new/77.webp&quot;,&quot;label&quot;:&quot;Germany - Munich&quot;},
                                   {&quot;src&quot;:&quot;slider/img/destination/new/88.webp&quot;,&quot;label&quot;:&quot;Germany - Hamburg&quot;}
                               ]">
                  <img src="slider/img/destination/new/99.webp" alt="img" />
                  <a className="icon">
                    <i className="fa-regular fa-plus" />
                  </a>
                  <div className="content">
                    <h4><a href="destination-details.html">Raft</a></h4>
                    <p>40+  Travelers</p>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                {/* DESTINATION 6: Greece */}
                <div className="new-top-desti-thumb" data-gallery="greece" data-images="[
                                      {&quot;src&quot;:&quot;slider/img/destination/new/w2.webp&quot;,&quot;label&quot;:&quot;Germany - Berlin&quot;},
                                   {&quot;src&quot;:&quot;slider/img/destination/new/w3.webp&quot;,&quot;label&quot;:&quot;Germany - Munich&quot;},
                                   {&quot;src&quot;:&quot;slider/img/destination/new/w4.webp&quot;,&quot;label&quot;:&quot;Germany - Hamburg&quot;}
                               ]">
                  <img src="slider/img/destination/new/w1.webp" alt="img" />
                  <a className="icon">
                    <i className="fa-regular fa-plus" />
                  </a>
                  <div className="content">
                    <h4><a href="destination-details.html">Wyoming-Wine Tasting</a></h4>
                    <p>40+  Travelers</p>
                  </div>
                </div>
                {/* DESTINATION 7: Portugal */}
                <div className="new-top-desti-thumb" data-gallery="portugal" data-images="[
                                     {&quot;src&quot;:&quot;slider/img/destination/new/ac1.webp&quot;,&quot;label&quot;:&quot;Germany - Pura Vida&quot;},
                                   {&quot;src&quot;:&quot;slider/img/destination/new/a1.webp&quot;,&quot;label&quot;:&quot;Germany - Pura Vida&quot;},
                                   {&quot;src&quot;:&quot;slider/img/destination/new/a2.webp&quot;,&quot;label&quot;:&quot;Germany - Pura Vida&quot;}
                               ]">
                  <img src="slider/img/destination/new/a3.webp" alt="img" />
                  <a className="icon">
                    <i className="fa-regular fa-plus" />
                  </a>
                  <div className="content">
                    <h4><a href="destination-details.html">Costa Rica -Pura Vida</a></h4>
                    <p>40+  Travelers</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* =====================================================
   LIGHTBOX — paste this once anywhere before </body>
    ====================================================== */}
  <div id="dest-lightbox">
    <button id="lb-btn-close"><i className="fas fa-times" /></button>
    <button className="lb-arrow-btn" id="lb-btn-prev"><i className="fas fa-chevron-left" /></button>
    <div id="lb-img-wrap">
      <img id="lb-main-img" src alt />
    </div>
    <div id="lb-caption" />
    <div id="lb-counter" />
    <div id="lb-thumbs" />
    <button className="lb-arrow-btn" id="lb-btn-next"><i className="fas fa-chevron-right" /></button>
  </div>
  {/* =====================================================
   LIGHTBOX SCRIPT — keep after main.js
    ====================================================== */}
</div>

  )
}

export default Top