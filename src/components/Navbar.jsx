import logo from "../assets/logo.png";
import hamburger from "../assets/hamburger.png";

const navLinks = ["Home", "Technologies", "Projects", "About", "Contact"];

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white">
      <nav className="relative mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        <button className="lg:hidden">
          <img src={hamburger} alt="Menu" className="h-6 w-6" />
        </button>

        <img
          src={logo}
          alt="Dev Stack"
          className="absolute left-1/2 h-6 -translate-x-1/2 md:h-9 lg:static lg:translate-x-0"
        />

        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link, index) => (
            <li key={link}>
              <a
                href={"#" + link.toLowerCase()}
                className={
                  index === 0
                    ? "font-semibold text-pink-600"
                    : "font-medium text-slate-500 hover:text-pink-600"
                }
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1 md:gap-3">
          <button className="px-1 py-2 text-xs font-semibold text-slate-700 hover:text-pink-600 md:px-3 md:text-base">
            Sign In
          </button>
          <button className="rounded-full bg-pink-600 px-3 py-2 text-xs font-semibold text-white hover:bg-pink-700 md:px-6 md:text-base">
            Sign Up
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;