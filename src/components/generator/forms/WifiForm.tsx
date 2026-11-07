import React from "react";
import type { WifiData, WifiSecurity } from "@/lib/qr/payloads";
import { Field } from "@/components/ui/Field";
import { Segmented } from "@/components/ui/Segmented";

export interface WifiFormProps {
  data: WifiData;
  onChange: (data: WifiData) => void;
  errors?: Partial<Record<string, string>>;
}

export const WifiForm: React.FC<WifiFormProps> = ({ data, onChange, errors }) => {
  return (
    <div className="flex flex-col gap-4">
      <Field
        label="Network Name (SSID)"
        required
        placeholder="MyHomeWifi or CafeGuest"
        value={data.ssid}
        onChange={(e) => onChange({ ...data, ssid: e.target.value })}
        errorText={errors?.ssid}
        helperText="SSIDs are case-sensitive. Match your router name exactly."
      />

      <Segmented<WifiSecurity>
        label="Security Encryption"
        value={data.security}
        onChange={(security) => onChange({ ...data, security })}
        options={[
          { value: "WPA", label: "WPA / WPA2 / WPA3 (Standard)" },
          { value: "WEP", label: "WEP (Legacy)" },
          { value: "nopass", label: "No Password (Open)" },
        ]}
      />

      {data.security !== "nopass" && (
        <Field
          label="Wi-Fi Password"
          type="text"
          required
          placeholder="Enter router Wi-Fi password"
          value={data.password}
          onChange={(e) => onChange({ ...data, password: e.target.value })}
          errorText={errors?.password}
          helperText="100% private: password is encoded directly in your browser and never uploaded."
        />
      )}

      <label className="flex items-center gap-2.5 text-sm text-neutral-700 dark:text-neutral-300 cursor-pointer select-none">
        <input
          type="checkbox"
          checked={data.hidden}
          onChange={(e) => onChange({ ...data, hidden: e.target.checked })}
          className="w-4 h-4 rounded border-neutral-300 dark:border-neutral-700 accent-[#141414] dark:accent-[#f7f7f6] cursor-pointer"
        />
        <span>Hidden Network (SSID is not broadcasting)</span>
      </label>
    </div>
  );
};
