import { Link, NavLink, Outlet } from "react-router";

export function Layout() {
  return (
    <div>
      <header>
        <div className="container header-inner">
          <Link to="/" className="logo"></Link>
          <nav aria-label="Aðalvalmynd">
            <ul>
              <li>
                <NavLink to="/" end>
                  Menu
                </NavLink>
              </li>
              <li>
                <NavLink to="sagan-okkar/">Sagan okkar</NavLink>
              </li>
              <li>
                <NavLink to="teymi/">TheCrew</NavLink>
              </li>
            </ul>
          </nav>
        </div>
      </header>
      <main className="container">
        <Outlet />
      </main>
      <footer>Gögn frá dummy.json - Copyrights 2026</footer>
    </div>
  );
}
