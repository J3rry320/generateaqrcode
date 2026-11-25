"use client";

import React from "react";
import type { QrType } from "@/content/types";
import type { AllPayloadData } from "@/lib/qr/payloads";
import { UrlForm } from "./forms/UrlForm";
import { TextForm } from "./forms/TextForm";
import { EmailForm } from "./forms/EmailForm";
import { PhoneForm } from "./forms/PhoneForm";
import { SmsForm } from "./forms/SmsForm";
import { WifiForm } from "./forms/WifiForm";
import { VCardForm } from "./forms/VCardForm";
import { WhatsAppForm } from "./forms/WhatsAppForm";
import { EventForm } from "./forms/EventForm";

export interface TypeFormProps {
  currentType: QrType;
  formData: AllPayloadData;
  onChange: (patch: Partial<AllPayloadData>) => void;
  errors?: Partial<Record<string, string>>;
}

export const TypeForm: React.FC<TypeFormProps> = ({
  currentType,
  formData,
  onChange,
  errors,
}) => {
  switch (currentType) {
    case "url":
      return (
        <UrlForm
          data={formData.url}
          onChange={(url) => onChange({ url })}
          errors={errors}
        />
      );
    case "text":
      return (
        <TextForm
          data={formData.text}
          onChange={(text) => onChange({ text })}
          errors={errors}
        />
      );
    case "email":
      return (
        <EmailForm
          data={formData.email}
          onChange={(email) => onChange({ email })}
          errors={errors}
        />
      );
    case "phone":
      return (
        <PhoneForm
          data={formData.phone}
          onChange={(phone) => onChange({ phone })}
          errors={errors}
        />
      );
    case "sms":
      return (
        <SmsForm
          data={formData.sms}
          onChange={(sms) => onChange({ sms })}
          errors={errors}
        />
      );
    case "wifi":
      return (
        <WifiForm
          data={formData.wifi}
          onChange={(wifi) => onChange({ wifi })}
          errors={errors}
        />
      );
    case "vcard":
      return (
        <VCardForm
          data={formData.vcard}
          onChange={(vcard) => onChange({ vcard })}
          errors={errors}
        />
      );
    case "whatsapp":
      return (
        <WhatsAppForm
          data={formData.whatsapp}
          onChange={(whatsapp) => onChange({ whatsapp })}
          errors={errors}
        />
      );
    case "event":
      return (
        <EventForm
          data={formData.event}
          onChange={(event) => onChange({ event })}
          errors={errors}
        />
      );
    default:
      return null;
  }
};
