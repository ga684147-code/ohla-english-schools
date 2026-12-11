import type { Metadata } from "next";
import { OnlinePage, OnlineHero } from "@/components/online-programs/OnlineSections";
import { RevealHeading } from "@/components/ui/RevealHeading";
import { Photo } from "@/components/ui/Photo";
import s from "@/components/online-programs/Online.module.css";
import { Button } from "@/components/ui/Button";
import { routes } from "@/config/routes";

export const metadata: Metadata = {
  title: "Exam Preparation | OHLA English Schools",
  description: "Explore TOEFL and IELTS exam preparation, online study options and exam support at OHLA.",
};
export default function ExamPreparation() {
  return <OnlinePage promo="Contact us for promotional pricing.">
    <OnlineHero program="exam" title={<>Exam<br />Preparation</>} />
    <section className={s.examOverview} aria-labelledby="exam-about">
      <div className={s.examIntro}>
        <div className={s.examPhoto}><Photo name="online-programs/exam-support" alt="Classroom prepared for English lessons" sizes="(max-width: 760px) 90vw, 37vw" /></div>
        <div>
          <RevealHeading as="h2" id="exam-about">TOEFL and IELTS Exam Preparation Online</RevealHeading>
          <p>These programs help students acquire the skills, confidence, and techniques needed to take their chosen exam and achieve their target score.</p>
        </div>
      </div>

    </section>
    <section className={s.examFees} aria-labelledby="enrollment-fees">
      <RevealHeading as="h2" id="enrollment-fees">Online Exam Preparation</RevealHeading>
      <p>Contact OHLA for online course availability, schedules, and pricing in USD.</p>
      <Button href={routes.apply}>Talk to an advisor</Button>
    </section>
  </OnlinePage>;
}
