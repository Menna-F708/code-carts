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
import { services } from "./contact-data";

const labelClass = "text-xs font-normal leading-4 text-[#111111]";
const fieldClass =
  "h-10 rounded-md border border-[#E8E8E8] !bg-white px-3 text-xs font-normal text-[#111111] shadow-none placeholder:text-[#A3A3A3] focus-visible:border-[#E85D04] focus-visible:ring-0";

export default function ProjectInquiryForm() {
  const [loading, setLoading] = React.useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const data = Object.fromEntries(new FormData(e.currentTarget));
    // TODO: ابعتي data للـ API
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
        <p className="mt-1 text-[11px] font-normal leading-4 text-[#525252]">
          Fields marked * are required. Phone and budget are optional.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="name" className={labelClass}>
            Full Name *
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
            Email Address *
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

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="phone" className={labelClass}>
            Phone (optional)
          </Label>
          <Input
            id="phone"
            name="phone"
            placeholder="Include country code"
            className={fieldClass}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label className={labelClass}>Service Required *</Label>
          <Select name="service" required>
            <SelectTrigger className={`${fieldClass} w-full`}>
              <SelectValue placeholder="Select a service" />
            </SelectTrigger>
            <SelectContent className="z-[200] rounded-xl border border-[#E8E8E8] !bg-white p-1.5 shadow-xl">
              {services.map((s) => (
                <SelectItem
                  key={s}
                  value={s}
                  className="cursor-pointer rounded-lg px-3 py-2.5 text-sm text-[#111111] focus:bg-[#FFF1E8] focus:text-[#E85D04] data-[highlighted]:bg-[#FFF1E8] data-[highlighted]:text-[#E85D04]"
                >
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="budget" className={labelClass}>
          Estimated Budget (optional)
        </Label>
        <Input
          id="budget"
          name="budget"
          placeholder="Your budget range and currency"
          className={fieldClass}
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="message" className={labelClass}>
          Project Description *
        </Label>
        <Textarea
          id="message"
          name="message"
          required
          placeholder="Your idea, goals, timeline, or anything else we should know..."
          className="h-[110px] resize-none rounded-md border border-[#E8E8E8] !bg-white px-3 py-3 text-xs font-normal text-[#111111] shadow-none placeholder:text-[#A3A3A3] focus-visible:border-[#E85D04] focus-visible:ring-0"
        />
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="h-10 w-full rounded-full bg-[#E85D04] text-xs font-semibold text-white hover:bg-[#cf5203]"
      >
        {loading ? "Sending..." : "Submit Project Request"}
      </Button>

      <p className="text-center text-[10px] font-normal leading-4 text-[#525252]">
        Your details are only used to discuss your project.
      </p>
    </form>
  );
}
