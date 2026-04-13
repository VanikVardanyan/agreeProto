import Link from "next/link";

const screens = [
  {
    href: "/screen1",
    title: "Էկրան 1 — Երկխոսություն բոտի հետ",
    desc: "Ֆերմերը հայտարարություն է հրապարակում մեսենջերի չաթի միջոցով",
  },
  {
    href: "/screen2",
    title: "Էկրան 2 — Ծանուցումներ բոտից",
    desc: "Հաստատում և ժամկետի լրանալու հիշեցում",
  },
  {
    href: "/screen3",
    title: "Էկրան 3 — Հայտարարությունների ցանկ",
    desc: "Կատալոգ գնորդների համար՝ մարզերով զտիչով",
  },
  {
    href: "/screen4",
    title: "Էկրան 4 — Հայտարարության քարտ",
    desc: "Ապրանքի մանրամասն էջ՝ հեռախոսահամարը ցուցադրելու կոճակով",
  },
  {
    href: "/screen4?phone=1",
    title: "Էկրան 5 — «Ցույց տալ համարը» պատուհան",
    desc: "Բացվում է Էկրան 4-ից",
  },
  {
    href: "/screen6",
    title: "Էկրան 6 — Ֆերմերի պրոֆիլ",
    desc: "Վարկանիշ, ակտիվ հայտարարություններ, կարծիքներ",
  },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-900">AgreeProto</h1>
      <p className="mt-2 text-gray-600">
        Ֆերմերային հայտարարությունների մարքեթփլեյսի նախատիպ: Ընտրեք էկրան:
      </p>

      <ul className="mt-8 space-y-3">
        {screens.map((s) => (
          <li key={s.href}>
            <Link
              href={s.href}
              className="block rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:border-green-500 hover:shadow-md"
            >
              <div className="font-semibold text-gray-900">{s.title}</div>
              <div className="mt-1 text-sm text-gray-500">{s.desc}</div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
