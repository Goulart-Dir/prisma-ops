type Etapa = {
  nome: string;
  status: string;
};

type CronogramaOperacionalProps = {
  obra: string;
  centroCusto: string;
  progresso: number;
  etapas: Etapa[];
};

function statusClasse(status: string) {
  if (status === "concluida") return "bg-green-500 text-black";
  if (status === "em_andamento") return "bg-yellow-400 text-black";
  return "bg-zinc-800 text-zinc-400";
}

export function CronogramaOperacional({
  obra,
  centroCusto,
  progresso,
  etapas,
}: CronogramaOperacionalProps) {
  return (
    <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800">
      <div className="flex justify-between items-start mb-5">
        <div>
          <h3 className="text-xl font-semibold">{obra}</h3>
          <p className="text-sm text-zinc-500">{centroCusto}</p>
        </div>

        <p className="text-sm text-zinc-400">{progresso}% concluído</p>
      </div>

      <div className="h-3 bg-zinc-800 rounded-full overflow-hidden mb-6">
        <div
          className="h-full bg-white rounded-full"
          style={{ width: `${progresso}%` }}
        />
      </div>

      <div className="grid grid-cols-3 gap-3">
        {etapas.map((etapa) => (
          <button
            key={etapa.nome}
            className={`rounded-xl p-3 text-sm font-medium text-left ${statusClasse(
              etapa.status
            )}`}
          >
            {etapa.nome}
          </button>
        ))}
      </div>
    </div>
  );
}