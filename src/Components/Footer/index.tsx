import { useCallback, useMemo, useState } from "react";
import { SOCIAL_LINKS, WORK_LINKS } from "../../Data";

const Footer = () => {
  const [hovered, setHovered] = useState<string | null>(null);

  const handleMouseEnter = useCallback(
    (label: string) => setHovered(label),
    []
  );
  const handleMouseLeave = useCallback(() => setHovered(null), []);

  const currentYear = useMemo(() => new Date().getFullYear(), []);

  const renderWorkLinks = useCallback(() => {
    return (
      <ul className="mt-2 space-y-2">
        {WORK_LINKS.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target="_blank"
              onMouseEnter={() => handleMouseEnter(link.label)}
              onMouseLeave={handleMouseLeave}
              className="text-white transition-colors duration-300 hover:text-gray-300"
            >
              {link.label}
              {hovered === link.label ? (
                <span className="sr-only"> hovered</span>
              ) : null}
            </a>
          </li>
        ))}
      </ul>
    );
  }, [handleMouseEnter, handleMouseLeave, hovered]);

  const renderSocialLinks = useCallback(() => {
    return (
      <ul className="mt-2 space-y-2">
        {SOCIAL_LINKS.map(({ label, href, Icon }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              onMouseEnter={() => handleMouseEnter(label)}
              onMouseLeave={handleMouseLeave}
              className="text-white transition-colors duration-300 hover:text-gray-300 flex items-center space-x-2"
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
              {hovered === label ? (
                <span className="sr-only"> hovered</span>
              ) : null}
            </a>
          </li>
        ))}
      </ul>
    );
  }, [handleMouseEnter, handleMouseLeave, hovered]);

  const renderBrand = useCallback(() => {
    return (
      <a
        href="/"
        aria-label="Go home"
        title="Company"
        className="inline-flex items-center"
      >
        <span className="text-xl font-bold tracking-wide uppercase">
          <mark className="bg-white text-indigo-700 mr-1 px-4 py-2 rounded">
            Stack
          </mark>
          <span>OverLord </span>
        </span>
      </a>
    );
  }, []);

  return (
    <div className="bg-indigo-100 pt-6 mt-16 [clip-path:ellipse(200%_100%_at_50%_100%)] md:[clip-path:ellipse(130%_100%_at_50%_100%)] lg:[clip-path:ellipse(100%_100%_at_50%_100%)]">
      <div className="bg-indigo-300  pt-6 [clip-path:ellipse(200%_100%_at_50%_100%)] md:[clip-path:ellipse(130%_100%_at_50%_100%)] lg:[clip-path:ellipse(100%_100%_at_50%_100%)]">
        <div className="bg-indigo-500 pt-6  [clip-path:ellipse(200%_100%_at_50%_100%)] md:[clip-path:ellipse(130%_100%_at_50%_100%)] lg:[clip-path:ellipse(100%_100%_at_50%_100%)]">
          <div
            className="bg-indigo-700 text-white  px-4 pt-24 md:pt-40 sm:max-w-xl md:max-w-full 
                    lg:max-w-screen md:px-24 [clip-path:ellipse(200%_100%_at_50%_100%)] md:[clip-path:ellipse(130%_100%_at_50%_100%)] lg:[clip-path:ellipse(100%_100%_at_50%_100%)]"
          >
            <div className="grid gap-16 row-gap-10 mb-8 md:grid-cols-2">
              <div className="md:max-w-md">
                {renderBrand()}
                <div className="mt-4 max-w-md md:max-w-lg lg:max-w-xl">
                  <p className="text-sm">
                    StackOverLord is a cutting-edge e-commerce platform that
                    revolutionizes the way you discover and purchase products.
                    We combine innovative technology with user-centric design to
                    deliver an exceptional shopping experience.
                  </p>
                  <p className="mt-4 text-sm">
                    Our platform features intelligent product recommendations,
                    seamless category browsing, and a modern interface that
                    makes finding your perfect products effortless and
                    enjoyable.
                  </p>
                </div>
              </div>
              <div className="md:pl-8">
                <div className="flex flex-col sm:flex-row sm:justify-end lg:pr-20 gap-16 lg:gap-40">
                  <div>
                    <p className="font-bold tracking-wide uppercase">Work</p>
                    {renderWorkLinks()}
                  </div>

                  <div>
                    <p className="font-bold tracking-wide uppercase">
                      Social Media
                    </p>
                    {renderSocialLinks()}
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-center pt-5 pb-10 border-t sm:flex-row">
              <p className="text-sm ">
                © Copyright {currentYear} StackOverLord Inc. All rights
                reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
