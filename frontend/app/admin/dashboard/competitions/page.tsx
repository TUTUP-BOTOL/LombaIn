
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Plus,
  Search,
  Image as ImageIcon,
  Trophy,
  Clock,
  CalendarDays,
  CheckCircle2,
  ListFilter,
  Users,
} from "lucide-react";
import CompetitionCard from "@/components/CompetitionCard";
import router from "next/dist/shared/lib/router/router";
import { useRouter } from "next/navigation";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

interface Competition {
  id: number;
  name: string;
  description: string;
  category: string;
  registration_fee: string;
  quota: number;

  registration_start: string;
  registration_end: string;
  event_start: string;
  event_end: string;

  is_open: boolean;
  is_completed: boolean;

  card_image: string | null;
  header_image: string | null;
}

type FilterType =
  | "all"
  | "ongoing"
  | "upcoming"
  | "completed"
  | "open";

export default function CompetitionsPage() {
  const router = useRouter();
  const [items, setItems] = useState<Competition[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  // Default: kompetisi sedang berjalan
  const [activeFilter, setActiveFilter] =
    useState<FilterType>("ongoing");

  const [today, setToday] = useState("");

  // Ambil tanggal hari ini berdasarkan zona waktu Jakarta
  useEffect(() => {
    const currentDate = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Jakarta",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());

    setToday(currentDate);
  }, []);

  // Ambil data kompetisi dari Django
  // useEffect(() => {
  //   const fetchCompetitions = async () => {
  //     try {
  //       const response = await fetch(
  //         `${API_URL}/api/competitions/`,
  //         { cache: "no-store" }
  //       );

  //       if (!response.ok) {
  //         throw new Error("Gagal mengambil data kompetisi.");
  //       }

  //       const data = await response.json();

  //       setItems(
  //         Array.isArray(data) ? data : data.results ?? []
  //       );
  //     } catch (err) {
  //       setError(
  //         err instanceof Error
  //           ? err.message
  //           : "Terjadi kesalahan."
  //       );
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchCompetitions();
  // }, []);
  useEffect(() => {
    const fetchCompetitions = async () => {
      try {
        const token = sessionStorage.getItem("adminToken");

        if (!token) {
          router.replace("/admin/login");
          return;
        }

        const response = await fetch(
          `${API_URL}/api/competitions/`,
          {
            cache: "no-store",
            headers: {
              Authorization: `Token ${token}`,
            },
          }
        );

        if (response.status === 401 || response.status === 403) {
          sessionStorage.removeItem("adminToken");
          sessionStorage.removeItem("adminUsername");
          sessionStorage.removeItem("adminRole");
          sessionStorage.removeItem("organizerId");
          sessionStorage.removeItem("organizerName");

          router.replace("/admin/login");
          return;
        }

        if (!response.ok) {
          throw new Error("Gagal mengambil data kompetisi.");
        }

        const data = await response.json();

        setItems(
          Array.isArray(data) ? data : data.results ?? []
        );

      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Terjadi kesalahan."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCompetitions();
  }, [router]);

  // Menentukan status kompetisi berdasarkan data
  const getStatus = (item: Competition): FilterType => {
    // Jika admin sudah menandai selesai
    if (item.is_completed) {
      return "completed";
    }

    // Jika tanggal acara sudah lewat
    if (today && item.event_end && item.event_end < today) {
      return "completed";
    }

    // Jika acara belum dimulai
    if (item.event_start && today && item.event_start > today) {
      return "upcoming";
    }

    // Selain kondisi di atas berarti sedang berjalan
    return "ongoing";
  };

  // Data jumlah kompetisi
  const totalCompetitions = items.length;

  const openCompetitions = items.filter(
    (item) => item.is_open && !item.is_completed
  ).length;

  const ongoingCompetitions = items.filter(
    (item) => getStatus(item) === "ongoing"
  ).length;

  const upcomingCompetitions = items.filter(
    (item) => getStatus(item) === "upcoming"
  ).length;

  const completedCompetitions = items.filter(
    (item) => getStatus(item) === "completed"
  ).length;

  // Filter berdasarkan kategori status dan pencarian
  const filteredItems = items.filter((item) => {
    const matchesSearch = `${item.name} ${item.category}`
      .toLowerCase()
      .includes(search.toLowerCase());

    let matchesFilter = true;

    if (activeFilter === "ongoing") {
      matchesFilter = getStatus(item) === "ongoing";
    } else if (activeFilter === "upcoming") {
      matchesFilter = getStatus(item) === "upcoming";
    } else if (activeFilter === "completed") {
      matchesFilter = getStatus(item) === "completed";
    } else if (activeFilter === "open") {
      matchesFilter = item.is_open && !item.is_completed;
    }

    return matchesSearch && matchesFilter;
  });

  // Judul berdasarkan filter yang aktif
  const getFilterTitle = () => {
    switch (activeFilter) {
      case "ongoing":
        return "Kompetisi Sedang Berjalan";
      case "upcoming":
        return "Kompetisi Akan Datang";
      case "completed":
        return "Kompetisi Selesai";
      case "open":
        return "Pendaftaran Dibuka";
      default:
        return "Semua Kompetisi";
    }
  };

  const filterButtons: {
    label: string;
    value: FilterType;
    icon: React.ReactNode;
  }[] = [
      {
        label: "Sedang Berjalan",
        value: "ongoing",
        icon: <Clock size={16} />,
      },
      {
        label: "Pendaftaran Dibuka",
        value: "open",
        icon: <Users size={16} />,
      },
      {
        label: "Akan Datang",
        value: "upcoming",
        icon: <CalendarDays size={16} />,
      },
      {
        label: "Selesai",
        value: "completed",
        icon: <CheckCircle2 size={16} />,
      },
      {
        label: "Semua",
        value: "all",
        icon: <ListFilter size={16} />,
      },
    ];

  return (
    <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">

      {/* HEADER */}
      <div className="mb-8 flex flex-col justify-between gap-5 pl-12 sm:flex-row sm:items-center lg:pl-0">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Kompetisi
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Kelola informasi, gambar, dan status seluruh kompetisi.
          </p>
        </div>

        <Link
          href="/admin/dashboard/competitions/create"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700"
        >
          <Plus size={18} />
          Buat Kompetisi
        </Link>
      </div>

      {/* SUMMARY CARDS */}
      <div className="mb-7 grid grid-cols-2 gap-3 sm:grid-cols-4">

        {/* TOTAL */}
        <button
          type="button"
          onClick={() => setActiveFilter("all")}
          className={`rounded-2xl border p-4 text-left transition hover:-translate-y-0.5 hover:shadow-md ${activeFilter === "all"
            ? "border-blue-500 bg-blue-50 ring-1 ring-blue-500"
            : "border-slate-200 bg-white"
            }`}
        >
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500">
              Total Kompetisi
            </p>
            <Trophy size={19} className="text-blue-500" />
          </div>

          <p className="mt-2 text-2xl font-bold text-slate-900">
            {totalCompetitions}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Lihat semua kompetisi
          </p>
        </button>

        {/* PENDAFTARAN DIBUKA */}
        <button
          type="button"
          onClick={() => setActiveFilter("open")}
          className={`rounded-2xl border p-4 text-left transition hover:-translate-y-0.5 hover:shadow-md ${activeFilter === "open"
            ? "border-emerald-500 bg-emerald-50 ring-1 ring-emerald-500"
            : "border-slate-200 bg-white"
            }`}
        >
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500">
              Pendaftaran Dibuka
            </p>
            <Users size={19} className="text-emerald-500" />
          </div>

          <p className="mt-2 text-2xl font-bold text-emerald-600">
            {openCompetitions}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Lihat pendaftaran aktif
          </p>
        </button>

        {/* AKAN DATANG */}
        <button
          type="button"
          onClick={() => setActiveFilter("upcoming")}
          className={`rounded-2xl border p-4 text-left transition hover:-translate-y-0.5 hover:shadow-md ${activeFilter === "upcoming"
            ? "border-amber-500 bg-amber-50 ring-1 ring-amber-500"
            : "border-slate-200 bg-white"
            }`}
        >
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500">
              Akan Datang
            </p>
            <CalendarDays size={19} className="text-amber-500" />
          </div>

          <p className="mt-2 text-2xl font-bold text-amber-600">
            {upcomingCompetitions}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Lihat acara mendatang
          </p>
        </button>

        {/* SELESAI */}
        <button
          type="button"
          onClick={() => setActiveFilter("completed")}
          className={`rounded-2xl border p-4 text-left transition hover:-translate-y-0.5 hover:shadow-md ${activeFilter === "completed"
            ? "border-slate-500 bg-slate-100 ring-1 ring-slate-500"
            : "border-slate-200 bg-white"
            }`}
        >
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500">
              Selesai
            </p>
            <CheckCircle2 size={19} className="text-slate-500" />
          </div>

          <p className="mt-2 text-2xl font-bold text-slate-600">
            {completedCompetitions}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Lihat arsip kompetisi
          </p>
        </button>

      </div>

      {/* FILTER BUTTONS */}
      <div className="mb-5">
        <p className="mb-3 text-sm font-semibold text-slate-700">
          Filter berdasarkan status
        </p>

        <div className="flex flex-wrap gap-2">
          {filterButtons.map((button) => (
            <button
              key={button.value}
              type="button"
              onClick={() => setActiveFilter(button.value)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${activeFilter === button.value
                ? "bg-slate-900 text-white shadow-sm"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
            >
              {button.icon}
              {button.label}
            </button>
          ))}
        </div>
      </div>

      {/* SEARCH */}
      <div className="mb-5 flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
        <Search size={19} className="shrink-0 text-slate-400" />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari nama atau kategori kompetisi..."
          className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
        />
      </div>

      {/* COMPETITION LIST */}
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-800">
          {getFilterTitle()}
        </h2>

        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
          {filteredItems.length} kompetisi
        </span>
      </div>

      <div className="space-y-4">

        {/* LOADING */}
        {loading && (
          <div className="rounded-2xl border border-slate-200 bg-white py-16 text-center text-sm text-slate-500">
            Memuat data kompetisi...
          </div>
        )}

        {/* ERROR */}
        {error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* EMPTY */}
        {!loading && !error && filteredItems.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
            <ImageIcon
              className="mx-auto mb-3 text-slate-300"
              size={35}
            />

            <p className="font-semibold text-slate-700">
              {search
                ? "Kompetisi tidak ditemukan."
                : "Belum ada kompetisi pada kategori ini."}
            </p>

            <p className="mt-1 text-sm text-slate-400">
              {search
                ? "Coba gunakan kata kunci lain."
                : "Pilih kategori lain untuk melihat kompetisi."}
            </p>
          </div>
        )}

        {/* CARDS */}
        {!loading &&
          !error &&
          filteredItems.map((item) => (
            <CompetitionCard
              key={item.id}
              competition={{
                id: item.id,
                name: item.name,
                description: item.description,
                category: item.category,
                participants: 0,
                quota: item.quota,
                registration_fee: item.registration_fee,
                registration_start: item.registration_start,
                registration_end: item.registration_end,
                event_start: item.event_start,
                event_end: item.event_end,
                is_open: item.is_open,
                is_completed: item.is_completed,
                card_image: item.card_image,
              }}
            />
          ))}

      </div>
    </div>
  );
}
