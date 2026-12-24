"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { initials, type TeamMember, type Visibility } from "./team-data";

const labelClass = "text-[11px] font-medium text-[#111111]";
const fieldClass =
  "h-10 rounded-md border border-[#E8E8E8] !bg-white px-3 text-xs shadow-none placeholder:text-[#A3A3A3] focus-visible:border-[#E85D04] focus-visible:ring-0";
const areaClass =
  "resize-none rounded-md border border-[#E8E8E8] !bg-white px-3 py-2 text-xs shadow-none focus-visible:border-[#E85D04] focus-visible:ring-0";
const contentClass =
  "z-[200] rounded-xl border border-[#E8E8E8] !bg-white p-1.5 shadow-xl";
const itemClass =
  "cursor-pointer rounded-lg px-3 py-2 text-xs data-[highlighted]:bg-[#FFF1E8] data-[highlighted]:text-[#E85D04]";

export type MemberFormValues = {
  name: string;
  title: string;
  bio: string;
  specialization: string;
  skills: string;
  linkedin: string;
  github: string;
  portfolio: string;
  visibility: Visibility;
};

type Props = {
  open: boolean;
  member: TeamMember | null; // null = إضافة
  onClose: () => void;
  onSave: (values: MemberFormValues) => void;
};

export default function MemberFormSheet({ open, member, onClose, onSave }: Props) {
  return (
    <Sheet open={open} onOpenChange={(o) => !o && onClose()}>
      <SheetContent
        side="right"
        className="w-full gap-0 overflow-y-auto bg-white p-0 sm:max-w-[480px]"
      >
        <form
          key={member?.id ?? "new"}
          onSubmit={(e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            const get = (k: string) => String(fd.get(k) ?? "");
            onSave({
              name: get("name"),
              title: get("title"),
              bio: get("bio"),
              specialization: get("specialization"),
              skills: get("skills"),
              linkedin: get("linkedin"),
              github: get("github"),
              portfolio: get("portfolio"),
              visibility: (get("visibility") as Visibility) || "Visible",
            });
          }}
          className="flex min-h-full flex-col"
        >
          <div className="border-b border-[#E8E8E8] p-6">
            <SheetTitle className="text-base font-semibold text-[#111111]">
              {member ? "Edit team member" : "Add team member"}
            </SheetTitle>
            <SheetDescription className="mt-1 text-[11px] text-[#525252]">
              Manage profile details and website visibility.
            </SheetDescription>
          </div>

          <div className="flex flex-1 flex-col gap-5 p-6">
            <h3 className="text-xs font-semibold text-[#111111]">Member details</h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor="m-name" className={labelClass}>Full Name</Label>
                <Input id="m-name" name="name" required defaultValue={member?.name} className={fieldClass} />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="m-title" className={labelClass}>Job Title</Label>
                <Input id="m-title" name="title" required defaultValue={member?.title} className={fieldClass} />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Label className={labelClass}>Profile Photo</Label>
              <div className="flex items-center justify-between gap-3 rounded-md border border-[#E8E8E8] p-3">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-full bg-[#F5F5F5] text-xs font-semibold text-[#525252]">
                    {member ? initials(member.name) : "—"}
                  </span>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-[#525252]">Initials shown until a photo is added.</span>
                    <span className="text-[10px] text-[#A3A3A3]">JPG, PNG or WebP · Max 5 MB</span>
                  </div>
                </div>
                <Button type="button" variant="outline" className="h-8 rounded-md border-[#E8E8E8] bg-white px-3 text-[11px] font-medium text-[#111111]">
                  Change photo
                </Button>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="m-bio" className={labelClass}>Short Bio</Label>
              <Textarea id="m-bio" name="bio" defaultValue={member?.bio} className={`${areaClass} h-[96px]`} />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="m-spec" className={labelClass}>Specialization</Label>
              <Input id="m-spec" name="specialization" defaultValue={member?.specialization} className={fieldClass} />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="m-skills" className={labelClass}>Skills</Label>
              <Input id="m-skills" name="skills" defaultValue={member?.skills} className={fieldClass} />
              <span className="text-[10px] text-[#A3A3A3]">Separate skills with commas.</span>
            </div>

            <h3 className="mt-2 text-xs font-semibold text-[#111111]">Social Media Links (optional)</h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="flex flex-col gap-2">
                <Label htmlFor="m-in" className={labelClass}>LinkedIn</Label>
                <Input id="m-in" name="linkedin" defaultValue={member?.linkedin} placeholder="LinkedIn profile URL" className={fieldClass} />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="m-gh" className={labelClass}>GitHub</Label>
                <Input id="m-gh" name="github" defaultValue={member?.github} placeholder="GitHub profile URL" className={fieldClass} />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="m-pf" className={labelClass}>Portfolio</Label>
                <Input id="m-pf" name="portfolio" defaultValue={member?.portfolio} placeholder="Portfolio URL" className={fieldClass} />
              </div>
            </div>
            <span className="text-[10px] text-[#A3A3A3]">Leave blank to hide a social link from the public profile.</span>

            <div className="flex flex-col gap-2">
              <Label className={labelClass}>Visibility Status</Label>
              <Select name="visibility" defaultValue={member?.visibility ?? "Visible"}>
                <SelectTrigger className={`${fieldClass} w-full`}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent alignItemWithTrigger={false} side="bottom" sideOffset={6} className={contentClass}>
                  {["Visible", "Hidden"].map((v) => (
                    <SelectItem key={v} value={v} className={itemClass}>{v}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <span className="text-[10px] text-[#A3A3A3]">Visible / Hidden · Controls this profile&rsquo;s visibility on the website only.</span>
            </div>
          </div>

          <div className="sticky bottom-0 flex items-center justify-between border-t border-[#E8E8E8] bg-white p-4">
            <span className="text-[10px] text-[#A3A3A3]">Changes are not saved yet</span>
            <div className="flex items-center gap-2">
              <Button type="button" variant="outline" onClick={onClose} className="h-9 rounded-lg border-[#E8E8E8] bg-white px-4 text-xs font-medium text-[#111111]">
                Cancel
              </Button>
              <Button type="submit" className="h-9 rounded-lg bg-[#E85D04] px-4 text-xs font-semibold text-white hover:bg-[#cf5203]">
                {member ? "Save changes" : "Add member"}
              </Button>
            </div>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  );
} 