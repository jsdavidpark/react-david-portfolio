import { Link } from "react-router-dom";

// A plain link. Its underline slides away when you point at it.
const TextLink = ({ to, children }) => {
  return (
    <Link to={to} className="group relative inline-block py-2.5 font-semibold">
      {children}

      <span className="absolute bottom-2 left-0 h-0.5 w-full origin-right bg-current transition-transform duration-500 ease-smooth group-hover:scale-x-0" />
    </Link>
  );
};

export default TextLink;
