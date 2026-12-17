"use client";

import Image from "next/image";
import { useRef } from "react";
import s from "./Courses.module.css";

const tracks = [
  { name: "General English", levels: [
    ["1–2", "Basic 1", "A1"], ["3–4", "Basic 2", "A2"],
    ["5–6", "Intermediate 1", "B1"], ["7–8", "Intermediate 2", "B1+"],
  ] },
  { name: "Pre Academic", levels: [
    ["9–10", "Intermediate Plus", "B2"], ["11–12", "Advanced 1", "C1"],
  ] },
  { name: "Academic English", entrance: true, levels: [
    ["13–15", "Advanced 2", "C1+"], ["16–18", "Elite", "C2"],
  ] },
];
const levels = tracks.flatMap(track => track.levels);

function DiagramContent() {
  return <div className={s.chart}>
    <table className={s.matrix} aria-label="Online levels, OHLA bands, CEFR and program tracks">
      <thead>
        <tr><td colSpan={7} /><th colSpan={2} className={s.entrance}>University entrance levels</th></tr>
        <tr><th scope="row">Online</th>{levels.map(([range]) =>
          <th scope="col" key={range}><span className={s.arc}>{range}</span></th>)}</tr>
      </thead>
      <tbody>
        {["OHLA", "CEFR"].map((label, i) => <tr key={label}><th scope="row">{label}</th>
          {levels.map(level => <td key={level[0]}>{level[i + 1]}</td>)}</tr>)}
        <tr className={s.trackRow}><th scope="row">Program tracks</th>
          {tracks.map(track => <td colSpan={track.levels.length} key={track.name}>{track.name}</td>)}</tr>
      </tbody>
    </table>
    <div className={s.mobileTracks}>{tracks.map(track =>
      <table key={track.name}>
        <caption>{track.name}{track.entrance && <small>University entrance levels</small>}</caption>
        <thead><tr>{["Online", "OHLA", "CEFR"].map(label => <th scope="col" key={label}>{label}</th>)}</tr></thead>
        <tbody>{track.levels.map(([range, band, cefr]) =>
          <tr key={range}><th scope="row">{range}</th><td>{band}</td><td>{cefr}</td></tr>)}</tbody>
      </table>)}</div>
  </div>;
}

export function LevelDiagram({ intensive = false }: { intensive?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return <section className={s.diagram} aria-label="English levels and courses">
    {!intensive && <h2 className={s.proficiencyHeading}>English Proficiency Levels</h2>}
    <div className={s.preview}>
      <button type="button" className={s.enlarge} aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        <Image src="/images/english-courses/zoom.svg" width={24} height={24} alt="" />Click the diagram to enlarge.
      </button>
      <DiagramContent />
    </div>
    <dialog ref={dialog} className={s.dialog} aria-label="English levels and courses" onClick={event => {
      if (event.currentTarget === event.target) dialog.current?.close();
    }}>
      <div><button type="button" onClick={() => dialog.current?.close()}>Close</button>
        <DiagramContent />
      </div>
    </dialog>
  </section>;
}
