import { dashboardKPIs } from "../data/dashboard";
import { KpiCard } from "../components/dashboard/KpiCard";
import { Sidebar } from "../components/layout/Sidebar";
import { Header } from "../components/layout/Header";
import { cronograma } from "../data/cronograma";
import { CronogramaOperacional } from "../components/cronograma/CronogramaOperacional";
import { trackDynamicHoleInStaticShell } from "next/dist/server/app-render/dynamic-rendering";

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
  {
    codigo: "OS-1048",
    etapa: "SIP externo",
    obra: "Loja Modular Campinas",
    prazo: "Hoje",
  },
  {
    codigo: "OS-1052",
    etapa: "Piso cimentício",
    obra: "Loja Modular Campinas",
    prazo: "Atrasada",
  },
  {
    codigo: "OS-1057",
    etapa: "Inspeção final",
    obra: "Container Escritório SP",
    prazo: "Amanhã",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white flex">
      <Sidebar />

      <section className="flex-1 p-8">
        <Header titulo="Dashboard Operacional" subtitulo="Centro de comando" />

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
          <div className="col-span-2">
            {cronograma.map((item) => (
              <CronogramaOperacional
                key={item.id}
                obra={item.obra}
                centroCusto={item.centroCusto}
                progresso={item.progresso}
                etapas={item.etapas}
              />
            ))}
          </div>

          <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800">
            <h3 className="text-xl font-semibold mb-6">OS Críticas</h3>

            <div className="space-y-4">
              {osCriticas.map((os) => (
                <div
                  key={os.codigo}
                  className="bg-zinc-950 rounded-xl p-4 border border-zinc-800"
                >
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

