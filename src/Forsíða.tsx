import logo from "./assets/logo.jpeg";

function Forsíða() {
  return (
    <>
      <main>
        <header className="slide open" id="header">
          <div className="logo_mobile">
            <a href="/dev">
              <img src={logo} alt="Logo fyrir staðinn" />
            </a>
          </div>
          <ul id="navToggle" className="burger slide open">
            <li></li>
            <li></li>
            <li></li>
          </ul>
        </header>
        <div className="header slide open">
          <nav className="slide wrap open">
            <ul className="navigation">
              <div className="menu-menu-1-container">
                <ul id="primary-menu" className="menu"></ul>
              </div>
            </ul>
          </nav>
        </div>
        <div id="content" className="site-content"></div>
      </main>
    </>
  );
}

export default Forsíða;
