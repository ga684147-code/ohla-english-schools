import { BookOpen, CalendarDays, GraduationCap, MapPin } from "lucide-react";
import { RevealHeading } from "@/components/ui/RevealHeading";
import styles from "./GapYear.module.css";

const englishDates = [
  { weeks: 10, dates: "May 24 to July 30, 2027" },
  { weeks: 20, dates: "March 15 to July 30, 2027" },
  { weeks: 30, dates: "January 4 to July 30, 2027" },
];

const campuses = [
  { id: "miami", name: "Miami", heading: "MDC", semester: "August 23 to December 17, 2027" },
  { id: "tampa", name: "Tampa", heading: "End Date", semester: "August 16 to December 10, 2027" },
] as const;

export function ProgramDates() {
  return <section className={styles.dates} aria-labelledby="program-dates">
    <RevealHeading as="h2" id="program-dates">Program dates</RevealHeading>
    <fieldset className={styles.picker}>
      <legend className="sr-only">Choose a campus</legend>
      {campuses.map(campus => (
        <div className={styles.campusOption} key={campus.id} data-campus={campus.id}>
          <input className="sr-only" type="radio" name="gap-campus" id={`gap-${campus.id}`} defaultChecked={campus.id === "miami"} />
          <label htmlFor={`gap-${campus.id}`}><MapPin size={20} aria-hidden="true" />{campus.name}</label>
        </div>
      ))}
      {campuses.map(campus => (
        <div className={styles.campusDates} key={campus.id} data-campus={campus.id}>
          <table>
            <caption className="sr-only">{campus.name} Gap Year program dates for 2027</caption>
            <thead><tr>
              <th scope="col"><span><BookOpen aria-hidden="true" />ESL</span></th>
              <th scope="col"><span><CalendarDays aria-hidden="true" />OHLA</span></th>
              <th scope="col"><span><GraduationCap aria-hidden="true" />{campus.heading}</span></th>
            </tr></thead>
            <tbody>{englishDates.map(row => <tr key={row.weeks}>
              <th scope="row">{row.weeks} weeks</th>
              <td>{row.dates}</td>
              <td>{campus.semester}</td>
            </tr>)}</tbody>
          </table>
        </div>
      ))}
    </fieldset>
  </section>;
}
