import React from 'react'

function Stats() {
  return (
 <section className="fact--layout1 bg-black">
  {/* Shape 1: Converted positioning data attributes to inline style */}
  <div
    className="shape-mockup d-none d-xl-block z-index-negative"
    style={{ top: '0%', right: '0%', left: '0%' }}
  >
    <img className="w-100" src="/assets/img/shape/fact-shape-1.svg" alt="svg" />
  </div>

  {/* Shape 2: Converted positioning data attributes to inline style */}
  <div
    className="shape-mockup d-none d-xl-block z-index-negative"
    style={{ bottom: '0%', right: '0%', left: '0%' }}
  >
    <img className="w-100" src="/assets/img/shape/fact-shape-2.svg" alt="svg" />
  </div>

  <div className="container">
    <div className="row">
      <div className="col-lg-6 mb-30">
        <div className="white-title">
          <span className="sec-subtitle">Are You Ready To Travel</span>
          <h3 className="sec-title h1">Where Industry Leaders Build the Future of DSOs — Beyond the Boardroom</h3>
          <p className="sec-text pe-xl-5 mb-0">
            Destination DSO brings together the most forward-thinking leaders in dentistry for meaningful conversations, strategic insight, and powerful connections.
            In inspiring destinations, executives step away from daily operations to collaborate with peers, explore new ideas, and build partnerships that shape the future of the industry.
          </p>
        </div>
      </div>
      <div className="col-lg-6">
        <div className="row">
          {/* Stat Block 1 */}
          <div className="col-xl-4 col-md-4 col-auto">
            <div className="fact-block">
              <div
                className="fact-block__icon"
                style={{
                  backgroundImage: "url('/assets/img/shape/fact-icon-shape.svg')",
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              >
                <img src="/assets/img/icons/fact-1-1.svg" alt="fact" />
              </div>
              <span className="fact-block__number">150+</span>
              <p className="fact-block__text">C-Suite Leaders</p>
            </div>
          </div>

          {/* Stat Block 2 */}
          <div className="col-xl-4 pt-xl-5 col-md-4 col-auto">
            <div className="fact-block">
              <div
                className="fact-block__icon"
                style={{
                  backgroundImage: "url('/assets/img/shape/fact-icon-shape.svg')",
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              >
                <img src="/assets/img/icons/fact-1-2.svg" alt="fact" />
              </div>
              <span className="fact-block__number">90%+</span>
              <p className="fact-block__text">Executive Satisfaction</p>
            </div>
          </div>

          {/* Stat Block 3 */}
          <div className="col-xl-4 col-md-4 col-auto">
            <div className="fact-block">
              <div
                className="fact-block__icon"
                style={{
                  backgroundImage: "url('/assets/img/shape/fact-icon-shape.svg')",
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              >
                <img src="/assets/img/icons/fact-1-3.svg" alt="fact" />
              </div>
              <span className="fact-block__number">50+</span>
              <p className="fact-block__text">Leading DSOs Represented</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
  )
}

export default Stats