"use client";

import { useState } from "react";
import WhatsAppFrame, {
  Bubble,
  QuickReplies,
} from "@/components/WhatsAppFrame";

export default function Screen2() {
  const [extended, setExtended] = useState<null | "renew" | "remove">(null);

  return (
    <WhatsAppFrame contactName="AgroBot" status="բոտ">
      <div className="my-2 text-center text-[11px] text-gray-600">Այսօր</div>
      <Bubble from="bot" time="10:15">
        ✅ Ձեր «Լոլիկ» հայտարարությունը հաստատվել և հրապարակվել է:
        {"\n\n"}
        <span className="text-blue-600 underline">
          agreeproto.vercel.app/screen4
        </span>
      </Bubble>

      <div className="my-2 text-center text-[11px] text-gray-600">
        3 օր հետո
      </div>
      <Bubble from="bot" time="09:00">
        ⏱ Ձեր «Լոլիկ» հայտարարության ժամկետն այսօր լրանում է: Երկարացնե՞լ
        3 օրով:
      </Bubble>

      {extended === null && (
        <QuickReplies
          options={["Երկարացնել", "Հանել"]}
          onPick={(v) => setExtended(v === "Երկարացնել" ? "renew" : "remove")}
        />
      )}

      {extended === "renew" && (
        <>
          <Bubble from="user" time="09:02">
            Երկարացնել
          </Bubble>
          <Bubble from="bot" time="09:02">
            Պատրաստ է: Հայտարարությունը երկարացվել է 3 օրով: 👍
          </Bubble>
        </>
      )}

      {extended === "remove" && (
        <>
          <Bubble from="user" time="09:02">
            Հանել
          </Bubble>
          <Bubble from="bot" time="09:02">
            Հայտարարությունը հանվել է: Շնորհակալություն, որ մեզ հետ էիք:
          </Bubble>
        </>
      )}
    </WhatsAppFrame>
  );
}
