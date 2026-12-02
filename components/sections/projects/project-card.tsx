import Image from "next/image";
import Link from "next/link";
import { Card } from "@/components/ui/card";

type ProjectCardProps = {
  slug: string;
  name: string;
  description: string;
  image: string;
};

export default function ProjectCard({
  slug,
  name,
  description,
  image,
}: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${slug}`}
      className="group block h-full w-full rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8590C]"
    >
      <Card className="h-full min-h-[390px] gap-0 overflow-hidden rounded-xl border border-[#E8E8E8] bg-white py-0 shadow-none ring-0 transition-colors duration-200 group-hover:border-[#E8590C] lg:min-h-0">
        {/* Image: height 224 */}
        <div className="relative h-[224px] w-full shrink-0 overflow-hidden bg-neutral-100">
          <Image
            src={image}
            alt={name}
            fill
            sizes="(min-width: 1280px) 410px, (min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        {/* Content */}
        <div className="flex flex-col gap-2 p-5">
          <p className="text-[10px] font-medium uppercase tracking-wider text-[#E8590C]">
            Project preview
          </p>
          <h3 className="text-xl font-semibold leading-7 text-[#111111] transition-colors duration-200 group-hover:text-[#E8590C]">
            {name}
          </h3>
          <p className="text-sm font-normal leading-5 text-[#525252]">
            {description}
          </p>
        </div>
      </Card>
    </Link>
  );
}