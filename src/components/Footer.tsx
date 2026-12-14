export default function Footer() {
  const linkClass =
    "text-[#c4d9d6] transition-colors duration-200 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8fd9cf]";

  const pageLinks = [
    {
      label: "Who the plan is for",
      href: "#whats-inside",
    },
    {
      label: "What to expect",
      href: "#sample-plan",
    },
    {
      label: "Full SEO audit",
      href: "#seo-audit",
    },
    {
      label: "Frequently asked questions",
      href: "#faq",
    },
    {
      label: "Request your free plan",
      href: "#request-plan",
    },
  ];

  const resources = [
    {
      title: "View a sample SEO plan",
      description: "Free mini SEO plan",
      href: "https://customseoplan.seo-growup.com/samples/thanksben",
    },
    {
      title: "View a sample SEO audit",
      description: "Comprehensive SEO audit",
      href: "https://drive.google.com/file/d/1PEyIYE5L28Sjzc8uaDJcejnB5olP8Rys/view",
    },
  ];

  function Arrow({
    external = false,
  }: {
    external?: boolean;
  }) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-[17px] w-[17px] shrink-0"
      >
        {external ? (
          <path d="M7 17L17 7M7 7h10v10" />
        ) : (
          <path d="M5 12h14M13 6l6 6-6 6" />
        )}
      </svg>
    );
  }

  return (
    <footer className="growup-footer">

      <style>{FOOTER_CSS}</style>

      <div className="growup-footer__container">

        <div className="growup-footer__grid">

          {/* =================================
              BRAND
          ================================= */}

          <div className="growup-footer__brand">

            <a
              href="https://www.seo-growup.com/"
              aria-label="GrowUp homepage"
              className="inline-block rounded-sm"
            >
              <img
                src="/images/growupblacklogotransparent.png"
                alt="GrowUp"
                width={180}
                height={48}
                className="h-11 w-auto"
                loading="lazy"
              />
            </a>

            <h2 className="growup-footer__brand-title">
              B2B SaaS SEO &amp; content marketing.
            </h2>

            <p className="growup-footer__brand-description">
              We help B2B SaaS companies reach buyers through
              organic search, content marketing and AI search
              visibility.
            </p>

            <a
              href="https://www.seo-growup.com/"
              className="growup-footer__website-link"
            >
              Visit GrowUp
              <Arrow external />
            </a>

          </div>


          {/* =================================
              PAGE NAVIGATION
          ================================= */}

          <nav
            aria-label="Footer page navigation"
            className="growup-footer__navigation"
          >

            <h2 className="growup-footer__label">
              Explore this page
            </h2>

            <ul className="growup-footer__links">

              {pageLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={linkClass}
                  >
                    {link.label}
                  </a>
                </li>
              ))}

            </ul>

          </nav>


          {/* =================================
              SEO RESOURCES
          ================================= */}

          <div className="growup-footer__resources">

            <h2 className="growup-footer__label">
              SEO resources
            </h2>

            <div className="growup-footer__resource-list">

              {resources.map((resource) => (
                <a
                  key={resource.href}
                  href={resource.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="growup-footer__resource"
                >

                  <div>

                    <strong>
                      {resource.title}
                    </strong>

                    <span>
                      {resource.description}
                    </span>

                  </div>

                  <Arrow external />

                </a>
              ))}

              <a
                href="https://www.seo-growup.com/get-in-touch"
                className="growup-footer__audit-link"
              >
                Discuss an SEO audit
                <Arrow />
              </a>

            </div>

          </div>

        </div>


        {/* =================================
            BOTTOM BAR
        ================================= */}

        <div className="growup-footer__bottom">

          <p>
            &copy; {new Date().getFullYear()} GrowUp.
            All rights reserved.
          </p>

          <a
            href="https://www.seo-growup.com/privacy-policy"
            className={linkClass}
          >
            Privacy policy
          </a>

        </div>

      </div>

    </footer>
  );
}


const FOOTER_CSS = `

/* =========================================
   GROWUP FOOTER
========================================= */

.growup-footer {
  background: #041a1c;
  color: #ffffff;
  font-family: "Montserrat", sans-serif !important;
}

.growup-footer * {
  box-sizing: border-box;
  font-family: "Montserrat", sans-serif !important;
}

.growup-footer h2,
.growup-footer h3,
.growup-footer p {
  margin: 0;
}

.growup-footer a {
  text-decoration: none;
}

.growup-footer a:focus-visible {
  outline: 2px solid #86d4cd;
  outline-offset: 5px;
}


/* Match navigation and main body width */

.growup-footer__container {
  width: min(1280px, calc(100% - 96px));
  margin-inline: auto;
  padding-top: 72px;
}


/* Main layout */

.growup-footer__grid {
  display: grid;
  grid-template-columns:
    minmax(0, 1.15fr)
    minmax(0, 0.8fr)
    minmax(0, 1.05fr);
  gap: 64px;
  align-items: start;
}


/* =========================================
   BRAND COLUMN
========================================= */

.growup-footer__brand img {
  display: block;
  width: auto;
  height: 43px;
  max-width: 180px;
  object-fit: contain;
}

.growup-footer .growup-footer__brand-title {
  margin-top: 26px;
  max-width: 340px;
  font-size: 20px;
  font-weight: 700;
  line-height: 1.5;
  letter-spacing: -0.025em;
  color: #ffffff;
}

.growup-footer .growup-footer__brand-description {
  margin-top: 16px;
  max-width: 340px;
  font-size: 14px;
  font-weight: 400;
  line-height: 1.85;
  color: #c4d9d6;
}

.growup-footer__website-link {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-top: 22px;
  color: #86d4cd;
  font-size: 13px;
  font-weight: 600;
  transition: color 200ms ease;
}

.growup-footer__website-link:hover {
  color: #ffffff;
}


/* =========================================
   COLUMN HEADINGS
========================================= */

.growup-footer .growup-footer__label {
  color: #86d4cd;
  font-size: 11px;
  font-weight: 700;
  line-height: 1.6;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  margin-bottom: 26px;
}


/* =========================================
   PAGE NAVIGATION
========================================= */

.growup-footer__links {
  display: flex;
  flex-direction: column;
  gap: 19px;
  list-style: none;
  padding: 0;
  margin: 0;
}

.growup-footer__links a {
  font-size: 14px;
  font-weight: 500;
  line-height: 1.6;
  color: #c4d9d6;
}

.growup-footer__links a:hover {
  color: #ffffff;
}


/* =========================================
   RESOURCES COLUMN
========================================= */

.growup-footer__resources {
  border-left: 1px solid rgba(134, 212, 205, 0.13);
  padding-left: 40px;
}

.growup-footer__resource-list {
  display: flex;
  flex-direction: column;
}

.growup-footer__resource {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 19px 0;
  border-bottom: 1px solid rgba(134, 212, 205, 0.13);
}

.growup-footer__resource:first-child {
  padding-top: 0;
}

.growup-footer__resource strong {
  display: block;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.6;
  color: #ffffff;
}

.growup-footer__resource span {
  display: block;
  margin-top: 5px;
  font-size: 12px;
  font-weight: 400;
  line-height: 1.6;
  color: #a9c2bf;
}

.growup-footer__resource svg,
.growup-footer__audit-link svg {
  color: #86d4cd;
  transition: transform 200ms ease;
}

.growup-footer__resource:hover svg {
  transform: translate(2px, -2px);
}

.growup-footer__resource:hover strong {
  color: #86d4cd;
}

.growup-footer__audit-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding-top: 20px;
  font-size: 14px;
  font-weight: 600;
  color: #ffffff;
}

.growup-footer__audit-link:hover {
  color: #86d4cd;
}


/* =========================================
   BOTTOM BAR
========================================= */

.growup-footer__bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-top: 60px;
  padding: 27px 0;
  border-top: 1px solid rgba(134, 212, 205, 0.13);
}

.growup-footer__bottom p,
.growup-footer__bottom a {
  color: #a9c2bf;
  font-size: 12px;
  font-weight: 400;
  line-height: 1.7;
}

.growup-footer__bottom a:hover {
  color: #ffffff;
}


/* =========================================
   RESPONSIVE
========================================= */

@media (max-width: 1100px) {

  .growup-footer__container {
    width: calc(100% - 64px);
  }

  .growup-footer__grid {
    gap: 32px;
  }

  .growup-footer__resources {
    padding-left: 28px;
  }

}


@media (max-width: 799px) {

  .growup-footer__container {
    width: calc(100% - 40px);
    padding-top: 56px;
  }

  .growup-footer__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 40px 28px;
  }

  .growup-footer__brand {
    grid-column: 1 / -1;
  }

  .growup-footer__resources {
    border-left: none;
    padding-left: 0;
  }

  .growup-footer__bottom {
    margin-top: 44px;
  }

}


@media (max-width: 540px) {

  .growup-footer__grid {
    grid-template-columns: 1fr;
    gap: 36px;
  }

  .growup-footer__navigation,
  .growup-footer__resources {
    padding-top: 28px;
    border-top: 1px solid rgba(134, 212, 205, 0.13);
  }

  .growup-footer .growup-footer__label {
    margin-bottom: 20px;
  }

  .growup-footer__links {
    gap: 16px;
  }

  .growup-footer__bottom {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }

}


@media (prefers-reduced-motion: reduce) {

  .growup-footer * {
    transition: none !important;
  }

}

`;