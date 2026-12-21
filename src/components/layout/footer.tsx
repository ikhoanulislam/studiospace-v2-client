import {
  FaFacebookF as Facebook,
  FaInstagram as Instagram,
  FaLinkedinIn as Linkedin,
  FaYoutube as Youtube,
  FaXTwitter as Twitter
} from "react-icons/fa6";
import Link from "next/link";
import {
  Aperture,
  ArrowUpRight,
  Camera,
  Film,
  Mic,
  Music,
  Palette
} from "lucide-react";

const categories = [
  { name: "Photography", icon: Camera },
  { name: "Film & Production", icon: Film },
  { name: "Podcast Lounge", icon: Mic },
  { name: "Music Suite", icon: Music },
  { name: "Art Workshop", icon: Palette }
];

const groups = [
  {
    title: "Company",
    links: [
      { name: "About us", href: "/about" },
      { name: "Creative events", href: "/events" },
      { name: "How it works", href: "/#how-it-works" },
      { name: "Contact us", href: "/contact" }
    ]
  },
  {
    title: "Your workspace",
    links: [
      { name: "Explore studios", href: "/studios" },
      { name: "Become a host", href: "/host/apply" },
      { name: "My bookings", href: "/my-bookings" },
      { name: "My profile", href: "/profile" }
    ]
  }
];

export default function Footer() {
  return (
    <footer className="ss-mega-footer">

      <div className="ss-footer-inner">

        <div className="ss-footer-top">

          <div>
            <p className="ss-footer-eyebrow">
              BUILT FOR CREATORS
            </p>

            <h2>
              Creativity deserves
              <span> extraordinary spaces.</span>
            </h2>
          </div>

          <Link
            href="/studios"
            className="ss-footer-button"
          >
            Explore studios
            <ArrowUpRight size={18} />
          </Link>

        </div>

        <div className="ss-footer-grid">

          <div className="ss-footer-brand">

            <Link href="/" className="ss-footer-logo">
              <Aperture size={30} />
              StudioSpace.
            </Link>

            <p>
              Connecting creative minds with inspiring
              spaces for photography, music, filmmaking,
              podcasts and art.
            </p>

            <Link href="/contact" className="ss-footer-contact">
              Get in touch
              <ArrowUpRight size={16} />
            </Link>
<div className="ss-footer-social-section">
  <p>Follow our creative journey</p>

  <div className="ss-footer-socials">
    {[
      { name: "Facebook", Icon: Facebook, url: process.env.NEXT_PUBLIC_FACEBOOK_URL },
      { name: "Instagram", Icon: Instagram, url: process.env.NEXT_PUBLIC_INSTAGRAM_URL },
      { name: "LinkedIn", Icon: Linkedin, url: process.env.NEXT_PUBLIC_LINKEDIN_URL },
      { name: "YouTube", Icon: Youtube, url: process.env.NEXT_PUBLIC_YOUTUBE_URL },
      { name: "X", Icon: Twitter, url: process.env.NEXT_PUBLIC_X_URL }
    ].map(({ name, Icon, url }) =>
      url ? (
        <a
          key={name}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={name}
          title={name}
          data-social={name}
        >
          <Icon size={19} />
        </a>
      ) : (
        <span
          key={name}
          title={`${name} - Coming soon`}
          aria-label={`${name} - Coming soon`}
          data-social={name}
          className="ss-social-unavailable"
        >
          <Icon size={19} />
        </span>
      )
    )}
  </div>
</div>
</div>

          <div>

            <h3>Discover spaces</h3>

            <ul>
              {categories.map(category => {
                const Icon = category.icon;

                return (
                  <li key={category.name}>
                    <Link
                      href={`/studios?category=${encodeURIComponent(category.name)}`}
                    >
                      <Icon size={17} />
                      {category.name}
                    </Link>
                  </li>
                );
              })}
            </ul>

          </div>

          {groups.map(group => (
            <div key={group.title}>
              <h3>{group.title}</h3>

              <ul>
                {group.links.map(link => (
                  <li key={link.href}>
                    <Link href={link.href}>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        <div className="ss-footer-bottom">

          <p>
            Copyright {new Date().getFullYear()} StudioSpace.
            All rights reserved.
          </p>

          <span>Made for creative minds.</span>

        </div>

      </div>

    </footer>
  );
}


