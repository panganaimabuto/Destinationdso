import { useState, useEffect, useCallback } from "react";

const destinations = [
  {
    id: "atlanta",
    cover: "slider/img/destination/new/4.webp",
    title: "Atlanta",
    travelers: "40 Travelers",
    href: "destination-details.html",
    images: [
      { src: "slider/img/destination/new/1.webp", label: "Atlanta" },
      { src: "slider/img/destination/new/2.webp", label: "Atlanta" },
      { src: "slider/img/destination/new/3.webp", label: "Atlanta" },
    ],
  },
  {
    id: "wyoming",
    cover: "slider/img/destination/new/cc.webp",
    title: "Wyoming",
    travelers: "40+ Travelers",
    href: "destination-details.html",
    images: [
      { src: "slider/img/destination/new/aa.webp", label: "Wyoming" },
      { src: "slider/img/destination/new/bb.webp", label: "Wyoming" },
    ],
  },
  {
    id: "trailblazers",
    cover: "slider/img/destination/new/07.webp",
    title: "TrailBlazers",
    travelers: "40+ Travelers",
    href: "destination-details.html",
    images: [
      { src: "slider/img/destination/new/q.webp", label: "TrailBlazers" },
      { src: "slider/img/destination/new/w.webp", label: "TrailBlazers" },
      { src: "slider/img/destination/new/e.webp", label: "TrailBlazers" },
    ],
  },
  {
    id: "outdoor",
    cover: "slider/img/destination/new/v.webp",
    title: "OutDoor",
    travelers: "40+ Travelers",
    href: "destination-details.html",
    images: [
      { src: "slider/img/destination/new/z.webp", label: "Spain - Barcelona" },
      { src: "slider/img/destination/new/c.webp", label: "Spain - Madrid" },
    ],
  },
  {
    id: "raft",
    cover: "slider/img/destination/new/99.webp",
    title: "Raft",
    travelers: "40+ Travelers",
    href: "destination-details.html",
    images: [
      { src: "slider/img/destination/new/66.webp", label: "Germany - Berlin" },
      { src: "slider/img/destination/new/77.webp", label: "Germany - Munich" },
      { src: "slider/img/destination/new/88.webp", label: "Germany - Hamburg" },
    ],
  },
  {
    id: "wyoming-wine",
    cover: "slider/img/destination/new/w1.webp",
    title: "Wyoming-Wine Tasting",
    travelers: "40+ Travelers",
    href: "destination-details.html",
    images: [
      { src: "slider/img/destination/new/w2.webp", label: "Germany - Berlin" },
      { src: "slider/img/destination/new/w3.webp", label: "Germany - Munich" },
      { src: "slider/img/destination/new/w4.webp", label: "Germany - Hamburg" },
    ],
  },
  {
    id: "costa-rica",
    cover: "slider/img/destination/new/a3.webp",
    title: "Costa Rica -Pura Vida",
    travelers: "40+ Travelers",
    href: "destination-details.html",
    images: [
      { src: "slider/img/destination/new/ac1.webp", label: "Germany - Pura Vida" },
      { src: "slider/img/destination/new/a1.webp",  label: "Germany - Pura Vida" },
      { src: "slider/img/destination/new/a2.webp",  label: "Germany - Pura Vida" },
    ],
  },
];

function DestThumb({ dest, onOpen }) {
  return (
    <div
      className="new-top-desti-thumb"
      onClick={(e) => { e.preventDefault(); onOpen(dest.images); }}
    >
      <img src={dest.cover} alt="img" />
      <a className="icon" href="#!">
        <i className="fa-regular fa-plus"></i>
      </a>
      <div className="content">
        <h4><a href={dest.href}>{dest.title}</a></h4>
        <p>{dest.travelers}</p>
      </div>
    </div>
  );
}

function Lightbox({ images, onClose }) {
  const [current, setCurrent] = useState(0);
  const [animKey, setAnimKey] = useState(0);

  const showSlide = useCallback((index) => {
    setCurrent((index + images.length) % images.length);
    setAnimKey((k) => k + 1);
  }, [images.length]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if (e.key === "ArrowRight") showSlide(current + 1);
      if (e.key === "ArrowLeft")  showSlide(current - 1);
      if (e.key === "Escape")     onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [current, showSlide, onClose]);

  return (
    <div
      id="dest-lightbox"
      className="active"
      onClick={(e) => { if (e.target.id === "dest-lightbox") onClose(); }}
    >
      <button id="lb-btn-close" onClick={onClose}>
        <i className="fas fa-times"></i>
      </button>

      <button
        className="lb-arrow-btn"
        id="lb-btn-prev"
        onClick={(e) => { e.stopPropagation(); showSlide(current - 1); }}
      >
        <i className="fas fa-chevron-left"></i>
      </button>

      <div id="lb-img-wrap">
        <img key={animKey} id="lb-main-img" src={images[current].src} alt="" />
      </div>

      <div id="lb-caption">{images[current].label}</div>
      <div id="lb-counter">{current + 1} / {images.length}</div>

      <div id="lb-thumbs">
        {images.map((img, i) => (
          <img
            key={i}
            src={img.src}
            className={`lb-thumb-img${i === current ? " active" : ""}`}
            onClick={() => showSlide(i)}
            alt=""
          />
        ))}
      </div>

      <button
        className="lb-arrow-btn"
        id="lb-btn-next"
        onClick={(e) => { e.stopPropagation(); showSlide(current + 1); }}
      >
        <i className="fas fa-chevron-right"></i>
      </button>
    </div>
  );
}

export default function TopDestinations() {
  const [lightbox, setLightbox] = useState(null);
  const [d0, d1, d2, d3, d4, d5, d6] = destinations;

  return (
    <>
      <section className="top-destination-section section-padding fix">
        <div className="container">
          <div className="section-title text-center">
            <span className="sub-title wow fadeInUp">Top Destination</span>
            <h2 className="wow fadeInUp" data-wow-delay=".3s">DDSO Popular Destinations</h2>
          </div>

          <div className="new-top-destination-wrapper">
            <div className="row">

              {/* Left col-lg-6 */}
              <div className="col-lg-6">
                <div className="row">
                  <div className="col-md-6">
                    <DestThumb dest={d0} onOpen={setLightbox} />
                    <DestThumb dest={d1} onOpen={setLightbox} />
                  </div>
                  <div className="col-md-6">
                    <DestThumb dest={d2} onOpen={setLightbox} />
                  </div>
                </div>
              </div>

              {/* Right col-lg-6 */}
              <div className="col-lg-6">
                <div className="row">
                  <div className="col-md-6">
                    <DestThumb dest={d3} onOpen={setLightbox} />
                    <DestThumb dest={d4} onOpen={setLightbox} />
                  </div>
                  <div className="col-md-6">
                    <DestThumb dest={d5} onOpen={setLightbox} />
                    <DestThumb dest={d6} onOpen={setLightbox} />
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {lightbox && (
        <Lightbox images={lightbox} onClose={() => setLightbox(null)} />
      )}
    </>
  );
}
