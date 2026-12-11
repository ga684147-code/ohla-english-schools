import { RevealHeading } from "@/components/ui/RevealHeading";
import { routes } from "@/config/routes";
import { Button } from "@/components/ui/Button";
import Image from "next/image";
import styles from "./HomeHero.module.css";
import { Check } from "lucide-react";
export function Hero() {
  return (
    <section className={`hero ${styles.banner}`} aria-labelledby="hero-title">
      <picture className={styles.art}>
        <source media="(max-width: 767px)" srcSet="/images/campuses/miami-hero.webp" />
        <Image src="/images/campuses/miami-hero.webp" alt="Brickell architecture and palm trees in Miami, Florida" fill sizes="100vw" loading="eager" fetchPriority="high" />
      </picture>
      <div className="hero-content">
        <RevealHeading as="h1" id="hero-title" className="gradient-text">
          Study English in
          <br className="desktop-break" /> the United States or Virtually with
          OHLA
        </RevealHeading>
        <p>
          Founded in 1998, OHLA is an award-winning English school in Florida,
          with experience teaching international students and programs that can
          lead students to higher education in the United States.
        </p>
        <div className="hero-actions">
          <Button className={styles.desktopAction} href="#programs">Discover our programs</Button>
          <Button className={styles.mobileAction} href={routes.campuses}>Explore our Florida campuses</Button>
          <Button href={routes.studyOnline} variant="blue">
            Explore the online campus
          </Button>
        </div>
        <ul className="hero-facts">
          {["I-20 Issuing School", "70+ nationalities", "200+ partner universities"].map(
            (fact) => (
              <li key={fact}>
                <Check size={13} />
                {fact}
              </li>
            ),
          )}
        </ul>
      </div>
    </section>
  );
}
