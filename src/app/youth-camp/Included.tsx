import { RevealHeading } from "@/components/ui/RevealHeading";
import { CampFeature, IconList, type IconItem } from "./CampDetails";
import s from "./Details.module.css";
const included: IconItem[] = [
  ["airport", "Airport Transfers"], ["excursions", "Activities & Excursions"],
  ["classes", "English Classes"], ["entrance", "Entrance Fees"],
  ["placement", "Placement Test"], ["transportation", "Transportation"],
  ["materials", "Learning Materials"], ["meal-plan", "Meals"],
  ["certificate", "Certificate of Completion"], ["team", "OHLA Team Support"],
];
export function Included() {
 return <CampFeature photo="included" label="What’s included in youth camp">
  <RevealHeading as="h2">What’s included</RevealHeading>
  <IconList className={s.included} items={included} />
 </CampFeature>;
}
