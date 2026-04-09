import React, { useRef } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
// Import required modules (Fixed: added /modules)
import { Navigation, EffectFade, Autoplay } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';

const Mainhero = () => {
  // Refs to connect the buttons to Swiper
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  const slidesData = [
    { id: 1, title: " Adventure", bg: "assets/img/banner/bg6.webp", bag: "assets/img/banner/hero-bag.webp" },
    { id: 2, title: " Adventure", bg: "assets/img/banner/bg33.webp", bag: "assets/img/banner/hero-bag.webp" },
    { id: 3, title: " Community", bg: "assets/img/banner/bg7.webp", bag: "assets/img/banner/hero-bag1.webp" },
    { id: 4, title: " Community", bg: "assets/img/banner/h1.webp", bag: "assets/img/banner/hero-bag1.webp" },
    { id: 5, title: " Leadership", bg: "assets/img/banner/h2.webp", bag: "assets/img/banner/hero-bag2.webp" },
    { id: 6, title: " Leadership", bg: "assets/img/banner/h3.webp", bag: "assets/img/banner/hero-bag2.webp" },
    { id: 7, title: " Lifestyle", bg: "assets/img/banner/h4.webp", bag: "assets/img/banner/hero-bag2.webp" },
    { id: 8, title: " Lifestyle", bg: "assets/img/banner/bg66.webp", bag: "assets/img/banner/hero-bag2.webp" },
    { id: 9, title: " Networking", bg: "assets/img/banner/h5.webp", bag: "assets/img/banner/hero-bag2.webp" },
    { id: 10, title: " Networking", bg: "assets/img/banner/h6.webp", bag: "assets/img/banner/hero-bag2.webp" },
  ];

  return (
    <section className="hero-layout2">
      <div>
        <Swiper
          // Install modules
          modules={[Navigation, EffectFade, Autoplay]}
          
          // Settings
          effect="fade"
          slidesPerView={1}
          fadeEffect={{ crossFade: true }}
          
          // Navigation configuration using the refs (Removed onBeforeInit to fix autoplay)
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          
          // Auto-play settings
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          
          // Loop slides infinitely
          loop={true}
          
          className="vs-carousel hero-slider3"
        >
          {slidesData.map((slide) => (
            <SwiperSlide key={slide.id} className="hero-slide hero-mask">
              {/* Slide content with background image */}
              <div 
                className="slide-bg"
                style={{ 
                  position: 'absolute', 
                  top: 0, left: 0, width: '100%', height: '100%', 
                  backgroundImage: `url('${slide.bg}')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  zIndex: '-1' 
                }}
              ></div>
              
              <div className="container">
                <div className="row align-items-center justify-content-between">
                  <div className="col-lg-8">
                    <div className="hero-content">
                      <h1 className="hero-title">{slide.title}</h1>
                    </div>
                  </div>
                  <div className="col-lg-4">
                    <div className="hero-img">
                      <img 
                        className="shape-mokup d-none d-lg-block" 
                        src="assets/img/banner/brush.webp" 
                        alt="brush" 
                      />
                      <img className="img1" src={slide.bag} alt="hero" />
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        
        {/* Navigation Buttons - Connected via Refs */}
        <div>
          <button ref={prevRef} className="icon-btn prev-btn">
            <i className="fas fa-chevron-up"></i>
          </button>
          <button ref={nextRef} className="icon-btn next-btn">
            <i className="fas fa-chevron-down"></i>
          </button>
        </div>
      </div>
      
      <div className="hero-bottom">
        <div className="container">
          {/* Empty container as per original design */}
        </div>
      </div>
    </section>
  );
};

export default Mainhero;