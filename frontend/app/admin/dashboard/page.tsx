"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Trophy,
  Users,
  ClipboardList,
  CheckCircle2,
  Bell,
  Search,
  RefreshCw,
  LogOut,
  CalendarDays,
  ArrowUpRight,
  MoreHorizontal,
  Clock,
  Wallet,
} from "lucide-react";

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000"
).replace(/\/$/, "");

const COMPETITION_ENDPOINT = "/api/competitions/";
const REGISTRATION_ENDPOINT = "/api/registrations/admin/";

interface Competition {
  id: number;
  name: string;
  description?: string;
  category: string;
  registration_fee: string | number;
  quota: number;
  card_image?: string | null;
  is_open: boolean;
  registered_count?: number;
}

interface Registration {
  id: number;
  competition: number;
  team_name: string;
  leader_name: string;
  leader_email: string;
  leader_phone?: string;
  registration_code: string;
  status: "pending" | "approved" | "rejected" | string;
  registered_at: string;
  members: {
    name: string;
    email?: string;
  }[];
}

interface ApiList<T> {
  results?: T[];
}

function getList<T>(data: T[] | ApiList<T>): T[] {
  return Array.isArray(data) ? data : data.results ?? [];
}

function formatRupiah(value: string | number) {
  return Number(value || 0).toLocaleString("id-ID");
}

function formatDate(value: string) {
  if (!value) return "-";

  return new Date(value).toLocaleString("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function getStatusLabel(status: string) {
  const labels: Record<string, string> = {
    pending: "Menunggu",
    approved: "Diterima",
    rejected: "Ditolak",
  };

  return labels[status] || status;
}

function getStatusBadge(status: string) {
  switch (status) {
    case "approved":
      return "bg-emerald-50 text-emerald-600 border-emerald-200";

    case "pending":
      return "bg-amber-50 text-amber-600 border-amber-200";

    case "rejected":
      return "bg-rose-50 text-rose-600 border-rose-200";

    default:
      return "bg-slate-100 text-slate-500 border-slate-200";
  }
}

export default function AdminDashboard() {
  const router = useRouter();

  const [competitions, setCompetitions] = useState<Competition[]>([]);
  const [registrations, setRegistrations] = useState<Registration[]>([]);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [adminUsername, setAdminUsername] = useState("");

  // Mengambil data dashboard
  // const fetchDashboardData = useCallback(async () => {
  //   const token = sessionStorage.getItem("adminToken");

  //   if (!token) {
  //     router.replace("/admin/login");
  //     return;
  //   }

  //   try {
  //     setLoading(true);
  //     setError("");

  //     const [competitionResponse, registrationResponse] =
  //       await Promise.all([
  //         fetch(`${API_URL}${COMPETITION_ENDPOINT}`, {
  //           cache: "no-store",
  //         }),

  //         fetch(`${API_URL}${REGISTRATION_ENDPOINT}`, {
  //           cache: "no-store",
  //           headers: {
  //             Authorization: `Token ${token}`,
  //           },
  //         }),
  //       ]);

  //     if (
  //       registrationResponse.status === 401 ||
  //       registrationResponse.status === 403
  //     ) {
  //       sessionStorage.removeItem("adminToken");
  //       sessionStorage.removeItem("adminUsername");

  //       router.replace("/admin/login");
  //       return;
  //     }

  //     if (!competitionResponse.ok) {
  //       throw new Error("Gagal mengambil data kompetisi.");
  //     }

  //     if (!registrationResponse.ok) {
  //       throw new Error("Gagal mengambil data pendaftaran.");
  //     }

  //     const competitionData = await competitionResponse.json();
  //     const registrationData = await registrationResponse.json();

  //     setCompetitions(getList<Competition>(competitionData));
  //     setRegistrations(getList<Registration>(registrationData));
  //   } catch (err) {
  //     setError(
  //       err instanceof Error
  //         ? err.message
  //         : "Terjadi kesalahan."
  //     );
  //   } finally {
  //     setLoading(false);
  //   }
  // }, [router]);
  const fetchDashboardData = useCallback(async () => {
    const token = sessionStorage.getItem("adminToken");

    if (!token) {
      router.replace("/admin/login");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const headers = {
        Authorization: `Token ${token}`,
      };

      const [competitionResponse, registrationResponse] =
        await Promise.all([
          fetch(`${API_URL}${COMPETITION_ENDPOINT}`, {
            cache: "no-store",
            headers,
          }),

          fetch(`${API_URL}${REGISTRATION_ENDPOINT}`, {
            cache: "no-store",
            headers,
          }),
        ]);

      if (
        competitionResponse.status === 401 ||
        competitionResponse.status === 403 ||
        registrationResponse.status === 401 ||
        registrationResponse.status === 403
      ) {
        sessionStorage.removeItem("adminToken");
        sessionStorage.removeItem("adminUsername");
        sessionStorage.removeItem("adminRole");
        sessionStorage.removeItem("organizerId");
        sessionStorage.removeItem("organizerName");

        router.replace("/admin/login");
        return;
      }

      if (!competitionResponse.ok) {
        throw new Error("Gagal mengambil data kompetisi.");
      }

      if (!registrationResponse.ok) {
        throw new Error("Gagal mengambil data pendaftaran.");
      }

      const competitionData = await competitionResponse.json();
      const registrationData = await registrationResponse.json();

      setCompetitions(getList<Competition>(competitionData));
      setRegistrations(getList<Registration>(registrationData));

    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Terjadi kesalahan."
      );
    } finally {
      setLoading(false);
    }
  }, [router]);

  // Periksa token ketika halaman dibuka
  useEffect(() => {
    const token = sessionStorage.getItem("adminToken");

    if (!token) {
      router.replace("/admin/login");
      return;
    }

    setAdminUsername(
      sessionStorage.getItem("adminUsername") || "Admin"
    );

    fetchDashboardData();
  }, [fetchDashboardData, router]);

  // Logout admin
  const handleLogout = () => {
    sessionStorage.removeItem("adminToken");
    sessionStorage.removeItem("adminUsername");

    router.replace("/admin/login");
  };

  // Statistik dashboard
  const totalCompetitions = competitions.length;

  const activeCompetitions = competitions.filter(
    (comp) => comp.is_open
  ).length;

  const totalRegistrations = registrations.length;

  const pendingRegistrations = registrations.filter(
    (reg) => reg.status === "pending"
  ).length;

  const approvedRegistrations = registrations.filter(
    (reg) => reg.status === "approved"
  ).length;

  // Filter pendaftaran
  const filteredRegistrations = useMemo(() => {
    return registrations.filter((reg) => {
      const search = searchQuery.toLowerCase();

      const matchesSearch =
        reg.registration_code?.toLowerCase().includes(search) ||
        reg.team_name?.toLowerCase().includes(search) ||
        reg.leader_name?.toLowerCase().includes(search) ||
        reg.leader_email?.toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === "all" || reg.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [registrations, searchQuery, statusFilter]);

  // Statistik card
  const stats = [
    {
      title: "Total Kompetisi",
      value: totalCompetitions,
      description: `${activeCompetitions} kompetisi sedang dibuka`,
      icon: Trophy,
      color: "bg-emerald-500",
      iconBg: "bg-white/20",
    },
    {
      title: "Total Pendaftaran",
      value: totalRegistrations,
      description: "Seluruh pendaftaran peserta",
      icon: Users,
      color: "bg-sky-500",
      iconBg: "bg-white/20",
    },
    {
      title: "Menunggu Verifikasi",
      value: pendingRegistrations,
      description: "Belum diproses admin",
      icon: Clock,
      color: "bg-violet-500",
      iconBg: "bg-white/20",
    },
    {
      title: "Pendaftaran Diterima",
      value: approvedRegistrations,
      description: "Pendaftaran berhasil diterima",
      icon: CheckCircle2,
      color: "bg-orange-500",
      iconBg: "bg-white/20",
    },
  ];

  return (
    <main className="min-h-screen bg-[#f7f9fc] text-slate-800">
      <div className="mx-auto max-w-[1600px] space-y-6 px-5 py-7 sm:px-8 lg:px-10">

        {/* HEADER */}
        <header className="flex flex-wrap items-center justify-between gap-5 pl-12 lg:pl-0">
          <div>
            <p className="text-sm font-medium text-slate-400">
              Selamat pagi, {adminUsername}! 👋
            </p>

            <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Dashboard Overview
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Pantau aktivitas kompetisi dan pendaftaran peserta.
            </p>
          </div>

          <div className="flex items-center gap-3">

            {/* Search */}
            <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 sm:flex">
              <Search size={17} className="text-slate-400" />

              <input
                type="text"
                placeholder="Cari pendaftaran..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-36 bg-transparent text-sm outline-none placeholder:text-slate-400 lg:w-48"
              />
            </div>

            {/* Notification */}
            <button
              aria-label="Notifikasi"
              className="relative rounded-xl border border-slate-200 bg-white p-3 text-slate-500 hover:bg-slate-50"
            >
              <Bell size={19} />

              {pendingRegistrations > 0 && (
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
              )}
            </button>

            {/* Profile */}
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 font-bold text-emerald-700">
              {adminUsername.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        {/* ACTION BUTTONS */}
        <div className="flex flex-wrap items-center justify-end gap-3">
          <button
            onClick={fetchDashboardData}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={loading ? "animate-spin" : ""}
            />

            {loading ? "Memuat..." : "Refresh Data"}
          </button>

          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-xl bg-rose-50 px-4 py-2.5 text-sm font-semibold text-rose-500 transition hover:bg-rose-100"
          >
            <LogOut size={16} />
            Keluar
          </button>
        </div>

        {/* ERROR MESSAGE */}
        {error && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-600">
            <span>{error}</span>

            <button
              onClick={fetchDashboardData}
              className="font-bold underline"
            >
              Coba lagi
            </button>
          </div>
        )}

        {/* STATISTICS CARDS */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className={`${stat.color} relative overflow-hidden rounded-2xl p-5 text-white shadow-sm`}
              >
                {/* Background Decoration */}
                <div className="absolute -right-7 -top-8 h-32 w-32 rounded-full bg-white/10" />

                <div className="relative flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-white/80">
                      {stat.title}
                    </p>

                    <p className="mt-3 text-3xl font-extrabold tracking-tight">
                      {loading ? "..." : stat.value.toLocaleString("id-ID")}
                    </p>
                  </div>

                  <div className={`rounded-xl p-3 ${stat.iconBg}`}>
                    <Icon size={24} />
                  </div>
                </div>

                <div className="relative mt-6 border-t border-white/20 pt-3">
                  <p className="text-xs text-white/85">
                    {stat.description}
                  </p>
                </div>
              </div>
            );
          })}
        </section>

        {/* COMPETITION SECTION */}
        {/* <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">

          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-slate-800">
                Status & Kuota Kompetisi
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                Pantau jumlah peserta dan status setiap kompetisi.
              </p>
            </div>

            <div className="rounded-lg bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-600">
              {activeCompetitions} Kompetisi Aktif
            </div>
          </div>

          {loading ? (
            <p className="py-8 text-center text-sm text-slate-400">
              Memuat kompetisi...
            </p>
          ) : competitions.length === 0 ? (
            <div className="rounded-xl bg-slate-50 py-12 text-center">
              <Trophy
                size={32}
                className="mx-auto text-slate-300"
              />

              <p className="mt-3 text-sm font-semibold text-slate-500">
                Belum ada kompetisi.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {competitions.map((comp, index) => {
                const registeredCount = registrations.filter(
                  (reg) =>
                    reg.competition === comp.id &&
                    reg.status !== "rejected"
                ).length;

                const percentage =
                  comp.quota > 0
                    ? Math.min(
                        Math.round(
                          (registeredCount / comp.quota) * 100
                        ),
                        100
                      )
                    : 0;

                const accents = [
                  "bg-violet-100 text-violet-600",
                  "bg-sky-100 text-sky-600",
                  "bg-rose-100 text-rose-600",
                  "bg-amber-100 text-amber-600",
                  "bg-emerald-100 text-emerald-600",
                ];

                return (
                  <div
                    key={comp.id}
                    className="rounded-xl border border-slate-100 bg-white p-4 transition hover:border-emerald-200 hover:shadow-md"
                  >
                    <div className="flex items-start justify-between gap-3">

                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold ${accents[index % accents.length]}`}
                      >
                        {comp.name.substring(0, 2).toUpperCase()}
                      </div>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          comp.is_open
                            ? "bg-emerald-50 text-emerald-600"
                            : "bg-rose-50 text-rose-500"
                        }`}
                      >
                        {comp.is_open ? "Dibuka" : "Ditutup"}
                      </span>
                    </div>

                    <div className="mt-4">
                      <p className="text-xs font-semibold text-emerald-600">
                        {comp.category}
                      </p>

                      <h3 className="mt-1 line-clamp-2 text-sm font-extrabold text-slate-800">
                        {comp.name}
                      </h3>

                      {comp.description && (
                        <p className="mt-2 line-clamp-2 text-xs leading-5 text-slate-400">
                          {comp.description}
                        </p>
                      )}
                    </div>

                    <div className="mt-5 space-y-3">

                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-400">
                          Biaya Pendaftaran
                        </span>

                        <span className="font-bold text-slate-700">
                          Rp {formatRupiah(comp.registration_fee)}
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-400">
                          Kuota Terisi
                        </span>

                        <span className="font-bold text-slate-700">
                          {registeredCount} / {comp.quota}
                        </span>
                      </div>

                      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-emerald-500 transition-all"
                          style={{
                            width: `${percentage}%`,
                          }}
                        />
                      </div>

                      <p className="text-right text-xs font-semibold text-slate-400">
                        {percentage}% Terisi
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section> */}

        {/* COMPETITION SECTION */}
        <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">

          {/* HEADER */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-slate-800">
                Status & Kuota Kompetisi
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                Pantau jumlah peserta dan status setiap kompetisi.
              </p>
            </div>

            <div className="rounded-lg bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-600">
              {activeCompetitions} Kompetisi Aktif
            </div>
          </div>

          {/* CONTENT */}
          {loading ? (
            <p className="py-8 text-center text-sm text-slate-400">
              Memuat kompetisi...
            </p>
          ) : competitions.length === 0 ? (
            <div className="rounded-xl bg-slate-50 py-12 text-center">
              <Trophy size={32} className="mx-auto text-slate-300" />

              <p className="mt-3 text-sm font-semibold text-slate-500">
                Belum ada kompetisi.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

              {competitions.map((comp, index) => {
                const registeredCount = registrations.filter(
                  (reg) =>
                    reg.competition === comp.id &&
                    reg.status !== "rejected"
                ).length;

                const percentage =
                  comp.quota > 0
                    ? Math.min(
                      Math.round((registeredCount / comp.quota) * 100),
                      100
                    )
                    : 0;

                const accents = [
                  "bg-violet-100 text-violet-600",
                  "bg-sky-100 text-sky-600",
                  "bg-rose-100 text-rose-600",
                  "bg-amber-100 text-amber-600",
                  "bg-emerald-100 text-emerald-600",
                ];

                // URL gambar dari Django
                const imageUrl = comp.card_image
                  ? comp.card_image.startsWith("http")
                    ? comp.card_image
                    : `${API_URL}${comp.card_image}`
                  : null;

                return (
                  <div
                    key={comp.id}
                    className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-100 bg-white transition duration-200 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg"
                  >

                    {/* CARD IMAGE 1:1 */}
                    <div className="relative aspect-square w-full overflow-hidden bg-slate-100">
                      {imageUrl ? (
                        <img
                          src={imageUrl}
                          alt={comp.name}
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div
                          className={`flex h-full w-full items-center justify-center ${accents[index % accents.length]
                            }`}
                        >
                          <Trophy size={48} strokeWidth={1.5} />
                        </div>
                      )}

                      {/* STATUS */}
                      <span
                        className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-bold shadow-sm ${comp.is_open
                          ? "bg-emerald-500 text-white"
                          : "bg-rose-500 text-white"
                          }`}
                      >
                        {comp.is_open ? "Dibuka" : "Ditutup"}
                      </span>
                    </div>

                    {/* CARD CONTENT */}
                    <div className="flex flex-1 flex-col p-4">

                      <div>
                        <p className="text-xs font-bold uppercase tracking-wide text-emerald-600">
                          {comp.category}
                        </p>

                        <h3 className="mt-1 line-clamp-2 min-h-10 text-sm font-extrabold leading-5 text-slate-800">
                          {comp.name}
                        </h3>

                        {comp.description && (
                          <p className="mt-2 line-clamp-2 text-xs leading-5 text-slate-400">
                            {comp.description}
                          </p>
                        )}
                      </div>

                      {/* INFORMATION */}
                      <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">

                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="text-slate-400">
                            Biaya Pendaftaran
                          </span>

                          <span className="font-bold text-slate-700">
                            Rp {formatRupiah(comp.registration_fee)}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="text-slate-400">
                            Kuota Terisi
                          </span>

                          <span className="font-bold text-slate-700">
                            {registeredCount} / {comp.quota}
                          </span>
                        </div>

                        {/* PROGRESS BAR */}
                        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                            style={{
                              width: `${percentage}%`,
                            }}
                          />
                        </div>

                        <p className="text-right text-xs font-semibold text-slate-400">
                          {percentage}% Terisi
                        </p>

                      </div>
                    </div>
                  </div>
                );
              })}

            </div>
          )}
        </section>

        {/* REGISTRATION TABLE */}
        <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">

          {/* Table Header */}
          <div className="mb-6 flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
            <div>
              <h2 className="text-lg font-extrabold text-slate-800">
                Daftar Pendaftaran
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                Informasi tim, ketua, kompetisi, dan status pendaftaran.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">

              {/* Search */}
              <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5">
                <Search size={16} className="text-slate-400" />

                <input
                  type="text"
                  placeholder="Cari tim, ketua, atau kode..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-44 bg-transparent text-sm outline-none placeholder:text-slate-400 sm:w-56"
                />
              </div>

              {/* Status Filter */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-600 outline-none focus:border-emerald-500"
              >
                <option value="all">Semua Status</option>
                <option value="pending">Menunggu</option>
                <option value="approved">Diterima</option>
                <option value="rejected">Ditolak</option>
              </select>
            </div>
          </div>

          {/* Registration Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] border-collapse text-left">

              <thead>
                <tr className="border-b border-slate-100 text-xs uppercase tracking-wider text-slate-400">
                  <th className="px-4 py-4 font-semibold">
                    Kode / Waktu
                  </th>

                  <th className="px-4 py-4 font-semibold">
                    Tim & Ketua
                  </th>

                  <th className="px-4 py-4 font-semibold">
                    Kompetisi
                  </th>

                  <th className="px-4 py-4 font-semibold">
                    Biaya
                  </th>

                  <th className="px-4 py-4 font-semibold">
                    Status
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 text-sm">

                {loading ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-10 text-center text-slate-400"
                    >
                      Memuat data pendaftaran...
                    </td>
                  </tr>
                ) : filteredRegistrations.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-10 text-center text-slate-400"
                    >
                      Tidak ada data pendaftaran yang cocok.
                    </td>
                  </tr>
                ) : (
                  filteredRegistrations.map((reg) => {
                    const competition = competitions.find(
                      (comp) => comp.id === reg.competition
                    );

                    return (
                      <tr
                        key={reg.id}
                        className="transition hover:bg-slate-50"
                      >

                        {/* Registration Code */}
                        <td className="px-4 py-4">
                          <p className="font-mono text-xs font-bold text-emerald-600">
                            {reg.registration_code}
                          </p>

                          <p className="mt-1 text-xs text-slate-400">
                            {formatDate(reg.registered_at)}
                          </p>
                        </td>

                        {/* Team & Leader */}
                        <td className="px-4 py-4">
                          <p className="font-bold text-slate-800">
                            {reg.team_name || "-"}
                          </p>

                          <p className="mt-1 text-xs text-slate-500">
                            {reg.leader_name || "-"}
                          </p>

                          <p className="mt-1 text-xs text-slate-400">
                            {reg.leader_email || "-"}
                          </p>
                        </td>

                        {/* Competition */}
                        <td className="px-4 py-4">
                          <p className="max-w-[200px] font-medium text-slate-600">
                            {competition?.name ||
                              `Kompetisi #${reg.competition}`}
                          </p>
                        </td>

                        {/* Fee */}
                        <td className="px-4 py-4 font-semibold text-slate-700">
                          Rp{" "}
                          {formatRupiah(
                            competition?.registration_fee || 0
                          )}
                        </td>

                        {/* Status */}
                        <td className="px-4 py-4">
                          <span
                            className={`inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-bold ${getStatusBadge(reg.status)}`}
                          >
                            {getStatusLabel(reg.status)}
                          </span>
                        </td>

                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
            <p className="text-xs text-slate-400">
              Menampilkan{" "}
              <span className="font-bold text-slate-700">
                {filteredRegistrations.length}
              </span>{" "}
              dari{" "}
              <span className="font-bold text-slate-700">
                {registrations.length}
              </span>{" "}
              pendaftaran
            </p>

            <button
              onClick={() => {
                setSearchQuery("");
                setStatusFilter("all");
              }}
              className="text-xs font-bold text-emerald-600 hover:text-emerald-700"
            >
              Reset Filter
            </button>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="pb-3 text-center text-xs text-slate-400">
          Admin Dashboard © 2026
        </footer>

      </div>
    </main>
  );
}
