import Image from "next/image";
import Link from "next/link";

const services = [
  { label: "UI/UX Design", href: "/services" },
  { label: "Frontend Development", href: "/services" },
  { label: "Backend Development", href: "/services" },
  { label: "Hosting & Server Setup", href: "/services" },
];

const explore = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const socials = [
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: "/icons/akar-icons_linkedin-fill.png",
  },
  {
    label: "GitHub",
    href: "https://github.com",
    icon: "/icons/Vectorgithub.png",
  },
  {
    label: "Dribbble",
    href: "https://dribbble.com",
    icon: "/icons/icon-park-outline_dribble.png",
  },
];

const headingClass = "text-sm font-medium leading-5 text-white";
const linkClass =
  "text-sm font-normal leading-5 text-[#A3A3A3] transition-colors hover:text-white";

export default function Footer() {
  return (
    <footer className="w-full bg-[#111111]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-6 py-12 md:px-8 lg:px-20 lg:py-16">
        {/* Footer Content: 1280 x 220 */}
        <div className="flex w-full flex-col gap-8 lg:h-[220px] lg:flex-row lg:items-start lg:justify-between lg:gap-0">
          {/* Company identity */}
          <div className="flex flex-col gap-4">
            {/* Brand: 161 x 45 | gap 8 */}
             <Link
              href="/"
              className="flex h-[45px] min-w-[161px] w-fit items-center gap-2"
            >
              <Image
                src="/logos/LOGO2.svg"
                alt="Code Crest logo"
                width={32}
                height={45}
                className="size-[45px] shrink-0 object-contain"
              />
              <span className="whitespace-nowrap text-[22px] font-semibold leading-[30px] text-white">
                Code Crest
              </span>
            </Link>

            <p className="max-w-[320px] text-sm font-normal leading-5 text-[#A3A3A3]">
              Design, development and hosting.
              <br />
              One team, from idea to deployment.
            </p>
          </div>

          {/* Services: 155 x 158 | gap 12 */}
          <nav
            aria-label="Services"
            className="flex flex-col gap-3 lg:w-[155px]"
          >
            <h3 className={headingClass}>Services</h3>
            <ul className="flex flex-col gap-3">
              {services.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Explore: 57 x 220 | gap 12 */}
          <nav aria-label="Explore" className="flex flex-col gap-3 lg:w-[57px]">
            <h3 className={headingClass}>Explore</h3>
            <ul className="flex flex-col gap-3 lg:gap-[18px]">
              {explore.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social: 89 x 166 | gap 24 */}
          <nav aria-label="Social" className="flex flex-col gap-3 lg:w-[89px]">
            <h3 className={headingClass}>Social</h3>
            <ul className="flex flex-col gap-6">
              {socials.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${linkClass} flex items-center gap-2`}
                  >
                    <Image
                      src={item.icon}
                      alt=""
                      width={24}
                      height={24}
                      className="size-5 shrink-0 object-contain"
                    />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom */}
        <p className="text-xs font-normal leading-4 text-[#A3A3A3]">
          © 2026 Code Crest. All rights reserved.
        </p>
      </div>
    </footer>
  );
}