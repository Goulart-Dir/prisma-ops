type KpiCardProps = {
  titulo: string;
  valor: number | string;
  descricao: string;
};

export function KpiCard({ titulo, valor, descricao }: KpiCardProps) {
  return (
    <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800">
      <p className="text-zinc-400 text-sm uppercase tracking-wide">
        {titulo}
      </p>

      <p className="text-5xl font-bold mt-3">
        {valor}
      </p>

      <p className="text-zinc-500 text-sm mt-3">
        {descricao}
      </p>
    </div>
  );
}