import Link from "next/link";
import { CheckIcon } from "lucide-react";

import type { ServiceDetail } from "./services-data";

export default function ServiceDetailCard({
  number,
  tag,
  title,
  description,
  features,
  icon: Icon,
  href,
}: ServiceDetail) {
  return (
    <article className="flex h-full w-full flex-col rounded-2xl border border-[#E8E8E8] bg-white p-6 transition-colors duration-200 hover:border-[#E85D04] lg:p-8">
      {/* Number + tag badge */}
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-normal leading-4 text-[#A3A3A3]">
          {number}
        </span>
        <span className="rounded-full bg-[#FFFCFA] px-2.5 py-1 text-[11px] font-medium leading-4 text-[#E85D04]">
          {tag}
        </span>
      </div>

      {/* Icon */}
      <div className="mt-6 flex size-10 items-center justify-center rounded-lg bg-[#FFFCFA]">
        <Icon className="size-5 text-[#E85D04]" strokeWidth={1.5} />
      </div>

      <h3 className="mt-5 text-xl font-semibold leading-7 text-[#111111]">
        {title}
      </h3>
      <p className="mt-2 max-w-[460px] text-sm font-normal leading-5 text-[#525252]">
        {description}
      </p>

      <div className="my-5 h-px w-full bg-[#E8E8E8]" aria-hidden="true" />

      <ul className="flex flex-1 flex-col gap-2.5">
        {features.map((feature) => (
          <li
            key={feature}
            className="flex items-center gap-2 text-xs font-normal leading-4 text-[#525252]"
          >
            <CheckIcon className="size-3.5 shrink-0 text-[#111111]" />
            {feature}
          </li>
        ))}
      </ul>

      <Link
        href={href}
        className="mt-6 w-fit text-sm font-medium text-[#111111] transition-colors hover:text-[#E85D04]"
      >
        Learn More
      </Link>
    </article>
  );
}