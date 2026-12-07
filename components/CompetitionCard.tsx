
import Link from "next/link";

export interface Competition {
  id: number;
  title: string;
  category: string;
  description: string;
  date: string;
  fee: string;
  status: string;
  color: string;
}

interface CompetitionCardProps {
  competition: Competition;
}

export default function CompetitionCard({
  competition,
}: CompetitionCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-white/10 bg-[#151e30] transition duration-300 hover:-translate-y-1 hover:border-indigo-400/50 hover:shadow-xl hover:shadow-indigo-950/30">

      {/* Competition Banner */}
      <div
        className="relative flex h-44 items-center justify-center overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${competition.color}, #151e30)`,
        }}
      >
        <div className="absolute inset-0 bg-black/10" />

        <span className="relative text-5xl font-black text-white/80">
          {competition.title.charAt(0)}
        </span>

        <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/25 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
          {competition.category}
        </span>
      </div>

      {/* Competition Information */}
      <div className="p-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="text-xs text-slate-400">
            {competition.date}
          </span>

          <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">
            {competition.status}
          </span>
        </div>

        <h3 className="mb-2 text-lg font-bold text-white transition group-hover:text-indigo-400">
          {competition.title}
        </h3>

        <p className="mb-5 min-h-10 text-sm leading-relaxed text-slate-400">
          {competition.description}
        </p>

        <div className="flex items-center justify-between border-t border-white/10 pt-4">
          <div>
            <p className="text-xs text-slate-500">Biaya pendaftaran</p>
            <p className="mt-1 font-bold text-indigo-400">
              {competition.fee}
            </p>
          </div>

          <Link
            href={`/competitions/${competition.id}`}
            className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
          >
            Detail
          </Link>
        </div>
      </div>
    </article>
  );
}
