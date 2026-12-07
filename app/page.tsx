
"use client";

import { useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CompetitionCard, {
  type Competition,
} from "@/components/CompetitionCard";

// Data kompetisi sementara
const competitions: Competition[] = [
  {
    id: 1,
    title: "Web Design Competition",
    category: "Teknologi",
    description: "Tunjukkan kreativitasmu dalam merancang website modern dan inovatif.",
    date: "20 Januari 2027",
    fee: "Rp50.000",
    status: "Pendaftaran Dibuka",
    color: "#4338ca",
  },
  {
    id: 2,
    title: "Business Plan Competition",
    category: "Bisnis",
    description: "Kembangkan ide bisnis kreatif menjadi solusi masa depan.",
    date: "25 Januari 2027",
    fee: "Rp35.000",
    status: "Pendaftaran Dibuka",
    color: "#0f766e",
  },
  {
    id: 3,
    title: "UI/UX Design Challenge",
    category: "Teknologi",
    description: "Buat pengalaman digital yang menarik dan mudah digunakan.",
    date: "10 Februari 2027",
    fee: "Gratis",
    status: "Pendaftaran Dibuka",
    color: "#7e22ce",
  },
  {
    id: 4,
    title: "National Essay Competition",
    category: "Akademik",
    description: "Sampaikan gagasan dan pemikiran kritismu melalui tulisan.",
    date: "15 Februari 2027",
    fee: "Rp25.000",
    status: "Pendaftaran Dibuka",
    color: "#b45309",
  },
  {
    id: 5,
    title: "Photography Competition",
    category: "Seni",
    description: "Abadikan cerita dan kreativitas melalui karya fotografi.",
    date: "20 Februari 2027",
    fee: "Rp20.000",
    status: "Pendaftaran Dibuka",
    color: "#be185d",
  },
  {
    id: 6,
    title: "Innovation Challenge",
    category: "Teknologi",
    description: "Ciptakan inovasi teknologi yang bermanfaat bagi masyarakat.",
    date: "28 Februari 2027",
    fee: "Gratis",
    status: "Pendaftaran Dibuka",
    color: "#0369a1",
  },
];

const categories = [
  "Semua",
  "Teknologi",
  "Bisnis",
  "Akademik",
  "Seni",
];

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");

  // Filter kompetisi berdasarkan pencarian dan kategori
  const filteredCompetitions = useMemo(() => {
    return competitions.filter((competition) => {
      const matchesSearch =
        competition.title.toLowerCase().includes(search.toLowerCase()) ||
        competition.description.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === "Semua" ||
        competition.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  return (
    <main className="min-h-screen bg-[#0b1120] text-white">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-indigo-600/20 blur-[120px]" />
        <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-purple-600/15 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-5 py-24 text-center md:py-32 lg:px-8">

          <span className="inline-flex rounded-full border border-indigo-400/30 bg-indigo-500/10 px-4 py-2 text-xs font-semibold tracking-wide text-indigo-300">
            PLATFORM INFORMASI KOMPETISI
          </span>

          <h1 className="mx-auto mt-7 max-w-4xl text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            Temukan Kompetisi,
            <br />
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Raih Prestasimu.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-slate-400 md:text-base">
            Jelajahi berbagai kompetisi menarik dari berbagai bidang.
            Temukan peluang, kembangkan kemampuan, dan tunjukkan
            potensi terbaikmu bersama DaftarINhub.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <a
              href="#kompetisi"
              className="rounded-xl bg-indigo-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-950/40 transition hover:bg-indigo-500"
            >
              Jelajahi Kompetisi →
            </a>

            <a
              href="/competitions"
              className="rounded-xl border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Lihat Semua
            </a>
          </div>

          {/* STATISTIK */}
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-3 gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-lg">
              <h3 className="text-2xl font-bold text-indigo-400">50+</h3>
              <p className="mt-1 text-xs text-slate-400">Kompetisi</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-lg">
              <h3 className="text-2xl font-bold text-indigo-400">20+</h3>
              <p className="mt-1 text-xs text-slate-400">Kategori</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-lg">
              <h3 className="text-2xl font-bold text-indigo-400">100+</h3>
              <p className="mt-1 text-xs text-slate-400">Peluang</p>
            </div>
          </div>
        </div>
      </section>

      {/* COMPETITION SECTION */}
      <section id="kompetisi" className="mx-auto max-w-7xl px-5 py-16 lg:px-8">

        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold text-indigo-400">
              TEMUKAN PELUANGMU
            </p>

            <h2 className="mt-2 text-3xl font-bold text-white">
              Jelajahi Kompetisi
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              Pilih kompetisi yang sesuai dengan minat dan kemampuanmu.
            </p>
          </div>

          <a
            href="/competitions"
            className="text-sm font-semibold text-indigo-400 transition hover:text-indigo-300"
          >
            Lihat semua kompetisi →
          </a>
        </div>

        {/* SEARCH */}
        <div className="mt-9">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari kompetisi yang kamu inginkan..."
            aria-label="Cari kompetisi"
            className="w-full rounded-xl border border-white/10 bg-[#151e30] px-5 py-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        {/* CATEGORY FILTER */}
        <div className="mt-6 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full border px-5 py-2.5 text-sm font-medium transition ${
                selectedCategory === category
                  ? "border-indigo-500 bg-indigo-600 text-white"
                  : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-indigo-400/50 hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* COMPETITION CARDS */}
        <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCompetitions.length > 0 ? (
            filteredCompetitions.map((competition) => (
              <CompetitionCard
                key={competition.id}
                competition={competition}
              />
            ))
          ) : (
            <div className="col-span-full rounded-2xl border border-white/10 bg-[#151e30] px-5 py-16 text-center">
              <h3 className="text-lg font-semibold text-white">
                Kompetisi tidak ditemukan
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                Coba gunakan kata kunci atau kategori lainnya.
              </p>
            </div>
          )}
        </div>

        <p className="mt-6 text-sm text-slate-500">
          Menampilkan {filteredCompetitions.length} kompetisi.
        </p>
      </section>

      <Footer />
    </main>
  );
}
