import { useState, type FormEvent } from "react";
import { ArrowRight, LockKeyhole } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import type { Listing } from "@/lib/marketplace";

export function EnquiryDialog({
  listing,
  open,
  onOpenChange,
}: {
  listing: Listing | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [submitted, setSubmitted] = useState(false);

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) setSubmitted(false);
    onOpenChange(nextOpen);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="enquiry-dialog">
        <DialogHeader>
          <span className="enquiry-kicker">Marketplace enquiry · demo only</span>
          <DialogTitle>{submitted ? "Enquiry preview complete" : `Ask about ${listing?.commodity ?? "this listing"}`}</DialogTitle>
          <DialogDescription>
            {listing?.supplierName} · {listing?.country}. This form is a frontend demonstration only.
          </DialogDescription>
        </DialogHeader>
        {submitted ? (
          <div className="enquiry-success" role="status">
            <span className="enquiry-success-mark"><ArrowRight size={18} /></span>
            <div><strong>Your demo enquiry is ready.</strong><p>No message was sent or saved. Live enquiries are not connected in this preview.</p></div>
          </div>
        ) : (
          <form className="enquiry-form" onSubmit={handleSubmit}>
            <label>Your name<Input name="name" autoComplete="name" required /></label>
            <label>Work email<Input name="email" type="email" autoComplete="email" required /></label>
            <label>What would you like to ask?<textarea name="message" rows={4} required placeholder="For example: Which product documents should I review?" /></label>
            <p className="enquiry-privacy"><LockKeyhole size={14} /> Your entries stay in this open page. Nothing is transmitted or stored.</p>
            <button type="submit" className="button-primary enquiry-submit">Preview enquiry <ArrowRight size={16} /></button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}