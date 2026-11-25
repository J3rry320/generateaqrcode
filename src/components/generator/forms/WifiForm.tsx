import React from "react";
import type { WifiData, WifiSecurity } from "@/lib/qr/payloads";
import { Field } from "@/components/ui/Field";
import { Segmented } from "@/components/ui/Segmented";
import { Checkbox } from "@/components/ui/Checkbox";

export interface WifiFormProps {
  data: WifiData;
  onChange: (data: WifiData) => void;
  errors?: Partial<Record<string, string>>;
}

export const WifiForm: React.FC<WifiFormProps> = ({ data, onChange, errors }) => {
  return (
    <div className="flex flex-col gap-3.5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Field
          label="Network Name (SSID)"
          placeholder="GuestWiFi"
          value={data.ssid}
          onChange={(e) => onChange({ ...data, ssid: e.target.value })}
          errorText={errors?.ssid}
        />

        {data.security !== "nopass" && (
          <Field
            label="Password"
            type="text"
            placeholder="Network password"
            value={data.password}
            onChange={(e) => onChange({ ...data, password: e.target.value })}
            errorText={errors?.password}
          />
        )}
      </div>

      <Segmented<WifiSecurity>
        label="Security"
        value={data.security}
        onChange={(security) => onChange({ ...data, security })}
        options={[
          { value: "WPA", label: "WPA / WPA2 / WPA3" },
          { value: "WEP", label: "WEP" },
          { value: "nopass", label: "None" },
        ]}
      />

      <Checkbox
        checked={data.hidden}
        onChange={(hidden) => onChange({ ...data, hidden })}
        label="Hidden network"
      />
    </div>
  );
};
