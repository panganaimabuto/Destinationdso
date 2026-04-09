export default function PageUpdating() {
  return (
    <>
      <div className="breadcumb-wrapper" data-bg-src="assets/img/breadcumb/breadcumb-bg.jpg">
        <div className="container z-index-common">
          <div className="breadcumb-content">
            <h1 className="breadcumb-title">Page Updating</h1>
            <div className="breadcumb-menu-wrap">
              <ul className="breadcumb-menu"></ul>
            </div>
          </div>
        </div>
      </div>

      <section className="space">
        <div className="container">
          <div className="error-content text-center">
            <h3 className="error-title">To be updated</h3>
            <p className="error-text">
              Unfortunately, something went wrong and this page does not exist. Try using the search or
              return to the previous page.
            </p>
            <a href="index.php" className="vs-btn style4">Back To Home</a>
            <img className="error-img" src="assets/img/shape/error-1-1.webp" alt="Error image" />
          </div>
        </div>
      </section>
    </>
  );
}
