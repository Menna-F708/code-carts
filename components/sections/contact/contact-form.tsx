"use client";

import * as React from "react";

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
import { Textarea } from "@/components/ui/textarea";
import { budgetRanges, projectTypes } from "./contact-data";

const labelClass = "text-xs font-normal leading-4 text-[#111111]";
 const fieldClass =
   "h-11 rounded-lg border border-[#E8E8E8] !bg-white px-3 text-sm font-normal text-[#111111] shadow-none placeholder:text-[#A3A3A3] focus-visible:border-[#E85D04] focus-visible:ring-0";

export default function ContactForm() {
  const [loading, setLoading] = React.useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const data = Object.fromEntries(new FormData(e.currentTarget));
     console.log(data);
    setLoading(false);
  }

  return (
    <form
      onSubmit={onSubmit}
      className="flex w-full flex-col gap-5 rounded-2xl border border-[#E8E8E8] bg-white p-6 md:p-8"
    >
      <div>
        <h3 className="text-xl font-semibold leading-7 text-[#111111]">
          Tell us what you&rsquo;re building
        </h3>
        <p className="mt-1 text-xs font-normal leading-4 text-[#525252]">
          Fields marked required are needed. Budget is optional.
        </p>
      </div>

      {/* Name + Email */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="name" className={labelClass}>
            Full Name (required)
          </Label>
          <Input
            id="name"
            name="name"
            required
            placeholder="Your full name"
            className={fieldClass}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="email" className={labelClass}>
            Email Address (required)
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@company.com"
            className={fieldClass}
          />
        </div>
      </div>

      {/* Type + Budget */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label className={labelClass}>Project Type (required)</Label>
          <Select name="type" required>
            <SelectTrigger className={`${fieldClass} w-full`}>
              <SelectValue placeholder="Select project type" />
            </SelectTrigger>
            <SelectContent className="z-[200] rounded-xl border border-[#E8E8E8] !bg-white p-1.5 shadow-xl">
              {projectTypes.map((t) => (
                <SelectItem
                  key={t}
                  value={t}
                  className="cursor-pointer rounded-lg px-3 py-2.5 text-sm text-[#111111] focus:bg-[#FFF1E8] focus:text-[#E85D04] data-[highlighted]:bg-[#FFF1E8] data-[highlighted]:text-[#E85D04] data-[selected]:font-medium"
                >
                  {t}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col gap-2">
          <Label className={labelClass}>Budget Range (optional)</Label>
          <Select name="budget">
            <SelectTrigger className={`${fieldClass} w-full`}>
              <SelectValue placeholder="Select a range" />
            </SelectTrigger>
            <SelectContent className="z-[200] rounded-xl border border-[#E8E8E8] !bg-white p-1.5 shadow-xl">
              {budgetRanges.map((b) => (
                <SelectItem
                  key={b}
                  value={b}
                  className="cursor-pointer rounded-lg px-3 py-2.5 text-sm text-[#111111] focus:bg-[#FFF1E8] focus:text-[#E85D04] data-[highlighted]:bg-[#FFF1E8] data-[highlighted]:text-[#E85D04] data-[selected]:font-medium"
                >
                  {b}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Message */}
      <div className="flex flex-col gap-2">
        <Label htmlFor="message" className={labelClass}>
          Tell us about your project (required)
        </Label>
        <Textarea
          id="message"
          name="message"
          required
          placeholder="Your idea, goals, timeline, or anything else we should know..."
          className="h-[120px] resize-none rounded-lg border border-[#E8E8E8] bg-white px-3 py-3 text-sm font-normal text-[#111111] shadow-none placeholder:text-[#A3A3A3] focus-visible:border-[#E85D04] focus-visible:ring-0"
        />
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="h-12 w-full rounded-full bg-[#E85D04] text-sm font-semibold text-white hover:bg-[#cf5203]"
      >
        {loading ? "Sending..." : "Submit Project"}
      </Button>

      <p className="text-center text-[11px] font-normal leading-4 text-[#525252]">
        Your details are only used to discuss your project.
      </p>
    </form>
  );
}
