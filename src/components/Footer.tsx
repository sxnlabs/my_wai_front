import type { MouseEvent, ReactNode } from "react";
import type { TFunction } from "i18next";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { getAssetPath } from "../lib/utils";

const linkClass = "text-muted-foreground hover:text-mywai transition-colors";

type SddanWindow = Window & { Sddan?: { cmp?: { displayUI?: () => void } } };

const openCookieSettings = (e: MouseEvent<HTMLAnchorElement>) => {
  e.preventDefault();
  (window as SddanWindow).Sddan?.cmp?.displayUI?.();
};

const FooterColumn = ({ title, children }: { title: string; children: ReactNode }) => (
  <div>
    <h3 className="font-display font-bold mb-4">{title}</h3>
    <ul className="space-y-2">{children}</ul>
  </div>
);

const Brand = ({ description }: { description: string }) => (
  <div className="space-y-4">
    <a href="#" className="flex items-center gap-2">
      <div className="relative h-14 w-14">
        <img
          src={getAssetPath("logo_mywai_no_bg.png")}
          alt="Logo My Wai"
          className="h-full w-full object-contain"
        />
      </div>
      <span className="text-2xl font-display font-bold text-mywai-dark">
        My Wai
      </span>
    </a>
    <p className="text-muted-foreground">{description}</p>
  </div>
);

const QuickLinks = ({ t }: { t: TFunction }) => (
  <FooterColumn title={t("footer.quick_links.title")}>
    <li>
      <a href="#process" className={linkClass}>
        {t("footer.quick_links.process")}
      </a>
    </li>
    <li>
      <a href="#pricing" className={linkClass}>
        {t("footer.quick_links.pricing")}
      </a>
    </li>
    <li>
      <a href="/blogues" className={linkClass}>
        Blog
      </a>
    </li>
    <li>
      <a href="#testimonials" className={linkClass}>
        {t("footer.quick_links.testimonials")}
      </a>
    </li>
  </FooterColumn>
);

const Information = ({ t }: { t: TFunction }) => (
  <FooterColumn title={t("footer.information.title")}>
    <li>
      <a href="#faq" className={linkClass}>
        {t("footer.information.faq")}
      </a>
    </li>
    <li>
      <Link to="/mentions-legales" className={linkClass}>
        {t("footer.information.legal")}
      </Link>
    </li>
    <li>
      <Link to="/cgu" className={linkClass}>
        {t("footer.information.terms")}
      </Link>
    </li>
    <li>
      <a href="#" onClick={openCookieSettings} className={linkClass}>
        {t("footer.information.cookies")}
      </a>
    </li>
  </FooterColumn>
);

const Contact = ({ t }: { t: TFunction }) => (
  <div>
    <h3 className="font-display font-bold mb-4">{t("footer.contact.title")}</h3>
    <ul className="space-y-2">
      <li className="text-muted-foreground">
        {t("footer.contact.email")}:
        <a
          href={`mailto:${t("footer.contact.email_value")}`}
          className="text-mywai hover:text-mywai-dark transition-colors ml-1"
        >
          {t("footer.contact.email_value")}
        </a>
      </li>
    </ul>
    {t("hero.feature3_title")}
  </div>
);

const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-cream border-t border-mywai/10 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <Brand description={t("footer.brand_description")} />
          <QuickLinks t={t} />
          <Information t={t} />
          <Contact t={t} />
        </div>

        <div className="mt-12 pt-8 border-t border-mywai/10 text-center">
          <p className="text-muted-foreground text-sm">
            © {currentYear} My Wai. {t("footer.copyright")}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
