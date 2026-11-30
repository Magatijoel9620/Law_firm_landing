"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import Contact from "@/components/sections/contact";
import ConsultationRequest from "@/components/sections/consultation-request";

type ServiceConsultationModalProps = {
  children: React.ReactNode;
  className: string;
  formType?: "contact" | "consultation";
  serviceTitle?: string;
  initialMessage?: string;
};

export default function ServiceConsultationModal({
  children,
  className,
  formType = "contact",
  serviceTitle,
  initialMessage,
}: ServiceConsultationModalProps) {
  const formInitialMessage =
    initialMessage ??
    (serviceTitle ? `I would like to discuss ${serviceTitle}.` : "");

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button type="button" className={className}>
          {children}
        </button>
      </DialogTrigger>
      <DialogContent
        className="top-[calc(50%+2.5rem)] max-h-[70dvh] w-[calc(100%-1.25rem)] max-w-xl overflow-hidden rounded-3xl p-0 sm:w-[calc(100%-2rem)] sm:rounded-3xl"
        aria-describedby="service-consultation-description"
      >
        <DialogTitle className="sr-only">
          {formType === "consultation"
            ? "Request a consultation"
            : "Make an enquiry"}
        </DialogTitle>
        <DialogDescription
          id="service-consultation-description"
          className="sr-only"
        >
          {formType === "consultation"
            ? `Request a consultation about ${serviceTitle}.`
            : serviceTitle
              ? `Contact Kanyi J. & Company Advocates about ${serviceTitle}.`
              : "Contact Kanyi J. & Company Advocates to make an enquiry."}
        </DialogDescription>
        {formType === "consultation" ? (
          <ConsultationRequest inModal initialService={serviceTitle} />
        ) : (
          <Contact inModal initialMessage={formInitialMessage} />
        )}
      </DialogContent>
    </Dialog>
  );
}
