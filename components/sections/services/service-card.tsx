import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type ServiceCardProps = {
  title: string;
  description: string;
  icon: string;
};

export default function ServiceCard({
  title,
  description,
  icon,
}: ServiceCardProps) {
  return (
    <Card className="h-full w-full gap-4 rounded-2xl border border-neutral-200 bg-white p-8 shadow-none ring-0">
      <CardHeader className="gap-6 p-0">
        <div className="flex size-10 items-center justify-center rounded-lg bg-[#FFF1E8]">
          <Image
            src={icon}
            alt=""
            width={20}
            height={20}
            className="size-5 object-contain"
          />
        </div>
        <CardTitle className="text-xl font-semibold leading-7 text-neutral-950">
          {title}
        </CardTitle>
      </CardHeader>

      <CardContent className="p-0">
        <CardDescription className="text-base font-normal leading-6 text-[#525252]">
          {description}
        </CardDescription>
      </CardContent>
    </Card>
  );
} 