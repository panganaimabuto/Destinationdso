import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const galleryData = {
  all: ["a4","a5","a6","a7","a8","q1","q2","q3","q4","w1","w2","w3","w4","e1","e2","e3","e4"],
  peakPursuit: ["a4","a5","a6","a7","a8","a9","a11","a12","a13","a14","a15","a16","a17","a17","a18","a19","a20"],
  pitStop: ["q1","q2","q3","q4","q5","q6","q7","q8","q9","q11","q12","q13","q14","q15","q16","q17","q18","q19","q20"],
  puraVida: ["w1","w2","w3","w4","w5","w6","w7","w8","w9","w11","w12","w13","w14","w15","w16","w17","w18","w19","w20","aa1","aa2","aa3","aa4","aa5","aa6","aa7","aa8"],
  trailblazers: ["e1","e2","e3","e4","e5","e6","e7","e8","e9","e11","e12","e14","e15","e16","e17","e18","e19","e20"],
   SigSauer: ["tt1","tt2","tt3","tt4","tt5","tt6","tt7","tt8","tt9","tt11","tt10"],
};

const tabs = [
 
   { key: "SigSauer",      label: "SigSauer (May '24)",     icon: "fas fa-map-marker-alt", contentClass: "tab-content6" },
 
   { key: "pitStop",      label: "Pit Stop (Sep '24)",     icon: "fas fa-map-marker-alt", contentClass: "tab-content3" },
     { key: "trailblazers", label: "Trailblazers (May '25)", icon: "fas fa-map-marker-alt", contentClass: "tab-content5" },
  { key: "peakPursuit",  label: "Peak Pursuit (Sep '25)", icon: "fas fa-map-marker-alt", contentClass: "tab-content2" },
 
  { key: "puraVida",     label: "Pura Vida (Feb '26)",    icon: "fas fa-map-marker-alt", contentClass: "tab-content4" },

];

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(4, 1fr)",
  gap: "12px",
};

const imgStyle = {
  width: "100%",
  height: "200px",
  objectFit: "cover",
  display: "block",
  cursor: "pointer",
};

// ── Lightbox ──────────────────────────────────────────────────────────────────
const Lightbox = ({ images, currentIndex, onClose, onPrev, onNext }) => {
  // Keyboard navigation
  useEffect(() => {
    if (currentIndex === null) return;
    const handleKey = (e) => {
      if (e.key === "ArrowLeft")  onPrev();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "Escape")     onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [currentIndex, onPrev, onNext, onClose]);

  if (currentIndex === null) return null;

  const src = `/assets/img/gallery/${images[currentIndex]}.webp`;

  return (
    <div
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0,0,0,0.93)",
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Close */}
      <button
        onClick={onClose}
        style={{
          position: "fixed",
          top: "18px",
          right: "26px",
          background: "none",
          border: "none",
          color: "#fff",
          fontSize: "42px",
          cursor: "pointer",
          lineHeight: 1,
          zIndex: 10000,
        }}
      >
        &times;
      </button>

      {/* Prev */}
      <button
        onClick={onPrev}
        style={{
          position: "fixed",
          left: "16px",
          background: "rgba(255,255,255,0.18)",
          border: "none",
          color: "#fff",
          fontSize: "40px",
          borderRadius: "50%",
          width: "58px",
          height: "58px",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 10000,
          transition: "background 0.2s",
        }}
        onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.35)"}
        onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.18)"}
      >
        &#8249;
      </button>

      {/* Image */}
      <img
        src={src}
        alt="gallery"
        style={{
          maxWidth: "90vw",
          maxHeight: "90vh",
          objectFit: "contain",
          borderRadius: "6px",
          boxShadow: "0 8px 48px rgba(0,0,0,0.7)",
        }}
      />

      {/* Next */}
      <button
        onClick={onNext}
        style={{
          position: "fixed",
          right: "16px",
          background: "rgba(255,255,255,0.18)",
          border: "none",
          color: "#fff",
          fontSize: "40px",
          borderRadius: "50%",
          width: "58px",
          height: "58px",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 10000,
          transition: "background 0.2s",
        }}
        onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.35)"}
        onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.18)"}
      >
        &#8250;
      </button>

      {/* Counter */}
      <div
        style={{
          position: "fixed",
          bottom: "18px",
          left: "50%",
          transform: "translateX(-50%)",
          color: "rgba(255,255,255,0.75)",
          fontSize: "15px",
          zIndex: 10000,
          background: "rgba(0,0,0,0.4)",
          padding: "4px 14px",
          borderRadius: "20px",
        }}
      >
        {currentIndex + 1} / {images.length}
      </div>
    </div>
  );
};

// ── Gallery Grid ──────────────────────────────────────────────────────────────
const GalleryGrid = ({ images, onImageClick }) => (
  <div className="gallery-mesonary" style={gridStyle}>
    {images.map((img, index) => {
      const src = `/assets/img/gallery/${img}.webp`;
      return (
        <div className="grid-item" key={`${img}-${index}`}>
          <div
            className="gallery-img5"
            onClick={() => onImageClick(index)}
            style={{ position: "relative", overflow: "hidden", cursor: "pointer" }}
          >
            <img src={src} alt="gallery image" style={imgStyle} />
            <div className="gallery-content">
              <span style={{ pointerEvents: "none" }}>
                <i className="fas fa-plus" />
              </span>
            </div>
          </div>
        </div>
      );
    })}
  </div>
);

// ── Main Gallery ──────────────────────────────────────────────────────────────
const Gallery = () => {
  const [activeTab, setActiveTab]       = useState("SigSauer");
  const [lightboxImages, setLightboxImages] = useState([]);
  const [lightboxIndex, setLightboxIndex]   = useState(null);

  const openLightbox  = (images, index) => { setLightboxImages(images); setLightboxIndex(index); };
  const closeLightbox = () => { setLightboxIndex(null); setLightboxImages([]); };
  const prevImage     = () => setLightboxIndex((i) => (i === 0 ? lightboxImages.length - 1 : i - 1));
  const nextImage     = () => setLightboxIndex((i) => (i === lightboxImages.length - 1 ? 0 : i + 1));

  return (
    <div>
      <Lightbox
        images={lightboxImages}
        currentIndex={lightboxIndex}
        onClose={closeLightbox}
        onPrev={prevImage}
        onNext={nextImage}
      />

      {/* Breadcrumb */}
      <div
        className="breadcumb-wrapper"
        style={{
          backgroundImage: "url('/assets/img/breadcumb/gallery.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="container z-index-common">
          <div className="breadcumb-content">
            <h1 className="breadcumb-title">Gallery</h1>
            <div className="breadcumb-menu-wrap">
              <ul className="breadcumb-menu">
                <li><Link to="/">Home</Link></li>
                <li>Gallery</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Section */}
      <section className="space-bottom">
        <div className="outer-wrap">

          {/* Filter Buttons */}
          <div className="filter-menu1 filter-menu-active wow fadeInUp wow-animated">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                className={`tab-button${activeTab === tab.key ? " active" : ""}`}
                data-filter={`.${tab.contentClass}`}
                onClick={() => setActiveTab(tab.key)}
              >
                <i className={tab.icon} /> {tab.label}
              </button>
            ))}
          </div>

          <div className="container">
            <div className="shadow-content1">
              <div className="row">
                <div className="col-lg-12">
                  <div className="filter-active tour-booking-active">
                    {tabs.map((tab) => (
                      <div
                        key={tab.key}
                        className={`filter-item ${tab.contentClass}`}
                        style={{ display: activeTab === tab.key ? "block" : "none" }}
                      >
                        <h3 className="tab-title">{tab.label}</h3>
                        <GalleryGrid
                          images={galleryData[tab.key]}
                          onImageClick={(index) => openLightbox(galleryData[tab.key], index)}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Gallery;
