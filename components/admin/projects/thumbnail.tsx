import Image from "next/image";

type Props = { color: string; image?: string; alt: string };

export default function Thumbnail({ color, image, alt }: Props) {
  return (
    <div
      className="h-12 w-[72px] shrink-0 rounded-md border border-[#E8E8E8] px-1.5 py-2"
      style={{ backgroundColor: color }}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[3px] bg-white">
        {image ? (
          <Image
            src={image}
            alt={alt}
            fill
            sizes="60px"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full gap-1 p-1">
            <div className="flex flex-1 flex-col justify-center gap-1">
              <span className="h-[3px] w-3/5 rounded-full bg-[#525252]" />
              <span className="h-[3px] w-full rounded-full bg-[#E8E8E8]" />
              <span className="h-[3px] w-4/5 rounded-full bg-[#E8E8E8]" />
            </div>
            <div
              className="w-[35%] rounded-sm"
              style={{ backgroundColor: color }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
