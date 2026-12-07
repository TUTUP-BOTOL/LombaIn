
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";

const competitions = [
  {
    id: 1,
    title: "Web Design Competition",
    category: "Teknologi",
    description:
      "Tunjukkan kreativitasmu dalam merancang website modern dan inovatif. Kompetisi ini menjadi kesempatan untuk mengembangkan kemampuan desain, kreativitas, dan keterampilan dalam membangun website.",
    date: "20 Januari 2027",
    fee: "Rp50.000",
    color: "#4338ca",
    requirements: [
      "Terbuka untuk mahasiswa dan pelajar.",
      "Peserta wajib membuat karya website original.",
      "Karya tidak boleh mengandung unsur plagiarisme.",
      "Peserta wajib mengikuti seluruh ketentuan panitia.",
    ],
  },
  {
    id: 2,
    title: "Business Plan Competition",
    category: "Bisnis",
    description:
      "Kembangkan ide bisnis kreatif menjadi solusi masa depan melalui perencanaan bisnis yang inovatif dan memiliki potensi untuk dikembangkan.",
    date: "25 Januari 2027",
    fee: "Rp35.000",
    color: "#0f766e",
    requirements: [
      "Terbuka untuk mahasiswa dan pelajar.",
      "Ide bisnis harus original.",
      "Proposal bisnis wajib dikumpulkan sesuai ketentuan.",
      "Peserta wajib mengikuti seluruh ketentuan panitia.",
    ],
  },
  {
    id: 3,
    title: "UI/UX Design Challenge",
    category: "Teknologi",
    description:
      "Buat pengalaman digital yang menarik, inovatif, dan mudah digunakan melalui rancangan antarmuka serta pengalaman pengguna.",
    date: "10 Februari 2027",
    fee: "Gratis",
    color: "#7e22ce",
    requirements: [
      "Terbuka untuk mahasiswa dan pelajar.",
      "Desain harus merupakan karya original.",
      "Peserta wajib mengumpulkan hasil desain.",
      "Peserta wajib mengikuti ketentuan panitia.",
    ],
  },
  {
    id: 4,
    title: "National Essay Competition",
    category: "Akademik",
    description:
      "Sampaikan gagasan dan pemikiran kritismu melalui tulisan yang kreatif, informatif, dan bermanfaat.",
    date: "15 Februari 2027",
    fee: "Rp25.000",
    color: "#b45309",
    requirements: [
      "Terbuka untuk mahasiswa dan pelajar.",
      "Tulisan harus original.",
      "Naskah mengikuti format yang ditentukan panitia.",
      "Peserta wajib mengikuti ketentuan panitia.",
    ],
  },
  {
    id: 5,
    title: "Photography Competition",
    category: "Seni",
    description:
      "Abadikan cerita, kreativitas, dan keindahan melalui karya fotografi yang menarik dan memiliki pesan.",
    date: "20 Februari 2027",
    fee: "Rp20.000",
    color: "#be185d",
    requirements: [
      "Terbuka untuk mahasiswa dan pelajar.",
      "Foto merupakan karya original.",
      "Peserta wajib mengumpulkan karya sesuai ketentuan.",
      "Peserta wajib mengikuti ketentuan panitia.",
    ],
  },
  {
    id: 6,
    title: "Innovation Challenge",
    category: "Teknologi",
    description:
      "Ciptakan inovasi teknologi yang kreatif dan bermanfaat untuk memberikan solusi terhadap permasalahan masyarakat.",
    date: "28 Februari 2027",
    fee: "Gratis",
    color: "#0369a1",
    requirements: [
      "Terbuka untuk mahasiswa dan pelajar.",
      "Inovasi harus memiliki unsur kebaruan.",
      "Peserta wajib menjelaskan konsep inovasi.",
      "Peserta wajib mengikuti ketentuan panitia.",
    ],
  },
];

type Props = {
  params: Promise<{ id: string }>;
};

export default async function CompetitionDetailPage({
  params,
}: Props) {
  const { id } = await params;

  const competition = competitions.find(
    (item) => item.id === Number(id)
  );

  if (!competition) {
    notFound();
  }

  // Memeriksa cookie login
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  // Tujuan setelah pengguna menekan tombol daftar
  const registerUrl = `/register?competitionId=${competition.id}`;

  // Jika belum login, arahkan ke halaman login
  const registerLink = token
    ? registerUrl
    : `/login?redirect=${encodeURIComponent(registerUrl)}`;

  return (
    <main className="min-h-screen bg-[#0b1120] text-white">

      <Navbar />

      <section className="px-5 py-12 lg:px-8 lg:py-16">

        <div className="mx-auto max-w-7xl">

          {/* TOMBOL KEMBALI */}
          <Link
            href="/competitions"
            className="mb-8 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-300 transition hover:border-indigo-500 hover:bg-indigo-500/10 hover:text-white"
          >
            ← Kembali ke Kompetisi
          </Link>

          {/* BANNER */}
          <div
            className="relative flex min-h-64 items-center justify-center overflow-hidden rounded-3xl p-8 md:min-h-80"
            style={{
              background: `linear-gradient(135deg, ${competition.color}, #151e30)`,
            }}
          >
            <div className="absolute inset-0 bg-black/10" />

            <div className="relative text-center">
              <span className="rounded-full border border-white/20 bg-black/20 px-4 py-2 text-sm backdrop-blur">
                {competition.category}
              </span>

              <h1 className="mt-6 text-3xl font-extrabold md:text-5xl">
                {competition.title}
              </h1>

              <p className="mt-4 text-sm text-white/80">
                DAFTARINHUB COMPETITION
              </p>
            </div>
          </div>

          {/* DETAIL CONTENT */}
          <div className="mt-10 grid gap-8 lg:grid-cols-3">

            {/* INFORMASI UTAMA */}
            <div className="space-y-8 lg:col-span-2">

              <div className="rounded-2xl border border-white/10 bg-[#151e30] p-6 md:p-8">

                <h2 className="text-2xl font-bold">
                  Tentang Kompetisi
                </h2>

                <p className="mt-5 text-sm leading-8 text-slate-400 md:text-base">
                  {competition.description}
                </p>

              </div>

              {/* PERSYARATAN */}
              <div className="rounded-2xl border border-white/10 bg-[#151e30] p-6 md:p-8">

                <h2 className="text-2xl font-bold">
                  Persyaratan Peserta
                </h2>

                <ul className="mt-6 space-y-4">

                  {competition.requirements.map(
                    (requirement, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-sm leading-relaxed text-slate-400"
                      >
                        <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-xs font-bold text-indigo-400">
                          {index + 1}
                        </span>

                        {requirement}
                      </li>
                    )
                  )}

                </ul>

              </div>

            </div>

            {/* SIDEBAR INFORMASI */}
            <aside className="h-fit rounded-2xl border border-white/10 bg-[#151e30] p-6">

              <h2 className="text-xl font-bold">
                Informasi Kompetisi
              </h2>

              <div className="mt-6 space-y-6">

                <div>
                  <p className="text-sm text-slate-500">
                    Kategori
                  </p>
                  <p className="mt-1 font-semibold text-white">
                    {competition.category}
                  </p>
                </div>

                <div className="border-t border-white/10 pt-5">
                  <p className="text-sm text-slate-500">
                    Tanggal Pelaksanaan
                  </p>
                  <p className="mt-1 font-semibold text-white">
                    {competition.date}
                  </p>
                </div>

                <div className="border-t border-white/10 pt-5">
                  <p className="text-sm text-slate-500">
                    Biaya Pendaftaran
                  </p>
                  <p className="mt-1 text-2xl font-bold text-indigo-400">
                    {competition.fee}
                  </p>
                </div>

                <div className="border-t border-white/10 pt-5">
                  <p className="text-sm text-slate-500">
                    Status Pendaftaran
                  </p>
                  <p className="mt-2 inline-flex rounded-full bg-green-500/10 px-3 py-1.5 text-xs font-semibold text-green-400">
                    ● Pendaftaran Dibuka
                  </p>
                </div>

              </div>

              {/* TOMBOL DAFTAR */}
              <Link
                href={registerLink}
                className="mt-8 block rounded-xl bg-indigo-600 px-5 py-4 text-center text-sm font-bold text-white transition hover:bg-indigo-500"
              >
                Daftar Sekarang →
              </Link>

              <p className="mt-4 text-center text-xs leading-relaxed text-slate-500">
                {token
                  ? "Kamu sudah login dan dapat melanjutkan pendaftaran."
                  : "Silakan masuk terlebih dahulu untuk mendaftar kompetisi."}
              </p>

            </aside>

          </div>

        </div>

      </section>

      <Footer />

    </main>
  );
}
