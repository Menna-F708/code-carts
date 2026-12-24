import { activity } from "./admin-data";

export default function RecentActivity() {
  return (
    <section className="rounded-xl border border-[#E8E8E8] bg-white p-5">
      <h2 className="text-sm font-semibold leading-5 text-[#111111]">
        Recent Activity
      </h2>

      <ul className="mt-4 flex flex-col gap-4">
        {activity.map(({ title, text, time, icon: Icon }) => (
          <li key={title} className="flex items-start gap-3">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-md border border-[#E8E8E8] text-[#525252]">
              <Icon className="size-3.5" strokeWidth={1.5} />
            </span>
            <div className="flex flex-1 flex-col">
              <span className="text-[11px] font-medium leading-4 text-[#111111]">
                {title}
              </span>
              <span className="text-[10px] font-normal leading-4 text-[#525252]">
                {text}
              </span>
            </div>
            <span className="shrink-0 text-[10px] text-[#A3A3A3]">{time}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
