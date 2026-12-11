
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import Navbar from "@/components/Navbar";

import {
  events,
  formatDate,
  formatPrice,
  getRegistrationStatus,
} from "@/lib/events";

import {
  Search,
  SlidersHorizontal,
  CalendarDays,
  MapPin,
  ArrowUpRight,
  X,
  Trophy,
} from "lucide-react";

const categories = [
  "Semua",
  "Teknologi",
  "Desain",
  "Bisnis",
  "Akademik",
];

export default function KompetisiPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [selectedStatus, setSelectedStatus] = useState("Semua");

  // Filter data kompetisi
  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const keyword = search.toLowerCase();

      const matchSearch =
        event.title.toLowerCase().includes(keyword) ||
        event.category.toLowerCase().includes(keyword) ||
        event.organizer.toLowerCase().includes(keyword);

      const matchCategory =
        selectedCategory === "Semua" ||
        event.category === selectedCategory;

      const status = getRegistrationStatus(
        event.registrationOpen,
        event.registrationClose
      );

      const matchStatus =
        selectedStatus === "Semua" ||
        (selectedStatus === "Dibuka" &&
          status.color === "green") ||
        (selectedStatus === "Belum Dibuka" &&
          status.color === "blue") ||
        (selectedStatus === "Ditutup" &&
          status.color === "red");

      return matchSearch && matchCategory && matchStatus;
    });
  }, [search, selectedCategory, selectedStatus]);

  return (
    <main className="relative min-h-screen overflow-hidden px-4 pb-28 pt-4 md:px-8 md:pb-12">

      {/* Background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-slate-400/20 blur-[150px]" />
        <div className="absolute -right-40 top-40 h-[500px] w-[500px] rounded-full bg-indigo-400/10 blur-[150px]" />
        <div className="absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full bg-blue-300/10 blur-[150px]" />
      </div>

      {/* Navbar */}
      <Navbar />

      <div className="mx-auto mt-10 max-w-[1400px]">

        {/* Page Heading */}
        <section className="mb-8">
          <div className="mb-3 flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/10">
              <Trophy size={18} className="text-white" />
            </div>

            <span className="text-sm text-white/50">
              Explore / Kompetisi
            </span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-white md:text-5xl">
            Temukan Kompetisi
            <span className="text-white/50"> Terbaik</span>
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-7 text-white/60 md:text-base">
            Jelajahi berbagai kompetisi menarik, kembangkan
            kemampuanmu, dan raih kesempatan untuk berprestasi.
          </p>
        </section>

        {/* Search & Filter Panel */}
        <section className="glass-panel rounded-3xl p-4 md:p-6">

          {/* Search Input */}
          <div className="relative">
            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama kompetisi, kategori, atau penyelenggara..."
              className="h-12 w-full rounded-2xl border border-white/15 bg-white/10 pl-12 pr-12 text-sm text-white outline-none transition-all placeholder:text-white/40 focus:border-white/40 focus:bg-white/15 focus:ring-2 focus:ring-white/10"
            />

            {search && (
              <button
                onClick={() => setSearch("")}
                aria-label="Hapus pencarian"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 transition hover:text-white"
              >
                <X size={18} />
              </button>
            )}
          </div>

          {/* Category Filter */}
          <div className="mt-6">
            <div className="mb-3 flex items-center gap-2">
              <SlidersHorizontal size={16} className="text-white/60" />

              <span className="text-sm font-medium text-white">
                Kategori Kompetisi
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => {
                const active = selectedCategory === category;

                return (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-full border px-4 py-2 text-xs font-medium transition-all duration-300 ${
                      active
                        ? "border-white/40 bg-white text-slate-900 shadow-lg"
                        : "border-white/15 bg-white/5 text-white/65 hover:border-white/30 hover:bg-white/15 hover:text-white"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Status Filter */}
          <div className="mt-5">
            <span className="mb-3 block text-sm font-medium text-white">
              Status Pendaftaran
            </span>

            <div className="flex flex-wrap gap-2">
              {["Semua", "Dibuka", "Belum Dibuka", "Ditutup"].map(
                (status) => {
                  const active = selectedStatus === status;

                  return (
                    <button
                      key={status}
                      onClick={() => setSelectedStatus(status)}
                      className={`rounded-xl px-3 py-2 text-xs transition-all duration-300 ${
                        active
                          ? "bg-white/20 text-white"
                          : "bg-white/5 text-white/50 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {status}
                    </button>
                  );
                }
              )}
            </div>
          </div>
        </section>

        {/* Event List Heading */}
        <section className="mb-6 mt-10 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-1 text-xs uppercase tracking-[3px] text-white/40">
              Competition List
            </p>

            <h2 className="text-2xl font-semibold text-white">
              Daftar Kompetisi
            </h2>
          </div>

          <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs text-white/70">
            {filteredEvents.length} Kompetisi ditemukan
          </span>
        </section>

        {/* Event Cards */}
        {filteredEvents.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {filteredEvents.map((event) => {
              const status = getRegistrationStatus(
                event.registrationOpen,
                event.registrationClose
              );

              const statusStyle = {
                green:
                  "border-emerald-300/30 bg-emerald-400/20 text-emerald-200",
                blue:
                  "border-blue-300/30 bg-blue-400/20 text-blue-200",
                red:
                  "border-red-300/30 bg-red-400/20 text-red-200",
              }[status.color];

              return (
                <Link
                  href={`/competitions/${event.id}`}
                  key={event.id}
                  className="event-card group relative aspect-square overflow-hidden rounded-[24px] border border-white/20 bg-white/10 shadow-xl transition-all duration-500 hover:-translate-y-2 hover:border-white/40"
                  style={{
                    backgroundImage: `
                      linear-gradient(
                        180deg,
                        rgba(15, 18, 27, 0.05) 0%,
                        rgba(15, 18, 27, 0.55) 40%,
                        rgba(15, 18, 27, 0.98) 100%
                      ),
                      url('${event.image}')
                    `,
                  }}
                >
                  {/* Status */}
                  <div className="absolute right-3 top-3">
                    <span
                      className={`rounded-full border px-3 py-1.5 text-[10px] font-medium backdrop-blur-xl sm:text-xs ${statusStyle}`}
                    >
                      {status.label}
                    </span>
                  </div>

                  {/* Card Content */}
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">

                    <span className="mb-2 inline-block rounded-full border border-white/20 bg-white/15 px-3 py-1 text-[10px] text-white/90 backdrop-blur-xl">
                      {event.category}
                    </span>

                    <h3 className="line-clamp-2 text-base font-semibold leading-snug text-white sm:text-lg">
                      {event.title}
                    </h3>

                    <p className="mt-1 text-xs text-white/50">
                      {event.organizer}
                    </p>

                    <div className="mt-3 space-y-2 border-t border-white/20 pt-3">

                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] text-white/50">
                          Tutup pendaftaran
                        </span>

                        <span className="text-right text-[10px] font-medium text-white/90">
                          {formatDate(event.registrationClose)}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] text-white/50">
                          Tanggal event
                        </span>

                        <span className="text-right text-[10px] font-medium text-white/90">
                          {formatDate(event.eventDate)}
                        </span>
                      </div>

                      <div className="flex items-center justify-between border-t border-white/15 pt-2">
                        <span className="text-[10px] text-white/50">
                          Biaya
                        </span>

                        <span className="text-xs font-semibold text-white">
                          {formatPrice(event.fee)}
                        </span>
                      </div>
                    </div>

                    <div className="absolute bottom-5 right-4 hidden h-8 w-8 items-center justify-center rounded-full bg-white text-slate-900 opacity-0 transition-all duration-300 group-hover:flex group-hover:opacity-100 sm:right-5">
                      <ArrowUpRight size={16} />
                    </div>

                  </div>
                </Link>
              );
            })}

          </div>
        ) : (
          /* Empty State */
          <div className="glass-panel flex min-h-[280px] flex-col items-center justify-center rounded-3xl px-6 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10">
              <Search size={28} className="text-white/50" />
            </div>

            <h3 className="text-lg font-semibold text-white">
              Kompetisi tidak ditemukan
            </h3>

            <p className="mt-2 max-w-sm text-sm text-white/50">
              Coba gunakan kata kunci atau kategori yang berbeda.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setSelectedCategory("Semua");
                setSelectedStatus("Semua");
              }}
              className="mt-5 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-slate-900 transition hover:bg-white/80"
            >
              Reset Filter
            </button>
          </div>
        )}

      </div>
    </main>
  );
}
