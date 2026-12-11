
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";

import {
  getRegistrations,
  type Registration,
} from "@/lib/registrations";

import {
  events,
  formatDate,
  formatPrice,
} from "@/lib/events";

import {
  CalendarDays,
  Clock,
  CheckCircle2,
  XCircle,
  FileText,
  Search,
  ArrowRight,
  ClipboardList,
} from "lucide-react";

type FilterStatus =
  | "Semua"
  | Registration["status"];

export default function RiwayatPendaftaranPage() {
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [activeFilter, setActiveFilter] =
    useState<FilterStatus>("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  // Mengambil data pendaftaran dari localStorage
  useEffect(() => {
    const savedRegistrations = getRegistrations();

    setRegistrations(savedRegistrations);
    setIsLoading(false);
  }, []);

  // Menghitung jumlah berdasarkan status
  const totalRegistrations = registrations.length;

  const waitingCount = registrations.filter(
    (item) => item.status === "Menunggu Verifikasi"
  ).length;

  const acceptedCount = registrations.filter(
    (item) => item.status === "Diterima"
  ).length;

  const rejectedCount = registrations.filter(
    (item) => item.status === "Ditolak"
  ).length;

  // Filter data berdasarkan status dan pencarian
  const filteredRegistrations = useMemo(() => {
    return registrations.filter((item) => {
      const matchesStatus =
        activeFilter === "Semua" ||
        item.status === activeFilter;

      const matchesSearch =
        item.eventTitle
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        item.id.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesStatus && matchesSearch;
    });
  }, [registrations, activeFilter, searchQuery]);

  // Mengatur warna status
  function getStatusStyle(status: Registration["status"]) {
    switch (status) {
      case "Diterima":
        return {
          color: "text-emerald-700",
          background: "bg-emerald-100",
          icon: CheckCircle2,
        };

      case "Ditolak":
        return {
          color: "text-red-700",
          background: "bg-red-100",
          icon: XCircle,
        };

      default:
        return {
          color: "text-amber-700",
          background: "bg-amber-100",
          icon: Clock,
        };
    }
  }

  const filters: FilterStatus[] = [
    "Semua",
    "Menunggu Verifikasi",
    "Diterima",
    "Ditolak",
  ];

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 px-4 pb-28 pt-28 text-slate-900 md:px-8 md:pb-12">
        <div className="mx-auto max-w-6xl">

          {/* HEADER */}
          <div className="mb-8">
            <Link
              href="/competitions"
              className="mb-5 inline-flex items-center gap-2 text-sm text-slate-500 transition hover:text-slate-900"
            >
              <ArrowRight className="h-4 w-4 rotate-180" />
              Kembali ke Kompetisi
            </Link>

            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="mb-2 text-sm font-semibold text-indigo-600">
                  AKTIVITAS SAYA
                </p>

                <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
                  Riwayat Pendaftaran
                </h1>

                <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-500 md:text-base">
                  Pantau semua kompetisi yang pernah kamu
                  daftarkan dan lihat perkembangan status
                  pendaftaranmu.
                </p>
              </div>
            </div>
          </div>

          {/* STATISTIK */}
          <div className="mb-8 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">

            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:p-5">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                <ClipboardList size={20} />
              </div>

              <p className="text-sm text-slate-500">
                Total Pendaftaran
              </p>

              <h2 className="mt-1 text-2xl font-bold">
                {totalRegistrations}
              </h2>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:p-5">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                <Clock size={20} />
              </div>

              <p className="text-sm text-slate-500">
                Menunggu Verifikasi
              </p>

              <h2 className="mt-1 text-2xl font-bold">
                {waitingCount}
              </h2>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:p-5">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                <CheckCircle2 size={20} />
              </div>

              <p className="text-sm text-slate-500">
                Diterima
              </p>

              <h2 className="mt-1 text-2xl font-bold">
                {acceptedCount}
              </h2>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:p-5">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-red-100 text-red-600">
                <XCircle size={20} />
              </div>

              <p className="text-sm text-slate-500">
                Ditolak
              </p>

              <h2 className="mt-1 text-2xl font-bold">
                {rejectedCount}
              </h2>
            </div>
          </div>

          {/* DAFTAR PENDAFTARAN */}
          <section className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm md:p-6">

            <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div>
                <h2 className="text-xl font-bold">
                  Daftar Kompetisi
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {filteredRegistrations.length} pendaftaran ditemukan
                </p>
              </div>

              {/* SEARCH */}
              <div className="relative w-full md:max-w-xs">
                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari kompetisi..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                />
              </div>
            </div>

            {/* FILTER STATUS */}
            <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${
                    activeFilter === filter
                      ? "bg-slate-900 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* LOADING */}
            {isLoading ? (
              <div className="py-16 text-center text-sm text-slate-500">
                Memuat riwayat pendaftaran...
              </div>
            ) : filteredRegistrations.length === 0 ? (

              /* EMPTY STATE */
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                  <FileText size={30} />
                </div>

                <h3 className="text-lg font-semibold">
                  {registrations.length === 0
                    ? "Belum Ada Pendaftaran"
                    : "Pendaftaran Tidak Ditemukan"}
                </h3>

                <p className="mt-2 max-w-sm text-sm text-slate-500">
                  {registrations.length === 0
                    ? "Kamu belum mendaftarkan diri ke kompetisi mana pun. Yuk, temukan kompetisi yang menarik!"
                    : "Tidak ada pendaftaran yang sesuai dengan pencarian atau filter yang kamu pilih."}
                </p>

                {registrations.length === 0 && (
                  <Link
                    href="/competitions"
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
                  >
                    Cari Kompetisi
                    <ArrowRight size={16} />
                  </Link>
                )}
              </div>

            ) : (

              /* REGISTRATION CARDS */
              <div className="space-y-4">
                {filteredRegistrations.map((registration) => {
                  const status = getStatusStyle(registration.status);
                  const StatusIcon = status.icon;

                  const relatedEvent = events.find(
                    (item) => item.id === registration.eventId
                  );

                  return (
                    <article
                      key={registration.id}
                      className="flex flex-col gap-4 rounded-2xl border border-slate-200 p-4 transition hover:border-indigo-200 hover:shadow-md md:flex-row md:items-center md:p-5"
                    >
                      {/* IMAGE */}
                      <div className="h-32 w-full shrink-0 overflow-hidden rounded-xl bg-slate-100 md:h-28 md:w-36">
                        {relatedEvent?.image ? (
                          <img
                            src={relatedEvent.image}
                            alt={registration.eventTitle}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-slate-400">
                            <FileText size={30} />
                          </div>
                        )}
                      </div>

                      {/* INFORMATION */}
                      <div className="min-w-0 flex-1">
                        <div className="mb-2 flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
                            {relatedEvent?.category ?? "Kompetisi"}
                          </span>

                          <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${status.background} ${status.color}`}>
                            <StatusIcon size={13} />
                            {registration.status}
                          </span>
                        </div>

                        <h3 className="text-lg font-bold leading-snug">
                          {registration.eventTitle}
                        </h3>

                        <p className="mt-1 text-xs text-slate-400">
                          ID Pendaftaran: {registration.id}
                        </p>

                        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500">
                          <span className="inline-flex items-center gap-1.5">
                            <CalendarDays size={14} />
                            {formatDate(
                              registration.registrationDate.slice(0, 10)
                            )}
                          </span>

                          <span className="inline-flex items-center gap-1.5">
                            <FileText size={14} />
                            {registration.participantType}
                          </span>

                          <span className="inline-flex items-center gap-1.5">
                            <span className="font-semibold text-slate-700">
                              {formatPrice(registration.fee)}
                            </span>
                          </span>
                        </div>
                      </div>

                      {/* ACTION */}
                      <div className="flex shrink-0 items-center md:justify-end">
                        <Link
                          href={`/competitions/${registration.eventId}`}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600 md:w-auto"
                        >
                          Lihat Detail
                          <ArrowRight size={16} />
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>

        </div>
      </main>
    </>
  );
}
