import React from 'react';

function Contact() {
  return (
    <div>
      {/* FIX 1: Converted data-bg-src to inline style for Breadcrumb */}
      <div
        className="breadcumb-wrapper"
        style={{
          backgroundImage: "url('/assets/img/breadcumb/contact.webp')",
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="container z-index-common">
          <div className="breadcumb-content">
            <h1 className="breadcumb-title">Contact Us</h1>
            <div className="breadcumb-menu-wrap">
              <ul className="breadcumb-menu">
                <li><a href="index.html">Home</a></li>
                <li>Contact</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <section className="about--layout5 space-top space-extra-bottom shape-mockup-wrap">
        <div className="shape-mockup d-none d-xl-block z-index-n1" data-bottom="-1%" data-right="0%">
          {/* FIX 2: Added leading slash to SVG path */}
          <img src="/assets/img/shape/about-shape-5-1.svg" alt="svg" />
        </div>
        <div className="element" />
        <div className="container">
          <div className="row align-items-center justify-content-between">
            <div className="col-xl-6">
              <div className="img-box5">
                <div className="img-box__img1">
                  {/* FIX 3: Added leading slash to image paths */}
                  <img className="img1" src="/assets/img/about/about-5-1.webp" alt="about image" />
                  <img className="img2" src="/assets/img/about/about-5-2.webp" alt="about image" />
                </div>
                <div className="img-box__img2">
                  <img className="img3" src="/assets/img/about/about-5-3.webp" alt="about image" />
                </div>
                <div className="vs-card style2">
                  {/* FIX 4: Converted data-bg-src to inline style for Card Icon */}
                  <div
                    className="vs-card__icon"
                    style={{ backgroundImage: "url('/assets/img/shape/card-bg-1.svg')" }}
                  >
                    {/* FIX 5: Added leading slash */}
                    <img src="/assets/img/icons/phone-icon-2.svg" alt="" />
                  </div>
                  <a href="info@destinationdso.com">info@destinationdso.com</a>
                  <b><span> Email Us</span></b>
                  </div>
              </div>
            </div>
            <div className="col-xl-6">
              <div className="about-content">
                <div className="element" />
                <div className="title-area">
                  <h2 className="sec-title h1 mb-30">Destination DSO</h2>
                  <p className="sec-text2 pe-xl-4 mb-30">
                    We are committed to creating a platform where business leaders, 
                    innovators, and professionals can come together to exchange idea.</p>
                </div>
                <div className="vs-card">
                  <div className="vs-card__img">
                    {/* FIX 6: Added leading slash */}
                    <img src="/assets/img/about/card-img-5-1.webp" alt="card image" />
                  </div>
                  <b><span className="item__text">Created for leaders who value relationships over resumes, and experience over
                      theory.
                    </span></b>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="feature--layout5">
          <div className="container">
            <div className="row">
              <div className="col-lg-4 mb-30">
                <div className="item style2">
                  <div className="item__icon">
                    {/* FIX 7: Added leading slash */}
                    <img src="/assets/img/icons/feature-icon-5-3.svg" alt="icon 1" />
                  </div>
                  <div className="item__content">
                    <h3 className="item__title h4">Real Connections</h3>
                    <p className="item__text">Meet and mingle with real movers and shakers in the DSO space, building relationships that last beyond the event.</p>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 mb-30">
                <div className="item style2">
                  <div className="item__icon">
                    {/* FIX 7: Added leading slash */}
                    <img src="/assets/img/icons/feature-icon-5-3.svg" alt="icon 1" />
                  </div>
                  <div className="item__content">
                    <h3 className="item__title h4">
                      Unique Experiences</h3>
                    <p className="item__text">From Sig Sauer Academy to Porsche racing, we combine meaningful dialogue with unforgettable activities.
                      .</p>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 mb-30">
                <div className="item style2">
                  <div className="item__icon">
                    {/* FIX 7: Added leading slash */}
                    <img src="/assets/img/icons/feature-icon-5-3.svg" alt="icon 1" />
                  </div>
                  <div className="item__content">
                    <h3 className="item__title h4">
                      Expert Insights</h3>
                    <p className="item__text">
                      Get inspired by incredible speakers and leave with actionable ideas you can implement in your DSO.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="space bg-light">
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-6">
              <div className="title-area">
                <span className="sec-subtitle">Contact Us</span>
                <h2 className="sec-title h1">Get In Touch</h2>
              </div>
            </div>
          </div>
          <form className="ajax-contact" action="https://html.vecurosoft.com/travolo/demo/mail.php" method="post">
            <div className="row justify-content-center">
              <div className="col-md-6 form-group">
                <input type="text" placeholder="Enter Your First Name" name="fname" id="fname" className="form-control" required />
              </div>
              <div className="col-md-6 form-group">
                <input type="text" placeholder="Enter Your Last Name" name="lname" id="lname" className="form-control" required />
              </div>
              <div className="col-md-6 form-group">
                <input type="email" placeholder="Your Email" name="email" id="email" className="form-control" required />
              </div>
              <div className="col-md-6 form-group">
                <input type="number" placeholder="Phone No" name="phone" id="phone" className="form-control" required />
              </div>
              <div className="form-group col-12">
                <textarea placeholder="Write Your Comment" name="message" id="message" className="form-control" required defaultValue={""} />
              </div>
              <div className="col-md-auto pt-lg-3">
                <button type="submit" className="vs-btn style4">Send Message</button>
              </div>
            </div>
          </form>
          <p className="form-messages text-center mb-0 mt-3" />
        </div>
      </div>
      <section className="benefits--layout1 space-bottom">
        <div className="container">
          <div className="row">
            <div className="col-12 mb-40">
              <div className="title-area text-center">
                <span className="sec-subtitle">FAQ's</span>
                <h2 className="sec-title h1">Experience the World with Destination DSO</h2>
              </div>
            </div>
            {/* Left Column */}
            <div className="col-lg-6">
              <div className="accordion accordion-style1" id="faqLeft">
                {/* FAQ 1 */}
                <div className="accordion-item">
                  <div className="accordion-header" id="headingOne">
                    <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">What is Destination DSO?</button>
                  </div>
                  <div id="collapseOne" className="accordion-collapse collapse show" aria-labelledby="headingOne" data-bs-parent="#faqLeft">
                    <div className="accordion-body">
                      <p>Destination DSO is a curated experience for dental leaders and industry professionals, designed to foster meaningful connections, strategic conversations, and shared growth—all within an elevated and thoughtfully designed environment.</p>
                    </div>
                  </div>
                </div>
                {/* FAQ 2 */}
                <div className="accordion-item">
                  <div className="accordion-header" id="headingTwo">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">Who is Destination DSO for?</button>
                  </div>
                  <div id="collapseTwo" className="accordion-collapse collapse" aria-labelledby="headingTwo" data-bs-parent="#faqLeft">
                    <div className="accordion-body">
                      <p>Destination DSO is designed exclusively for C-suite Executives. Attendance is limited to 16 executives, with one representative per DSO or company, ensuring a highly curated and intimate environment for meaningful connection.</p>
                      <h3 className="widget_title">Participants include:</h3>
                      <div className="tour-plan">
                        <ul className="tp-list">
                          <li>DSO C-suite executives</li>
                          <li>Founders and executive leadership</li>
                          <li>Senior decision-makers shaping the future of their organizations</li>
                        </ul>
                      </div>
                      <p>This intentional structure allows for deeper conversations, stronger relationships, and high-impact engagement among peers at the highest level.</p>
                    </div>
                  </div>
                </div>
                {/* FAQ 3 */}
                <div className="accordion-item">
                  <div className="accordion-header" id="headingThree">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">What makes Destination DSO different?</button>
                  </div>
                  <div id="collapseThree" className="accordion-collapse collapse" aria-labelledby="headingThree" data-bs-parent="#faqLeft">
                    <div className="accordion-body">
                      <h3 className="widget_title">Unlike traditional conferences, Destination DSO focuses on:</h3>
                      <div className="tour-plan">
                        <ul className="tp-list">
                          <li>Intentional networking over large-scale sessions</li>
                          <li>Quality conversations over crowded agendas</li>
                          <li>Experiences that naturally foster connection</li>
                        </ul>
                      </div>
                      <p>The result is a more personal, impactful, and memorable experience.</p>
                    </div>
                  </div>
                </div>
                {/* FAQ 4 */}
                <div className="accordion-item">
                  <div className="accordion-header" id="headingFour">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFour" aria-expanded="false" aria-controls="collapseFour">What can I expect?</button>
                  </div>
                  <div id="collapseFour" className="accordion-collapse collapse" aria-labelledby="headingFour" data-bs-parent="#faqLeft">
                    <div className="accordion-body">
                      <h3 className="widget_title">Destination DSO offers:</h3>
                      <div className="tour-plan">
                        <ul className="tp-list">
                          <li>Thoughtfully curated gatherings</li>
                          <li>Opportunities for meaningful engagement</li>
                          <li>Premium hospitality and attention to detail</li>
                          <li>A balance of connection, insight, and experience</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
                {/* FAQ 5 */}
                <div className="accordion-item">
                  <div className="accordion-header" id="headingFive">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFive" aria-expanded="false" aria-controls="collapseFive">Is this a conference?</button>
                  </div>
                  <div id="collapseFive" className="accordion-collapse collapse" aria-labelledby="headingFive" data-bs-parent="#faqLeft">
                    <div className="accordion-body">
                      <p>No. Destination DSO is not a conventional conference. It is an experience-driven environment where relationships and conversations take priority over formal presentations.</p>
                    </div>
                  </div>
                </div>
                {/* FAQ 6 */}
                <div className="accordion-item">
                  <div className="accordion-header" id="headingSix">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseSix" aria-expanded="false" aria-controls="collapseSix">Are accommodations included?</button>
                  </div>
                  <div id="collapseSix" className="accordion-collapse collapse" aria-labelledby="headingSix" data-bs-parent="#faqLeft">
                    <div className="accordion-body">
                      <p>Yes—accommodations are fully taken care of.</p>
                      <br />
                      <p>Guests are hosted at carefully selected premium hotels that align with the overall experience. From check-in to check-out, every detail is thoughtfully arranged—so all you need to do is get yourself to the destination.</p>
                    </div>
                  </div>
                </div>
              </div>{/* end faqLeft */}
            </div>{/* end left col */}
            {/* Right Column */}
            <div className="col-lg-6">
              <div className="accordion accordion-style1" id="faqRight">
                {/* FAQ 7 */}
                <div className="accordion-item">
                  <div className="accordion-header" id="headingSeven">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseSeven" aria-expanded="false" aria-controls="collapseSeven">Is travel included?</button>
                  </div>
                  <div id="collapseSeven" className="accordion-collapse collapse" aria-labelledby="headingSeven" data-bs-parent="#faqRight">
                    <div className="accordion-body">
                      <p>Travel arrangements are not included. Guidance and recommended travel details are provided to ensure a smooth journey.</p>
                    </div>
                  </div>
                </div>
                {/* FAQ 8 */}
                <div className="accordion-item">
                  <div className="accordion-header" id="headingEight">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseEight" aria-expanded="false" aria-controls="collapseEight">Is transportation provided?</button>
                  </div>
                  <div id="collapseEight" className="accordion-collapse collapse" aria-labelledby="headingEight" data-bs-parent="#faqRight">
                    <div className="accordion-body">
                      <p>Transportation may be arranged for scheduled programming and group activities. Specific details are communicated in advance.</p>
                    </div>
                  </div>
                </div>
                {/* FAQ 9 */}
                <div className="accordion-item">
                  <div className="accordion-header" id="headingNine">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseNine" aria-expanded="false" aria-controls="collapseNine">What is the dress code?</button>
                  </div>
                  <div id="collapseNine" className="accordion-collapse collapse" aria-labelledby="headingNine" data-bs-parent="#faqRight">
                    <div className="accordion-body">
                      <p>The dress code is refined yet relaxed.</p>
                      <br />
                      <p>Daytime &amp; Evening: Smart casual or activity-appropriate.</p>
                      <br />
                      <p>Additional guidance may be shared where relevant.</p>
                    </div>
                  </div>
                </div>
                {/* FAQ 10 */}
                <div className="accordion-item">
                  <div className="accordion-header" id="headingTen">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTen" aria-expanded="false" aria-controls="collapseTen">How do I attend?</button>
                  </div>
                  <div id="collapseTen" className="accordion-collapse collapse" aria-labelledby="headingTen" data-bs-parent="#faqRight">
                    <div className="accordion-body">
                      <h3 className="widget_title">Attendance is limited and curated to maintain the integrity of the experience. Participation is typically:</h3>
                      <div className="tour-plan">
                        <ul className="tp-list">
                          <li>By invitation, or</li>
                          <li>Through an application process</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
                {/* FAQ 11 */}
                <div className="accordion-item">
                  <div className="accordion-header" id="headingEleven">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseEleven" aria-expanded="false" aria-controls="collapseEleven">What is included?</button>
                  </div>
                  <div id="collapseEleven" className="accordion-collapse collapse" aria-labelledby="headingEleven" data-bs-parent="#faqRight">
                    <div className="accordion-body">
                      <h3 className="widget_title">Inclusions vary but often feature:</h3>
                      <div className="tour-plan">
                        <ul className="tp-list">
                          <li>Accommodation at a 5* Hotel</li>
                          <li>Curated experiences and excursions</li>
                          <li>Select dining and beverages</li>
                          <li>On-site transportation for scheduled excursions</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
                {/* FAQ 12 */}
                <div className="accordion-item">
                  <div className="accordion-header" id="headingTwelve">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwelve" aria-expanded="false" aria-controls="collapseTwelve">What is the cancellation policy?</button>
                  </div>
                  <div id="collapseTwelve" className="accordion-collapse collapse" aria-labelledby="headingTwelve" data-bs-parent="#faqRight">
                    <div className="accordion-body">
                      <p>Attendees are free to cancel their attendance at any time. We kindly ask that you inform the event coordinators in advance so we can adjust accommodations and arrangements accordingly.</p>
                    </div>
                  </div>
                </div>
                {/* FAQ 13 */}
                <div className="accordion-item">
                  <div className="accordion-header" id="headingThirteen">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThirteen" aria-expanded="false" aria-controls="collapseThirteen">How can I get in touch?</button>
                  </div>
                  <div id="collapseThirteen" className="accordion-collapse collapse" aria-labelledby="headingThirteen" data-bs-parent="#faqRight">
                    <div className="accordion-body">
                      <p>For further information or assistance, please contact the Destination DSO team. We are committed to ensuring a seamless and exceptional experience from start to finish.</p>
                    </div>
                  </div>
                </div>
              </div>{/* end faqRight */}
            </div>{/* end right col */}
          </div>{/* end row */}
        </div>{/* end container */}
      </section>
      <br /><br />
    </div>
  );
}

export default Contact;