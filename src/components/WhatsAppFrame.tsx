import Link from "next/link";

export default function WhatsAppFrame({
  contactName,
  status = "առցանց",
  children,
}: {
  contactName: string;
  status?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col bg-whatsapp-bg">
      <header className="flex items-center gap-3 bg-whatsapp-header px-4 py-3 text-white">
        <Link href="/" className="text-xl leading-none">
          ←
        </Link>
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-lg">
          🤖
        </div>
        <div className="flex-1">
          <div className="font-semibold">{contactName}</div>
          <div className="text-xs text-white/80">{status}</div>
        </div>
      </header>
      <div
        className="flex-1 overflow-y-auto px-3 py-4"
        style={{
          backgroundImage:
            "radial-gradient(circle at 25% 15%, rgba(255,255,255,0.35) 0, transparent 50%), radial-gradient(circle at 75% 75%, rgba(255,255,255,0.2) 0, transparent 50%)",
        }}
      >
        <div className="space-y-2">{children}</div>
      </div>
    </div>
  );
}

export function Bubble({
  from,
  children,
  time = "14:32",
}: {
  from: "bot" | "user";
  children: React.ReactNode;
  time?: string;
}) {
  const isUser = from === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] rounded-lg px-3 py-2 text-sm shadow-sm ${
          isUser ? "bg-whatsapp-out" : "bg-whatsapp-in"
        }`}
      >
        <div className="whitespace-pre-wrap text-gray-900">{children}</div>
        <div className="mt-1 text-right text-[10px] text-gray-500">
          {time} {isUser && "✓✓"}
        </div>
      </div>
    </div>
  );
}

export function QuickReplies({
  options,
  onPick,
}: {
  options: string[];
  onPick: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap justify-end gap-2 pt-1">
      {options.map((o) => (
        <button
          key={o}
          onClick={() => onPick(o)}
          className="rounded-full border border-whatsapp-accent bg-white px-3 py-1 text-xs font-medium text-whatsapp-header shadow-sm transition hover:bg-whatsapp-accent hover:text-white"
        >
          {o}
        </button>
      ))}
    </div>
  );
}
