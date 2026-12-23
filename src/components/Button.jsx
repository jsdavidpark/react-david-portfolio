import { Link } from "react-router-dom";
import RollingText from "./RollingText.jsx";

const arrowTurns = {
  right: "",
  down: "rotate-90",
  up: "-rotate-90",
};

const colors = {
  ink: "bg-ink text-white",
  white: "bg-white text-ink",
};

const Arrow = ({ className }) => {
  return (
    <svg
      viewBox="0 0 24 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      className={`absolute inset-0 transition-transform duration-500 ease-smooth ${className}`}
    >
      <path d="M0 8h21M14 1l7 7-7 7" />
    </svg>
  );
};

// The D-shaped button. Point at it and the D flips to face the other way.
// Use "to" for a page on this site, or "href" for another website.
// With neither, it is a real button.
const Button = ({
  to,
  href,
  arrow = "right",
  color = "ink",
  children,
  ...otherProps
}) => {
  const className = `group inline-flex h-16 cursor-pointer items-center gap-5 rounded-r-[32px] pr-6 pl-6 text-[19px] font-bold tracking-tight transition-all duration-500 ease-smooth [font-stretch:118%] hover:rounded-l-[32px] hover:rounded-r-none hover:pr-4 hover:pl-8 active:scale-97 ${colors[color]}`;

  const content = (
    <>
      <RollingText>{children}</RollingText>

      {/* One arrow leaves on the right while another arrives from the left */}
      <span
        aria-hidden="true"
        className={`relative h-4 w-6 shrink-0 overflow-hidden transition-transform duration-500 ease-smooth ${arrowTurns[arrow]}`}
      >
        <Arrow className="group-hover:translate-x-[120%]" />
        <Arrow className="-translate-x-[120%] group-hover:translate-x-0" />
      </span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={className} {...otherProps}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className={className}
        {...otherProps}
      >
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={className} {...otherProps}>
      {content}
    </button>
  );
};

export default Button;
