import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Link, NavLink, useLocation } from "react-router-dom";
import { isBluePage } from "../../utils/bluePages.js";
import RollingText from "../ui/RollingText.jsx";
import Logo from "../../assets/logo.png";

// To add a page to the menu, add one line here
const pages = [
  { name: "About", path: "/about" },
  { name: "Projects", path: "/projects" },
  { name: "Contact", path: "/contact" },
];

const Header = () => {
  const { pathname } = useLocation();
  const prefersLessMotion = useReducedMotion();
  const [isHidden, setIsHidden] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    let lastPosition = window.scrollY;

    const handleScroll = () => {
      const position = window.scrollY;
      const isGoingDown = position > lastPosition;
      const isPastTop = position > 160;

      // Hide the header on the way down, show it on the way up
      setIsHidden(isGoingDown && isPastTop);

      // Give the header a background once the page has moved
      setHasScrolled(position > 30);

      lastPosition = position;
    };

    window.addEventListener("scroll", handleScroll);

    // Stop listening if the header is ever removed
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Already on Home? Then glide back to the top instead.
  const handleLogoClick = () => {
    if (pathname === "/") {
      window.scrollTo({
        top: 0,
        behavior: prefersLessMotion ? "auto" : "smooth",
      });
    }
  };

  const slide = isHidden ? "-translate-y-full" : "translate-y-0";
  const pageColor = isBluePage(pathname) ? "bg-brand" : "bg-white";
  const background = hasScrolled ? pageColor : "bg-transparent";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 flex items-center justify-between px-[clamp(20px,4.4vw,72px)] py-3.5 transition duration-500 ease-smooth focus-within:translate-y-0 ${slide} ${background}`}
    >
      {/* The logo goes back to Home. It leans forward when you point at it. */}
      <Link
        to="/"
        aria-label="David Park, home"
        onClick={handleLogoClick}
        className="group"
      >
        <img
          src={Logo}
          alt=""
          className="-ml-3 h-12 w-26 object-cover transition-transform duration-500 ease-smooth group-hover:translate-x-1.5 group-hover:-skew-x-12 group-active:scale-90"
        />
      </Link>

      <nav className="flex gap-[clamp(14px,2.8vw,40px)]">
        {pages.map((page) => (
          <NavLink
            key={page.path}
            to={page.path}
            className="group relative flex min-h-11 items-center text-[17px] font-semibold text-ink"
          >
            <RollingText>{page.name}</RollingText>

            {/* The small D shape under the page you are on */}
            <span className="absolute bottom-1 left-0 h-[7px] w-4 origin-left scale-x-0 rounded-r-full bg-ink transition-transform duration-500 ease-smooth group-aria-[current=page]:scale-x-100" />
          </NavLink>
        ))}
      </nav>
    </header>
  );
};

export default Header;
