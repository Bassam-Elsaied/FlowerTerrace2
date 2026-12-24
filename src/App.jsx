import { Link, Navigate, Route, Routes, useParams } from "react-router-dom";
import { useEffect, useRef } from "react";
import { locales, socialLinks } from "./content";
import { ArrowIcon, CloseIcon, FlowerIcon, GlobeIcon, QrIcon, SocialIcon } from "./icons";

function MenuCard({ name, href, locale, otherLocale }) {
  const isSpecial = name === "special";
  return (
    <a className={isSpecial ? "menu-card menu-special" : "menu-card"} href={href}>
      <img src={`/images/${name}.webp`} width={isSpecial ? 1024 : 1280} height={isSpecial ? 576 : 960} alt="" />
      <span className="menu-label">
        <span className="menu-title">{locales[locale][name]}</span>
        <span className="translation" lang={otherLocale} dir={locales[otherLocale].dir}>
          {locales[otherLocale][name]}
        </span>
      </span>
      <span className="menu-arrow"><ArrowIcon /></span>
    </a>
  );
}

function HomePage() {
  const { locale } = useParams();
  const copy = Object.hasOwn(locales, locale) ? locales[locale] : null;
  const qrDialog = useRef(null);

  useEffect(() => {
    if (!copy) return;
    document.documentElement.lang = locale;
    document.documentElement.dir = copy.dir;
    document.title = `Flower Terrace | ${copy.heading}`;
  }, [copy, locale]);

  if (!copy) {
    return <Navigate to="/ar" replace />;
  }

  const otherLocale = locale === "ar" ? "en" : "ar";

  return (
    <div className="page" lang={locale} dir={copy.dir}>
      <header>
        <div className="tools">
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => qrDialog.current.showModal()}
          >
            <QrIcon />
            {copy.qrTitle}
          </button>
          <Link to={`/${otherLocale}`} lang={otherLocale} hrefLang={otherLocale}>
            {copy.langLabel}
            <GlobeIcon />
          </Link>
        </div>
        <h1>
          <img className="brand-mark" src="/images/flowerlogo.png" width="804" height="937" alt="Flower Terrace" />
        </h1>
      </header>

      <main>
        <h2 className="menu-heading">{copy.heading}</h2>
        <div className="menus">
          <MenuCard name="cafe" href={copy.cafeHref} locale={locale} otherLocale={otherLocale} />
          <MenuCard name="restaurant" href={copy.foodHref} locale={locale} otherLocale={otherLocale} />
          <MenuCard name="special" href={copy.specialHref} locale={locale} otherLocale={otherLocale} />
        </div>
      </main>

      <footer>
        <div className="flourish"><FlowerIcon /></div>
        <div className="socials" dir="ltr">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
            >
              <SocialIcon name={link.icon} />
            </a>
          ))}
        </div>
        <div className="credits">
          <span><bdi dir="ltr">© {new Date().getFullYear()} Flower Terrace</bdi> · {copy.copyright}</span>
          <span>
            {copy.credit}{" "}
            <a href="https://www.facebook.com/ENSEGYPTEG" target="_blank" rel="noopener noreferrer">
              ENS
            </a>
          </span>
        </div>
      </footer>

      <dialog
        ref={qrDialog}
        aria-labelledby="qr-title"
        aria-describedby="qr-description"
        onClick={(event) => {
          if (event.target === event.currentTarget) qrDialog.current.close();
        }}
      >
        <div className="review">
          <button type="button" aria-label={copy.close} onClick={() => qrDialog.current.close()}>
            <CloseIcon />
          </button>
          <h2 id="qr-title">{copy.qrTitle}</h2>
          <img src="/images/qr.jpg" alt={copy.qrAlt} width="264" height="264" />
          <p id="qr-description">{copy.qrDescription}</p>
          <a href="https://g.page/r/CQ_XXfq0EfhhEBM/review" target="_blank" rel="noopener noreferrer">
            {copy.reviewLabel}
          </a>
        </div>
      </dialog>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/ar" replace />} />
      <Route path="/:locale" element={<HomePage />} />
      <Route path="*" element={<Navigate to="/ar" replace />} />
    </Routes>
  );
}
