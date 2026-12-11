import { socials } from "@/data/socials";
import Image from "next/image";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { routes } from "@/config/routes";
import { navigation } from "@/config/navigation";
import { programMenu, type MenuLink } from "@/data/menus";
import styles from "./Footer.module.css";
const titleCase = (label: string) =>
  label.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
const categories = navigation.flatMap<MenuLink & { id: string; links: MenuLink[] }>(item => {
  if (!item.panel) return [];
  if (item.panel !== "programs") {
    return [{ id: item.panel, label: item.label, href: item.href, links: item.children ?? [] }];
  }

  const [english, pathway] = programMenu.groups;
  return [
    { id: "programs", label: item.label, href: item.href, links: english.links },
    {
      id: "higher-education",
      label: "Higher Education",
      href: routes.higherEducation,
      links: [
        ...pathway.links.filter(link => link.href !== routes.higherEducation),
        { label: "GAP Year", href: routes.gapYear },
      ],
    },
  ];
});
const moreLinks = [
  { label: "Home", href: routes.home },
  { label: "About us", href: routes.about },
  { label: "Blog", href: routes.blog },
  { label: "Contact", href: routes.contact },
  { label: "Apply now", href: routes.apply },
  { label: "English level test", href: routes.levelTest },
];
export function Footer() {
  return (
    <footer className={`site-footer ${styles.footer}`} id="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div>
            <p>Follow us on social media</p>
            <div className="social-links">
              {socials.map(([label, icon, width, height, href]) => (
                <Link
                  href={href}
                  aria-label={`OHLA on ${label}`}
                  key={label}
                >
                  <Image
                    src={`/images/icon-${icon}.svg`}
                    alt=""
                    width={width}
                    height={height}
                  />
                </Link>
              ))}
            </div>
          </div>
          <Button href={routes.whatsapp}>Talk to our team</Button>
        </div>
        <div className={styles.identity}>
          <Link className={styles.logo} href="/" aria-label="OHLA home">
            <Image
              src="/images/logo.webp"
              width={150}
              height={142}
              alt="OHLA English Schools"
            />
          </Link>
          <p className={styles.description}>
            Learn English, enjoy an international experience, and prepare for
            new academic opportunities in the United States.
          </p>
          <div className={styles.contact}>
            <h2>Contact us</h2>
            <a href="tel:+13053794027">+1-305-379-4027</a>
          </div>
          <div className={styles.address}>
            <h2>Headquarters</h2>
            <address>
              825 Brickell Bay Drive, Suite 1850,
              <br />
              Miami, FL 33131
            </address>
          </div>
        </div>
        <nav className={styles.sitemap} aria-label="Footer navigation">
          {categories.map((category) => (
            <section key={category.id} aria-labelledby={`footer-${category.id}`}>
              <h2 className={styles.categoryTitle} id={`footer-${category.id}`}>
                <Link href={category.href}>{category.label}</Link>
              </h2>
              <ul>
                {category.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>
                      {category.id === "campuses" ? titleCase(link.label) : link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </nav>
        <div className={styles.bottomLinks}>
          <nav aria-label="Institutional and quick links">
            <span className={styles.moreLabel}>More links</span>
            <ul>
              {moreLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <a href="#top" className={styles.backTop} aria-label="Back to top">
            <ArrowUp size={20} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className={styles.legal}>
        <span>© Copyright OHLA ENGLISH SCHOOLS 2026</span>
        <Link href={routes.privacy}>Privacy Policy</Link>
      </div>
    </footer>
  );
}
