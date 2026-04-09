import React from 'react';

// Reusable Event Card Component
const EventCard = ({ title, speaker, img1, img2, attendeesImg }) => {
  return (
    <section className="space space-extra-bottom gallery-style1">
      <div className="container">
        <div className="row">
          {/* Left Column - Info & Images */}
          <div className="col-xl-6">
            <div className="title-area">
              <h3 className="sec-title h1">{title}</h3>
              <b>
                <p className="sec-text">{speaker}</p>
              </b>
            </div>
            <div className="row">
              <div className="col-xl-6 col-sm-6">
                <img className="gallery-image" src={img1} alt="Event" />
              </div>
              <div className="col-xl-6 col-sm-6">
                <img className="gallery-image" src={img2} alt="Event" />
              </div>
            </div>
          </div>

          {/* Right Column - Attendees Image */}
          <div className="col-xl-6">
            <div className="gallery-video">
              <img src={attendeesImg} alt="gallery-image" />
              <div className="gallery-btn">
                <span>Attendees</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Main Gallery Section
const Speakers = () => {
  // Event data array
  const events = [
   
    {
      id: 2,
      title: 'Bullseye Summit - New Hampshire, USA',
      speaker: 'Dr. Andrew Farina',
      img1: 'assets/img/gallery/bu.webp',
      img2: 'assets/img/gallery/fl1.webp',
      attendeesImg: 'assets/img/gallery/gallery-1-3.jpg',
    },
  
  ];

  return (
    <>
      {events.map((event) => (
        <EventCard
          key={event.id}
          title={event.title}
          speaker={event.speaker}
          img1={event.img1}
          img2={event.img2}
          attendeesImg={event.attendeesImg}
        />
      ))}
    </>
  );
};

export default Speakers;