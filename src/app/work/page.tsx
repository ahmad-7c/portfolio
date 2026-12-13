import type { Metadata } from "next";
import { WorkList } from "@/components/WorkList";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Work",
  description: "Five case studies: a live SaaS, a RAG system built solo, and three client problems.",
};

export default function WorkPage() {
  return (
    <div className="bg-ink pb-28 text-bone">
      <div className="wrap pb-14 pt-40">
        <Reveal as="h2" className="display text-[clamp(72px,11vw,160px)] leading-[0.9]">
          Selected <em>work</em>
        </Reveal>
        <Reveal delay={0.1} className="mt-8 max-w-xl text-lg leading-relaxed text-ash">
          A live product built in a team, an AI system built alone, and three client problems I
          understood by talking to the people who have them. Each page says plainly what I
          delivered and how far it went.
        </Reveal>
      </div>
      <WorkList withFilters />
      
    </div>
  );
}
