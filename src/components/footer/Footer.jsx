const Footer = () => {
  return (
    <footer className="colophon">
      <div className="container">
        <div className="colophon__grid">
          <div>
            <p className="colophon__brand">Satya Tegar Kusuma</p>
            <p className="colophon__note">
              Web developer, data analyst, and technical instructor based in
              Purworejo, Central Java. Class documentation photographs recorded
              across 2025 institutional batches.
            </p>
          </div>

          <ul className="colophon__links" aria-label="Footer navigation">
            <li>
              <a href="#home">Home</a>
            </li>
            <li>
              <a href="#dokumentasi">Class Archive</a>
            </li>
            <li>
              <a href="#project">Projects</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#service">Services</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
