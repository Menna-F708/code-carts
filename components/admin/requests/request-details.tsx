 "use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  formatDate,
  requestStatuses,
  type ClientRequest,
  type RequestStatus,
} from "./requests-data";

const contentClass =
  "z-[200] rounded-xl border border-[#E8E8E8] !bg-white p-1.5 shadow-xl";
const itemClass =
  "cursor-pointer rounded-lg px-3 py-2 text-xs data-[highlighted]:bg-[#FFF1E8] data-[highlighted]:text-[#E85D04]";

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-[10px] text-[#A3A3A3]">{label}</span>
      <span className="text-xs leading-5 text-[#111111]">{value}</span>
    </div>
  );
}

type Props = {
  request: ClientRequest | null;
  onClose: () => void;
  onSave: (id: string, status: RequestStatus) => void;
};

 export default function RequestDetails({ request, onClose, onSave }: Props) {
   const [status, setStatus] = React.useState<RequestStatus>(
     request?.status ?? "New",
   );
   const [saved, setSaved] = React.useState(false); 

   if (!request) {
     return (
       <div className="flex h-full min-h-[240px] items-center justify-center p-6 text-center text-xs text-[#A3A3A3]">
         Select a request to view its details.
       </div>
     );
   }

   const dirty = status !== request.status;

   return (
     <div className="flex h-full flex-col">
       <div className="flex items-start justify-between gap-4 border-b border-[#E8E8E8] p-6">
         <div>
           <h3 className="text-base font-semibold text-[#111111]">
             Request details
           </h3>
           <p className="mt-1 text-[11px] text-[#525252]">{request.name}</p>
         </div>
         <button
           type="button"
           onClick={onClose}
           className="rounded-md px-1 text-[11px] font-medium text-[#E85D04] outline-none ring-0 hover:underline focus:outline-none focus-visible:outline-none focus-visible:ring-0"
         >
           Close
         </button>
       </div>

       <div className="flex flex-1 flex-col gap-6 overflow-y-auto p-6">
         <section className="flex flex-col gap-4">
           <h4 className="text-xs font-semibold text-[#111111]">
             Client Information
           </h4>
           <Field label="Full Name" value={request.name} />
           <Field label="Email Address" value={request.email} />
           <Field label="Phone Number" value={request.phone} />
         </section>

         <section className="flex flex-col gap-4">
           <h4 className="text-xs font-semibold text-[#111111]">
             Project Information
           </h4>
           <div className="grid grid-cols-2 gap-4">
             <Field label="Requested Service" value={request.service} />
             <Field label="Estimated Budget" value={request.budget} />
           </div>
           <Field label="Project Description" value={request.description} />
           <Field label="Submission Date" value={formatDate(request.date)} />
         </section>

         <section className="flex flex-col gap-2">
           <span className="text-[11px] font-medium text-[#111111]">
             Request Status
           </span>
           <Select
             value={status}
             onValueChange={(v) => {
               if (v) {
                 setStatus(v as RequestStatus);
                 setSaved(false);
               }
             }}
           >
             <SelectTrigger className="h-10 w-full rounded-md border border-[#E8E8E8] !bg-white px-3 text-xs shadow-none focus-visible:border-[#E85D04] focus-visible:ring-0">
               <SelectValue />
             </SelectTrigger>
             <SelectContent
               alignItemWithTrigger={false}
               side="bottom"
               sideOffset={6}
               className={contentClass}
             >
               {requestStatuses.map((s) => (
                 <SelectItem key={s} value={s} className={itemClass}>
                   {s}
                 </SelectItem>
               ))}
             </SelectContent>
           </Select>
           <span className="text-[10px] text-[#A3A3A3]">
             Options: New, Contacted, In Discussion, Accepted, Rejected.
           </span>
         </section>
       </div>

       <div className="flex items-center justify-between gap-3 border-t border-[#E8E8E8] p-4">
         <span className="text-[10px] text-[#A3A3A3]">
           {saved ? "Status saved" : "Status changes apply when you save."}
         </span>
         <Button
           type="button"
           disabled={!dirty}
           onClick={() => {
             onSave(request.id, status);
             setSaved(true);
           }}
           className="h-9 rounded-lg bg-[#E85D04] px-4 text-xs font-semibold text-white hover:bg-[#cf5203] disabled:opacity-50"
         >
           Save Changes
         </Button>
       </div>
     </div>
   );
 } 