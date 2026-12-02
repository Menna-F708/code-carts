import Image from "next/image";

type TeamCardProps = {
  name: string;
  role: string;
  bio: string;
  image: string;
};

export default function TeamCard({ name, role, bio, image }: TeamCardProps) {
  return (
    <div className="group flex h-[436px] w-full flex-col overflow-hidden rounded-xl border border-[#E8E8E8] bg-white transition-colors duration-200 hover:border-[#E85D04] lg:w-[282px]">
      {/* Photo */}
      <div className="relative h-[282px] w-full shrink-0 overflow-hidden bg-neutral-100">
        <Image
          src={image}
          alt={name}
          fill
          quality={90}
          sizes="(min-width: 1024px) 282px, (min-width: 768px) 33vw, 342px"
          className="object-cover object-[center_20%]"
        />
      </div>

      {/* Info */}
      <div className="flex min-h-0 flex-1 flex-col gap-1 p-6">
        <h3 className="text-xl font-semibold leading-7 text-[#111111] transition-colors duration-200 group-hover:text-[#E85D04]">
          {name}
        </h3>
        <p className="text-sm font-normal leading-5 text-[#E85D04]">{role}</p>
        <p className="text-sm font-normal leading-5 text-[#525252] lg:leading-6">
          {bio}
        </p>
      </div>
    </div>
  );
}