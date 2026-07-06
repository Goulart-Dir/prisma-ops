
import { dashboardKPIs } from "@/data/dashboard";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { Sidebar } from "../components/layout/Sidebar";



const obras = [
  {
    nome: "Loja Modular Campinas",
    centro: "CC-2025-001",
    progresso: 45,
    supervisor: "Wesley",
    status: "Em execução",
  },
  {
    nome: "Container Escritório SP",
    centro: "CC-2025-002",
    progresso: 80,
    supervisor: "Wesley",
    status: "Finalização",
  },
];

const osCriticas = [
  { codigo: "OS-1048", etapa: "SIP externo", obra: "Loja Modular Campinas", prazo: "Hoje", status: "Em execução" },
  { codigo: "OS-1052", etapa: "Piso cimentício", obra: "Loja Modular Campinas", prazo: "Atrasada", status: "Atrasada" },
  { codigo: "OS-1057", etapa: "Inspeção final", obra: "Container Escritório SP", prazo: "Amanhã", status: "Inspeção" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white flex">
      <Sidebar />

      <section className="flex-1 p-8">
        <div className="flex justify-between items-start mb-8">
          <div>
            <p className="text-zinc-500 text-sm mb-2">Centro de comando</p>
            <h2 className="text-3xl font-bold">Dashboard Operacional</h2>
          </div>

          <button className="bg-white text-black px-5 py-3 rounded-xl font-semibold">
            Nova OS
          </button>
        </div>

        <div className="grid grid-cols-4 gap-4 mb-8">
          {dashboardKPIs.map((kpi) => (
  <KpiCard
    key={kpi.titulo}
    titulo={kpi.titulo}
    valor={kpi.valor}
    descricao={kpi.descricao}
  />
))}
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 bg-zinc-900 rounded-2xl p-6 border border-zinc-800">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold">Cronograma Operacional</h3>
              <button className="text-sm text-zinc-400 hover:text-white">
                Editar cronograma
              </button>
            </div>

            {obras.map((obra) => (
              <div key={obra.nome} className="mb-6 last:mb-0">
                <div className="flex justify-between mb-2">
                  <div>
                    <p className="font-semibold">{obra.nome}</p>
                    <p className="text-sm text-zinc-500">{obra.centro}</p>
                  </div>
                  <p className="text-sm text-zinc-400">{obra.progresso}%</p>
                </div>

                <div className="h-3 bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-white rounded-full"
                    style={{ width: `${obra.progresso}%` }}
                  />
                </div>

                <div className="grid grid-cols-5 gap-2 mt-4 text-xs text-zinc-400">
                  {["Compra", "Estrutura", "Piso", "SIP", "Inspeção"].map((etapa, index) => (
                    <div
                      key={etapa}
                      className={`rounded-lg p-2 text-center ${
                        index < Math.ceil(obra.progresso / 20)
                          ? "bg-zinc-700 text-white"
                          : "bg-zinc-800"
                      }`}
                    >
                      {etapa}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800">
            <h3 className="text-xl font-semibold mb-6">OS Críticas</h3>

            <div className="space-y-4">
              {osCriticas.map((os) => (
                <div key={os.codigo} className="bg-zinc-950 rounded-xl p-4 border border-zinc-800">
                  <div className="flex justify-between mb-2">
                    <p className="font-semibold">{os.codigo}</p>
                    <span className="text-xs text-orange-400">{os.prazo}</span>
                  </div>

                  <p className="text-sm text-zinc-300">{os.etapa}</p>
                  <p className="text-xs text-zinc-500 mt-1">{os.obra}</p>

                  <button className="mt-4 w-full bg-zinc-800 hover:bg-zinc-700 rounded-lg py-2 text-sm">
                    Ver OS
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800">
          <div className="flex justify-between items-center p-5">
            <h3 className="text-xl font-semibold">Obras Ativas</h3>
            <button className="bg-white text-black px-4 py-2 rounded-xl font-medium">
              Nova Obra
            </button>
          </div>

          <table className="w-full">
            <thead className="bg-zinc-800">
              <tr>
                <th className="text-left p-4">Obra</th>
                <th className="text-left p-4">Centro de Custo</th>
                <th className="text-left p-4">Progresso</th>
                <th className="text-left p-4">Supervisor</th>
                <th className="text-left p-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {obras.map((obra) => (
                <tr key={obra.nome} className="border-t border-zinc-800">
                  <td className="p-4">{obra.nome}</td>
                  <td className="p-4">{obra.centro}</td>
                  <td className="p-4">{obra.progresso}%</td>
                  <td className="p-4">{obra.supervisor}</td>
                  <td className="p-4 text-blue-400">{obra.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}