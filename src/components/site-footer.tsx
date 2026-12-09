import { Link } from "@tanstack/react-router";
import { BOOKING_URL, NAV, SERVICE_LINKS, SITE } from "@/lib/site";
import { trackEvent } from "@/components/analytics";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-fg/8">
      <div className="flex flex-col gap-8 px-5 py-10 md:flex-row md:items-end md:justify-between md:px-8">
        <div>
          <img
            src="/jb-studio-logo.png"
            alt=""
            width={288}
            height={288}
            loading="lazy"
            className="-ml-2 size-20"
          />
          <p className="mt-2 font-serif text-xl italic">{SITE.name}</p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
            {SITE.address.street}
            <br />
            {SITE.city}, {SITE.region}
          </p>
          <nav
            className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm"
            aria-label="Footer"
          >
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-muted transition-[color] duration-[var(--motion-quick)] ease-[var(--ease-out)] hover:text-fg"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/"
              hash="find-us"
              className="text-muted transition-[color] duration-[var(--motion-quick)] ease-[var(--ease-out)] hover:text-fg"
            >
              Find the studio
            </Link>
            <a
              href={BOOKING_URL}
              onClick={() => trackEvent("book_click", { source: "footer" })}
              className="text-muted transition-[color] duration-[var(--motion-quick)] ease-[var(--ease-out)] hover:text-fg"
            >
              Book a shoot
            </a>
          </nav>
          <nav
            className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm"
            aria-label="Photography services"
          >
            {SERVICE_LINKS.map((page) => (
              <a
                key={page.href}
                href={page.href}
                className="text-muted transition-[color] duration-[var(--motion-quick)] ease-[var(--ease-out)] hover:text-fg"
              >
                {page.label} photography
              </a>
            ))}
          </nav>
        </div>
        <div className="flex flex-col gap-2 text-sm md:items-end">
          <a
            href={SITE.instagramUrl}
            className="text-muted transition-[color] duration-[var(--motion-quick)] ease-[var(--ease-out)] hover:text-fg"
            rel="noreferrer"
            target="_blank"
          >
            {SITE.instagramHandle}
          </a>
          <a
            href={`mailto:${SITE.email}`}
            className="text-muted transition-[color] duration-[var(--motion-quick)] ease-[var(--ease-out)] hover:text-fg"
          >
            {SITE.email}
          </a>
          <Link
            to="/privacy"
            className="text-muted transition-[color] duration-[var(--motion-quick)] ease-[var(--ease-out)] hover:text-fg"
          >
            Privacy
          </Link>
        </div>
      </div>
    </footer>
  );
}
