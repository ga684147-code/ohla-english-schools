"use client";

import Image from "next/image";
import { useRef } from "react";
import s from "./Courses.module.css";

const alternative = "Levels 1–4: General English, Basic 1 through Intermediate 2. Levels 5–6: Pre-Academic, Intermediate Plus and Advanced 1. Levels 7–9: Academic English, Advanced 2 through Elite Plus, required for university.";
const bands = ["Basic 1", "Basic 2", "Intermediate 1", "Intermediate 2", "Intermediate Plus", "Advanced 1", "Advanced 2", "Elite", "Elite Plus"];
function DiagramContent() {
 return <div className={s.nativeDiagram} role="img" aria-label={alternative}>
  <div className={s.levelRow}><b>English Levels</b><div>{bands.map((band,i)=><span key={band} className={s.levelArc}>{i+1}</span>)}</div></div>
  <div className={s.levelRow}><b>English Bands</b><div>{bands.map(band=><span className={s.bandLabel} key={band}>{band}</span>)}</div></div>
  <div className={s.levelRow}><b>Courses Available</b><div className={s.courseBands}><span>General English</span><span>Pre Academic</span><span>Academic English</span></div></div>
  <p className={s.universityNote}>Levels 7–9 required for university</p>
 </div>;
}
export function LevelDiagram({ intensive = false }: { intensive?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);

  return <section className={s.diagram} aria-label="English levels and courses">
    {!intensive && <h2 className={s.proficiencyHeading}>English Proficiency Levels</h2>}
    <button type="button" className={s.enlarge} aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
      <span><Image src="/images/english-courses/zoom.svg" width={32} height={32} alt="" />Click the diagram to enlarge.</span>
      <DiagramContent />
    </button>
    <dialog ref={dialog} className={s.dialog} aria-label="English levels and courses" onClick={event => {
      if (event.currentTarget === event.target) dialog.current?.close();
    }}>
      <div><button type="button" onClick={() => dialog.current?.close()}>Close</button>
        <div className={s.diagramScroll} tabIndex={0} role="region" aria-label="Enlarged English levels diagram">
          <DiagramContent />
        </div>
      </div>
    </dialog>
  </section>;
}
