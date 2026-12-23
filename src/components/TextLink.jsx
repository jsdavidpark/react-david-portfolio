import { Link } from "react-router-dom";

// A plain link. Its underline slides away when you point at it.
// Use "to" for a page on this site, or "href" for another website.
const TextLink = ({ to, href, children }) => {
  const className = "group relative inline-block py-2.5 font-semibold";

  const content = (
    <>
      {children}

      <span className="absolute bottom-2 left-0 h-0.5 w-full origin-right bg-current transition-transform duration-500 ease-smooth group-hover:scale-x-0" />
    </>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={className}>
        {content}
      </a>
    );
  }

  return (
    <Link to={to} className={className}>
      {content}
    </Link>
  );
};

export default TextLink;
