
"use client";

import { useParams } from "next/navigation";
import Link from "next/link";

import Navbar from "@/components/Navbar";

import {
  events,
  formatDate,
  formatPrice,
  getRegistrationStatus,
} from "@/lib/events";

import {
  ArrowLeft,
  CalendarDays,
  MapPin,
  UserRound,
  Wallet,
  CheckCircle2,
  Clock,
  ArrowUpRight,
} from "lucide-react";

export default function DetailKompetisiPage() {
  const params = useParams();
  const id = params.id as string;

  const event = events.find(
    (item) => item.id === id
  );

  if (!event) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
        <div className="glass-panel max-w-md rounded-3xl p-8">
          <h1 className="text-2xl font-bold text-white">
            Kompetisi Tidak Ditemukan
          </h1>

          <p className="mt-3 text-sm text-white/60">
            Kompetisi yang kamu cari tidak tersedia atau
            mungkin sudah dihapus.
          </p>

          <Link
            href="/competitions"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900"
          >
            <ArrowLeft size={16} />
            Kembali ke Kompetisi
          </Link>
        </div>
      </main>
    );
  }

  const status = getRegistrationStatus(
    event.registrationOpen,
    event.registrationClose
  );

  const isRegistrationOpen = status.color === "green";

  const statusStyle = {
    green: "border-emerald-300/30 bg-emerald-400/20 text-emerald-200",
    blue: "border-blue-300/30 bg-blue-400/20 text-blue-200",
    red: "border-red-300/30 bg-red-400/20 text-red-200",
  }[status.color];

  return (
    <main className="relative min-h-screen overflow-hidden px-4 pb-28 pt-4 md:px-8 md:pb-12">

      {/* Background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-slate-400/20 blur-[150px]" />
        <div className="absolute -right-40 top-40 h-[500px] w-[500px] rounded-full bg-indigo-400/10 blur-[150px]" />
      </div>

      {/* Navbar */}
      <Navbar />

      <div className="mx-auto mt-8 max-w-[1200px]">

        {/* Back Navigation */}
        <Link
          href="/competitions"
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2.5 text-sm text-white/70 backdrop-blur-xl transition hover:bg-white/20 hover:text-white"
        >
          <ArrowLeft size={16} />
          Kembali ke Kompetisi
        </Link>

        {/* Hero Detail */}
        <section
          className="relative flex min-h-[380px] items-end overflow-hidden rounded-[30px] border border-white/20 bg-cover bg-center p-6 md:min-h-[480px] md:p-12"
          style={{
            backgroundImage: `
              linear-gradient(
                90deg,
                rgba(15,18,27,0.95) 0%,
                rgba(15,18,27,0.75) 50%,
                rgba(15,18,27,0.25) 100%
              ),
              url('${event.image}')
            `,
          }}
        >
          <div className="relative z-10 max-w-2xl">

            <div className="mb-5 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs text-white/80 backdrop-blur-xl">
                {event.category}
              </span>

              <span
                className={`rounded-full border px-4 py-2 text-xs backdrop-blur-xl ${statusStyle}`}
              >
                {status.label}
              </span>
            </div>

            <h1 className="text-3xl font-bold leading-tight text-white md:text-5xl">
              {event.title}
            </h1>

            <p className="mt-4 text-sm text-white/65">
              Diselenggarakan oleh {event.organizer}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">


              {isRegistrationOpen ? (
                <Link
                  href={`/competitions/${event.id}/daftar`}
                  className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-slate-900 transition duration-300 hover:scale-105 hover:bg-slate-200"
                >
                  Daftar Sekarang
                </Link>
              ) : (
                <button
                  disabled
                  className="cursor-not-allowed rounded-full bg-white/20 px-7 py-3 text-sm font-semibold text-white/50"
                >
                  {status.color === "blue"
                    ? "Pendaftaran Belum Dibuka"
                    : "Pendaftaran Ditutup"}
                </button>
              )}

              <button
                disabled
                className="cursor-not-allowed rounded-full bg-white/20 px-7 py-3 text-sm font-semibold text-white/50"
              >
                {status.color === "blue"
                  ? "Pendaftaran Belum Dibuka"
                  : "Pendaftaran Ditutup"}
              </button>


            </div>
          </div>
        </section>

        {/* Content */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">

          {/* Left Content */}
          <div className="space-y-6 lg:col-span-2">

            {/* Description */}
            <section className="glass-panel rounded-3xl p-6 md:p-8">
              <h2 className="text-xl font-semibold text-white">
                Tentang Kompetisi
              </h2>

              <p className="mt-4 text-sm leading-8 text-white/65">
                {event.description}
              </p>
            </section>

            {/* Requirements */}
            <section className="glass-panel rounded-3xl p-6 md:p-8">
              <h2 className="text-xl font-semibold text-white">
                Persyaratan Peserta
              </h2>

              <div className="mt-5 space-y-4">
                {event.requirements.map((requirement, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2
                      size={18}
                      className="mt-0.5 shrink-0 text-emerald-200"
                    />

                    <p className="text-sm leading-6 text-white/70">
                      {requirement}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Organizer */}
            <section className="glass-panel rounded-3xl p-6 md:p-8">
              <h2 className="text-xl font-semibold text-white">
                Penyelenggara
              </h2>

              <div className="mt-5 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                  <UserRound size={22} className="text-white" />
                </div>

                <div>
                  <p className="text-sm font-medium text-white">
                    {event.organizer}
                  </p>

                  <p className="mt-1 text-xs text-white/50">
                    Organisasi penyelenggara
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* Right Sidebar */}
          <aside className="space-y-6">

            {/* Registration Information */}
            <section className="glass-panel rounded-3xl p-6">
              <h2 className="text-lg font-semibold text-white">
                Informasi Pendaftaran
              </h2>

              <div className="mt-6 space-y-5">

                <div className="flex gap-3">
                  <CalendarDays size={19} className="shrink-0 text-white/60" />

                  <div>
                    <p className="text-xs text-white/50">
                      Buka Pendaftaran
                    </p>

                    <p className="mt-1 text-sm font-medium text-white">
                      {formatDate(event.registrationOpen)}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Clock size={19} className="shrink-0 text-white/60" />

                  <div>
                    <p className="text-xs text-white/50">
                      Tutup Pendaftaran
                    </p>

                    <p className="mt-1 text-sm font-medium text-white">
                      {formatDate(event.registrationClose)}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <CalendarDays size={19} className="shrink-0 text-white/60" />

                  <div>
                    <p className="text-xs text-white/50">
                      Pelaksanaan Event
                    </p>

                    <p className="mt-1 text-sm font-medium text-white">
                      {formatDate(event.eventDate)}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <MapPin size={19} className="shrink-0 text-white/60" />

                  <div>
                    <p className="text-xs text-white/50">
                      Lokasi
                    </p>

                    <p className="mt-1 text-sm font-medium text-white">
                      {event.location}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 border-t border-white/15 pt-5">
                  <Wallet size={19} className="shrink-0 text-white/60" />

                  <div>
                    <p className="text-xs text-white/50">
                      Biaya Pendaftaran
                    </p>

                    <p className="mt-1 text-lg font-bold text-white">
                      {formatPrice(event.fee)}
                    </p>
                  </div>
                </div>

              </div>
            </section>

            {/* Registration Status */}
            <section className="glass-panel rounded-3xl p-6">
              <h3 className="text-sm font-semibold text-white">
                Status Kompetisi
              </h3>

              <div className={`mt-4 rounded-2xl border p-4 ${statusStyle}`}>
                <p className="text-sm font-semibold">
                  {status.label}
                </p>

                <p className="mt-2 text-xs leading-5 opacity-80">
                  {status.color === "green"
                    ? "Pendaftaran sedang berlangsung. Kamu bisa mendaftar sekarang."
                    : status.color === "blue"
                      ? "Pendaftaran belum dimulai. Pantau informasi terbaru dari penyelenggara."
                      : "Masa pendaftaran kompetisi ini telah berakhir."}
                </p>
              </div>
            </section>

          </aside>
        </div>
      </div>
    </main>
  );
}
