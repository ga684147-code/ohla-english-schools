import { PartnerOdometer } from "./PartnerOdometer";
import { RevealHeading } from "@/components/ui/RevealHeading";
import { Button } from "@/components/ui/Button";
import Image from "next/image";
import { routes } from "@/config/routes";
export function PartnerUniversities() {
  return (
    <section className="partner wide-container" aria-labelledby="partner-title">
      <div className="partner-photo">
        <picture>
          <source media="(max-width: 1023px)" srcSet="/images/partner-mobile.webp" />
          <Image className="photo" src="/images/partner.webp" alt="Students studying together on a university campus" fill sizes="(max-width: 1023px) 100vw, 70vw" />
        </picture>
      </div>
      <div className="partner-shade" />
      <span className="partner-outline" aria-hidden="true">
        UNIVERSITY
        <br /> PATHWAY
      </span>
      <div className="partner-copy">
        <div className="partner-stat">
          <PartnerOdometer />
          <span>
            partner universities
            <br /> and colleges
          </span>
        </div>
        <RevealHeading as="h2" id="partner-title">
          Your English can open the door to universities around the globe.
        </RevealHeading>
        <p>
          OHLA partners with{" "}
          <strong>more than 200 universities and colleges</strong>. Qualified
          students can use certain advanced OHLA levels as part of the admission
          process, including at institutions that waive TOEFL or IELTS
          requirements under the conditions established by the program.
        </p>
      </div>
      <Button href={routes.higherEducation} variant="light">
        Discover the University Pathway
      </Button>
    </section>
  );
}
