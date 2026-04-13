"use client";

import { useState } from "react";
import WhatsAppFrame, {
  Bubble,
  QuickReplies,
} from "@/components/WhatsAppFrame";
import { REGIONS } from "@/data/mock";

type Step =
  | "start"
  | "askWhat"
  | "askPrice"
  | "askVolume"
  | "askRegion"
  | "askDays"
  | "preview"
  | "done";

export default function Screen1() {
  const [step, setStep] = useState<Step>("start");
  const [data, setData] = useState({
    product: "",
    price: "",
    volume: "",
    region: "",
    days: "",
  });

  const send = (key: keyof typeof data, value: string, next: Step) => {
    setData((d) => ({ ...d, [key]: value }));
    setStep(next);
  };

  return (
    <WhatsAppFrame contactName="AgroBot" status="բոտ • անմիջապես պատասխանում է">
      {step === "start" && (
        <>
          <Bubble from="bot" time="14:30">
            Բարև ձեզ: Ես կօգնեմ ձեզ տեղադրել հայտարարությունը: Ուղարկեք ապրանքի
            նկարը:
          </Bubble>
          <QuickReplies
            options={["📷 Ուղարկել լոլիկի նկարը"]}
            onPick={() => setStep("askWhat")}
          />
        </>
      )}

      {step !== "start" && (
        <>
          <Bubble from="bot" time="14:30">
            Բարև ձեզ: Ես կօգնեմ ձեզ տեղադրել հայտարարությունը: Ուղարկեք ապրանքի
            նկարը:
          </Bubble>
          <Bubble from="user" time="14:31">
            <div className="mb-1 flex h-40 w-52 items-center justify-center rounded-md bg-red-100 text-6xl">
              🍅
            </div>
            նկար.jpg
          </Bubble>
          <Bubble from="bot" time="14:31">
            Հիանալի նկար է: Ի՞նչ եք վաճառում:
          </Bubble>
        </>
      )}

      {step === "askWhat" && (
        <QuickReplies
          options={["Լոլիկ"]}
          onPick={(v) => send("product", v, "askPrice")}
        />
      )}

      {["askPrice", "askVolume", "askRegion", "askDays", "preview", "done"].includes(
        step,
      ) && (
        <>
          <Bubble from="user" time="14:32">
            {data.product}
          </Bubble>
          <Bubble from="bot" time="14:32">
            Ի՞նչ գին է: Նշեք գումարը և միավորը (կգ, դույլ, պարկ):
          </Bubble>
        </>
      )}

      {step === "askPrice" && (
        <QuickReplies
          options={["500 դրամ/կգ"]}
          onPick={(v) => send("price", v, "askVolume")}
        />
      )}

      {["askVolume", "askRegion", "askDays", "preview", "done"].includes(step) && (
        <>
          <Bubble from="user" time="14:33">
            {data.price}
          </Bubble>
          <Bubble from="bot" time="14:33">
            Ի՞նչ ծավալ է:
          </Bubble>
        </>
      )}

      {step === "askVolume" && (
        <QuickReplies
          options={["200 կգ"]}
          onPick={(v) => send("volume", v, "askRegion")}
        />
      )}

      {["askRegion", "askDays", "preview", "done"].includes(step) && (
        <>
          <Bubble from="user" time="14:34">
            {data.volume}
          </Bubble>
          <Bubble from="bot" time="14:34">
            Ընտրեք մարզը՝
          </Bubble>
        </>
      )}

      {step === "askRegion" && (
        <QuickReplies
          options={REGIONS}
          onPick={(v) => send("region", v, "askDays")}
        />
      )}

      {["askDays", "preview", "done"].includes(step) && (
        <>
          <Bubble from="user" time="14:35">
            {data.region}
          </Bubble>
          <Bubble from="bot" time="14:35">
            Քանի՞ օրով տեղադրել:
          </Bubble>
        </>
      )}

      {step === "askDays" && (
        <QuickReplies
          options={["1 օր", "3 օր", "7 օր"]}
          onPick={(v) => send("days", v, "preview")}
        />
      )}

      {["preview", "done"].includes(step) && (
        <>
          <Bubble from="user" time="14:36">
            {data.days}
          </Bubble>
          <Bubble from="bot" time="14:36">
            Ստուգեք հայտարարությունը՝
            {"\n\n"}
            🍅 {data.product}
            {"\n"}💰 {data.price}
            {"\n"}📦 {data.volume}
            {"\n"}📍 {data.region} մարզ
            {"\n"}⏱ {data.days}
            {"\n\n"}Ամեն ինչ ճի՞շտ է:
          </Bubble>
        </>
      )}

      {step === "preview" && (
        <QuickReplies
          options={["Այո", "Փոխել"]}
          onPick={(v) => {
            if (v === "Այո") setStep("done");
            else setStep("start");
          }}
        />
      )}

      {step === "done" && (
        <>
          <Bubble from="user" time="14:37">
            Այո
          </Bubble>
          <Bubble from="bot" time="14:37">
            Շնորհակալություն: Հայտարարությունն ուղարկվել է ստուգման: Մենք
            կտեղեկացնենք, երբ այն հայտնվի կայքում: ✅
          </Bubble>
        </>
      )}
    </WhatsAppFrame>
  );
}
