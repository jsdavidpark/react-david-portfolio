import { Link } from "react-router-dom";
import StretchText from "../ui/StretchText.jsx";
import TextLink from "../ui/TextLink.jsx";

const socialLinks = [
  { name: "GitHub", url: "https://github.com/jsdavidpark" },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/david-park-177718269/",
  },
  { name: "Instagram", url: "https://www.instagram.com/davidjspark_/" },
];

// The Contact page hides the big link, because you are already there
const Footer = ({ showTalkLink = true }) => {
  return (
    <footer className="bg-ink px-[clamp(20px,4.4vw,72px)] pb-8 text-white">
      {showTalkLink && (
        <Link
          to="/contact"
          className="block pt-[clamp(60px,8vw,120px)] pb-[clamp(26px,6vw,86px)]"
        >
          <StretchText
            as="span"
            text="Let’s talk"
            className="-ml-[0.04em] block text-[clamp(76px,14.6vw,270px)] leading-[0.9] tracking-[-0.05em]"
          />
        </Link>
      )}

      <div className="flex pt-6 flex-wrap items-center justify-between gap-x-10 gap-y-2">
        <span>David Park, Toronto</span>

        <div className="flex gap-7">
          {socialLinks.map((link) => (
            <TextLink key={link.name} href={link.url}>
              {link.name}
            </TextLink>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
