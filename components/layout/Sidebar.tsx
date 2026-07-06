import Image from "next/image";

const menu = [
  "Dashboard",
  "Cronograma",
  "Ordens de Serviço",
  "Obras",
  "Materiais",
  "Equipes",
  "Qualidade",
  "Analytics",
];

export function Sidebar() {
  return (
    <aside className="w-72 bg-zinc-900 border-r border-zinc-800 p-6">
      <div className="flex flex-col items-center mb-10">
        <Image
          src="/logo-prisma.png"
          alt="Prisma"
          width={120}
          height={120}
        />

        <h1 className="mt-4 text-xl font-bold">Prisma OPS</h1>
        <p className="text-zinc-400 text-sm">Sistemas Modulares</p>
      </div>

      <nav className="space-y-2">
        {menu.map((item) => (
          <button
            key={item}
            className={`w-full text-left p-3 rounded-xl transition ${
              item === "Dashboard"
                ? "bg-white text-black font-semibold"
                : "hover:bg-zinc-800 text-zinc-300"
            }`}
          >
            {item}
          </button>
        ))}
      </nav>
    </aside>
  );
}