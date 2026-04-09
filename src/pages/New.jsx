import React, { useState, useEffect } from 'react';

const New = () => {
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (showModal) {
      const script = document.createElement('script');
      script.src = 'https://js.hsforms.net/forms/embed/44963686.js';
      script.defer = true;
      document.body.appendChild(script);

      return () => {
        document.body.removeChild(script);
      };
    }
  }, [showModal]);

  return (
    <>
      {/* Breadcrumb Section */}
      <div
        className="breadcumb-wrapper"
        style={{
          backgroundImage: "url('assets/img/breadcumb/breadcumb-bg.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container z-index-common">
          <div className="breadcumb-content">
            <h1 className="breadcumb-title">Rsvp Newhampshire</h1>
            <div className="breadcumb-menu-wrap">
              <ul className="breadcumb-menu" />
            </div>
          </div>
        </div>
      </div>

      {/* RSVP Section */}
      <section className="space">
        <div className="container">
          <div className="error-content text-center">
            <button className="vs-btn style4" onClick={() => setShowModal(true)}>
              RSVP
            </button>
          </div>
        </div>
      </section>

      {/* Modal */}
      {showModal && (
        <div
          onClick={() => setShowModal(false)}
          style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 9999,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#fff', borderRadius: '12px', padding: '2rem',
              width: '90%', maxWidth: '560px', maxHeight: '90vh',
              overflowY: 'auto', position: 'relative',
            }}
          >
            {/* Close button */}
            <button
              onClick={() => setShowModal(false)}
              style={{
                position: 'absolute', top: '12px', right: '16px',
                background: 'none', border: 'none', fontSize: '1.5rem',
                cursor: 'pointer', color: '#555',
              }}
            >
              &times;
            </button>

            <h2 style={{ marginBottom: '1.5rem', fontSize: '1.3rem', fontWeight: '600' }}>
              RSVP — New Hampshire
            </h2>

            {/* HubSpot Form */}
            <div
              className="hs-form-frame"
              data-region="na1"
              data-form-id="8bc8c5f5-e7fd-4900-971e-05eec9721fbd"
              data-portal-id="44963686"
            />
          </div>
        </div>
      )}
    </>
  );
};

export default New;