import { UserRoundIcon } from "lucide-react";

import SectionHeader from "@/components/shared/section-header";
import { headingClass, teamMembers } from "./about-data";

export default function TeamGrid() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-6 py-14 md:px-8 md:py-16 lg:gap-12 lg:px-20 lg:py-24">
        <div>
          <SectionHeader
            eyebrow="The people behind the work"
            title="Meet the Minds Behind Code Crest."
            className={headingClass}
          />
          <p className="mt-4 max-w-[560px] text-sm font-normal leading-5 text-[#525252]">
            A collaborative team of creative thinkers and technical
            problem-solvers working together to bring digital ideas to life.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((m) => (
            <li
              key={m.name}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#E8E8E8] bg-white"
            >
              <div className="flex h-[240px] w-full flex-col items-center justify-center gap-3 bg-[#FAFAFA]">
                <UserRoundIcon
                  className="size-16 text-[#D4D4D4]"
                  strokeWidth={1.25}
                />
                <span className="text-[10px] text-[#A3A3A3]">
                  Add team photo
                </span>
              </div>

              <div className="flex flex-col gap-2 p-5">
                <h3 className="text-base font-semibold leading-6 text-[#111111]">
                  {m.name}
                </h3>
                <p className="text-[11px] font-normal text-[#E85D04]">
                  {m.role}
                </p>
                <p className="text-xs font-normal leading-5 text-[#525252]">
                  {m.bio}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <p className="text-xs font-normal leading-4 text-[#A3A3A3]">
          Team profiles are placeholders.
        </p>
      </div>
    </section>
  );
}
