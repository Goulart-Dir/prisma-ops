type HeaderProps = {
  titulo: string;
  subtitulo?: string;
};

export function Header({ titulo, subtitulo }: HeaderProps) {
  return (
    <header className="flex items-center justify-between mb-8">
      <div>
        <p className="text-zinc-500 text-sm">
          {subtitulo}
        </p>

        <h2 className="text-3xl font-bold mt-1">
          {titulo}
        </h2>
      </div>

      <button className="bg-white text-black px-5 py-3 rounded-xl font-semibold hover:bg-zinc-200 transition">
        Nova OS
      </button>
    </header>
  );
}