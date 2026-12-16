
"use client";

// import tabel
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";



import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000"
).replace(/\/$/, "");

interface Competition {
  id: number;
  name: string;
  category?: string;
}

interface Member {
  name: string;
  email: string;
}

interface Registration {
  id: number;
  competition: number;
  team_name: string;
  leader_name: string;
  leader_email: string;
  leader_phone: string;
  registration_code: string;
  status: string;
  registered_at: string;
  members: Member[];
}

export default function RegistrationsPage() {
  const router = useRouter();

  const [competitions, setCompetitions] = useState<Competition[]>([]);
  const [registrations, setRegistrations] = useState<Registration[]>([]);

  const [selectedCompetition, setSelectedCompetition] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedRegistration, setSelectedRegistration] =
    useState<Registration | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchData() {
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
          "Content-Type": "application/json",
        };

        const [competitionResponse, registrationResponse] =
          await Promise.all([
            fetch(`${API_URL}/api/competitions/`, { headers }),
            fetch(`${API_URL}/api/registrations/admin/`, { headers }),
          ]);

        if (
          competitionResponse.status === 401 ||
          competitionResponse.status === 403 ||
          registrationResponse.status === 401 ||
          registrationResponse.status === 403
        ) {
          sessionStorage.removeItem("adminToken");
          router.replace("/admin/login");
          return;
        }

        if (!competitionResponse.ok || !registrationResponse.ok) {
          throw new Error("Gagal mengambil data dari server.");
        }

        const competitionData = await competitionResponse.json();
        const registrationData = await registrationResponse.json();

        setCompetitions(
          Array.isArray(competitionData)
            ? competitionData
            : competitionData.results || []
        );

        setRegistrations(
          Array.isArray(registrationData)
            ? registrationData
            : registrationData.results || []
        );
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Terjadi kesalahan saat mengambil data."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [router]);

  // Filter berdasarkan kompetisi
  const filteredRegistrations = useMemo(() => {
    return registrations.filter((registration) => {
      const matchCompetition =
        selectedCompetition === "all" ||
        String(registration.competition) === selectedCompetition;

      const keyword = search.toLowerCase();

      const matchSearch =
        registration.team_name?.toLowerCase().includes(keyword) ||
        registration.leader_name?.toLowerCase().includes(keyword) ||
        registration.registration_code?.toLowerCase().includes(keyword);

      return matchCompetition && matchSearch;
    });
  }, [registrations, selectedCompetition, search]);

  // Statistik mengikuti filter kompetisi
  const totalRegistrations = filteredRegistrations.length;

  const pendingCount = filteredRegistrations.filter(
    (item) => item.status.toLowerCase() === "pending"
  ).length;

  const verifiedCount = filteredRegistrations.filter((item) =>
    ["paid", "verified", "confirmed", "success"].includes(
      item.status.toLowerCase()
    )
  ).length;

  const getCompetitionName = (id: number) => {
    return (
      competitions.find((competition) => competition.id === id)?.name ||
      "Kompetisi tidak ditemukan"
    );
  };

  const getStatus = (status: string) => {
    const value = status.toLowerCase();

    if (["paid", "verified", "confirmed", "success"].includes(value)) {
      return {
        label: "Terverifikasi",
        style: "bg-emerald-50 text-emerald-700",
      };
    }

    if (value === "pending") {
      return {
        label: "Menunggu",
        style: "bg-amber-50 text-amber-700",
      };
    }

    if (["cancelled", "canceled"].includes(value)) {
      return {
        label: "Dibatalkan",
        style: "bg-rose-50 text-rose-700",
      };
    }

    if (value === "expired") {
      return {
        label: "Kedaluwarsa",
        style: "bg-slate-100 text-slate-600",
      };
    }

    return {
      label: status,
      style: "bg-slate-100 text-slate-600",
    };
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };



  // Data export hanya untuk kompetisi yang dipilih.
  // Tidak mengikuti pencarian agar seluruh peserta lomba ikut tercetak.
  const exportRegistrations = registrations.filter(
    (registration) =>
      selectedCompetition !== "all" &&
      String(registration.competition) === selectedCompetition
  );

  const selectedCompetitionName = getCompetitionName(
    Number(selectedCompetition)
  );

  const getFileName = (extension: string) => {
    const safeName = selectedCompetitionName
      .replace(/[^a-zA-Z0-9]+/g, "_")
      .replace(/^_|_$/g, "");

    return `TournamentHub_${safeName}.${extension}`;
  };

  // EXPORT EXCEL
  const exportExcel = () => {
    if (selectedCompetition === "all") return;

    const data = exportRegistrations.map((item, index) => ({
      No: index + 1,
      "Kode Registrasi": item.registration_code,
      "Nama Tim": item.team_name,
      "Ketua Tim": item.leader_name,
      Email: item.leader_email,
      Telepon: item.leader_phone,
      "Jumlah Anggota": (item.members || []).length + 1,
      "Nama Anggota": (item.members || [])
        .map((member) => member.name)
        .join(", "),
      Kompetisi: selectedCompetitionName,
      Status: getStatus(item.status).label,
      "Tanggal Daftar": formatDate(item.registered_at),
    }));

    const worksheet = XLSX.utils.json_to_sheet(data);

    worksheet["!cols"] = [
      { wch: 6 },
      { wch: 22 },
      { wch: 22 },
      { wch: 22 },
      { wch: 28 },
      { wch: 18 },
      { wch: 16 },
      { wch: 40 },
      { wch: 25 },
      { wch: 18 },
      { wch: 18 },
    ];

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Data Peserta"
    );

    XLSX.writeFile(workbook, getFileName("xlsx"));
  };

  // EXPORT PDF
  const exportPDF = () => {
    if (selectedCompetition === "all") return;

    const doc = new jsPDF({
      orientation: "landscape",
      unit: "mm",
      format: "a4",
    });

    doc.setFontSize(18);
    doc.setFont("helvetica", "bold");

    doc.text("TOURNAMENTHUB", 14, 18);

    doc.setFontSize(13);
    doc.setFont("helvetica", "normal");

    doc.text(
      `Laporan Pendaftaran - ${selectedCompetitionName}`,
      14,
      27
    );

    doc.setFontSize(9);

    doc.text(
      `Total Pendaftaran: ${exportRegistrations.length} Tim`,
      14,
      34
    );

    doc.text(
      `Tanggal Cetak: ${new Date().toLocaleDateString("id-ID")}`,
      14,
      40
    );

    const tableData = exportRegistrations.map((item, index) => [
      String(index + 1),
      item.registration_code,
      item.team_name,
      item.leader_name,
      (item.members || [])
        .map((member) => member.name)
        .join(", ") || "-",
      String((item.members || []).length + 1),
      getStatus(item.status).label,
    ]);

    autoTable(doc, {
      startY: 46,
      head: [[
        "No",
        "Kode Registrasi",
        "Nama Tim",
        "Ketua Tim",
        "Anggota Tim",
        "Jumlah",
        "Status",
      ]],
      body: tableData,
      theme: "grid",
      styles: {
        fontSize: 8,
        cellPadding: 3,
        overflow: "linebreak",
      },
      headStyles: {
        fillColor: [109, 40, 217],
        textColor: 255,
        fontStyle: "bold",
      },
      alternateRowStyles: {
        fillColor: [245, 243, 255],
      },
      columnStyles: {
        0: { cellWidth: 10 },
        1: { cellWidth: 35 },
        2: { cellWidth: 38 },
        3: { cellWidth: 38 },
        4: { cellWidth: 75 },
        5: { cellWidth: 17 },
        6: { cellWidth: 30 },
      },
      margin: {
        left: 14,
        right: 14,
      },
    });

    doc.save(getFileName("pdf"));
  };


  return (
    <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">

      {/* Header */}
      <div className="mb-8 pl-12 lg:pl-0">
        <p className="text-xs font-bold uppercase tracking-widest text-violet-600">
          Tournament Management
        </p>

        <h1 className="mt-2 text-2xl font-extrabold text-slate-900">
          Registrations
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Kelola data tim, anggota, dan pendaftaran setiap kompetisi.
        </p>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-5 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          {error}
        </div>
      )}

      {/* Competition Filter */}
      <div className="mb-6 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">

        <div className="mb-3">
          <h2 className="font-bold text-slate-800">
            Pilih Kompetisi
          </h2>

          <p className="mt-1 text-xs text-slate-500">
            Tampilkan peserta berdasarkan kompetisi yang diikuti.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">

          <select
            value={selectedCompetition}
            onChange={(e) => setSelectedCompetition(e.target.value)}
            disabled={loading}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100 sm:max-w-sm"
          >
            <option value="all">Semua Kompetisi</option>

            {competitions.map((competition) => (
              <option key={competition.id} value={String(competition.id)}>
                {competition.name}
              </option>
            ))}
          </select>

          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Cari nama tim, ketua, atau kode..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            />
          </div>

        </div>
      </div>

      {/* Statistics */}
      <div className="mb-6 grid gap-4 sm:grid-cols-3">

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">
            Total Pendaftaran
          </p>

          <p className="mt-3 text-3xl font-extrabold text-slate-900">
            {loading ? "..." : totalRegistrations}
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Sesuai kompetisi terpilih
          </p>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">
            Menunggu Pembayaran
          </p>

          <p className="mt-3 text-3xl font-extrabold text-amber-500">
            {loading ? "..." : pendingCount}
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Status pending
          </p>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">
            Terverifikasi
          </p>

          <p className="mt-3 text-3xl font-extrabold text-emerald-600">
            {loading ? "..." : verifiedCount}
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Pembayaran berhasil
          </p>
        </div>

      </div>

      {/* Registration Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">


        <div className="flex flex-col gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center lg:justify-between">

          <div>
            <h2 className="font-bold text-slate-800">
              Data Peserta
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              {selectedCompetition === "all"
                ? "Seluruh kompetisi"
                : getCompetitionName(Number(selectedCompetition))}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">

            <span className="rounded-lg bg-violet-50 px-3 py-2 text-xs font-bold text-violet-700">
              {filteredRegistrations.length} Pendaftaran
            </span>

            <button
              onClick={exportExcel}
              disabled={selectedCompetition === "all" || exportRegistrations.length === 0}
              className="flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span>↓</span>
              Export Excel
            </button>

            <button
              onClick={exportPDF}
              disabled={selectedCompetition === "all" || exportRegistrations.length === 0}
              className="flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span>↓</span>
              Export PDF
            </button>

          </div>

        </div>


        <div className="overflow-x-auto">

          <table className="w-full min-w-[850px] text-left text-sm">

            <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-5 py-4">Kode Registrasi</th>
                <th className="px-5 py-4">Nama Tim</th>
                <th className="px-5 py-4">Ketua Tim</th>
                <th className="px-5 py-4">Anggota</th>
                <th className="px-5 py-4">Kompetisi</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Detail</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">

              {loading ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    Memuat data pendaftaran...
                  </td>
                </tr>
              ) : filteredRegistrations.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center">
                    <p className="font-semibold text-slate-600">
                      Belum ada pendaftaran
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Data peserta tidak ditemukan untuk filter ini.
                    </p>
                  </td>
                </tr>
              ) : (
                filteredRegistrations.map((registration) => {
                  const status = getStatus(registration.status);

                  return (
                    <tr
                      key={registration.id}
                      className="transition hover:bg-slate-50"
                    >
                      <td className="px-5 py-4 font-semibold text-violet-700">
                        {registration.registration_code}
                      </td>

                      <td className="px-5 py-4 font-bold text-slate-800">
                        {registration.team_name}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {registration.leader_name}
                      </td>

                      <td className="px-5 py-4">
                        <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600">
                          {(registration.members || []).length + 1} Orang
                        </span>
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {getCompetitionName(registration.competition)}
                      </td>

                      <td className="px-5 py-4">
                        <span className={`rounded-full px-3 py-1.5 text-xs font-bold ${status.style}`}>
                          {status.label}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <button
                          onClick={() => setSelectedRegistration(registration)}
                          className="rounded-lg bg-violet-50 px-3 py-2 text-xs font-bold text-violet-700 transition hover:bg-violet-100"
                        >
                          Detail
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}

            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-100 px-5 py-4 text-xs text-slate-400">
          Menampilkan {filteredRegistrations.length} data pendaftaran.
        </div>

      </div>

      {/* Registration Detail Modal */}
      {selectedRegistration && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
          onClick={() => setSelectedRegistration(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="mb-6 flex items-start justify-between">

              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-violet-600">
                  Registration Detail
                </p>

                <h2 className="mt-2 text-xl font-extrabold text-slate-900">
                  {selectedRegistration.team_name}
                </h2>

                <p className="mt-1 text-xs text-slate-400">
                  {selectedRegistration.registration_code}
                </p>
              </div>

              <button
                onClick={() => setSelectedRegistration(null)}
                className="rounded-lg bg-slate-100 px-3 py-2 text-slate-600 hover:bg-slate-200"
              >
                ✕
              </button>

            </div>

            <div className="mb-5 rounded-xl bg-violet-50 p-4">
              <p className="text-xs text-violet-500">Kompetisi</p>
              <p className="mt-1 font-bold text-violet-900">
                {getCompetitionName(selectedRegistration.competition)}
              </p>
            </div>

            <div className="space-y-3">

              <h3 className="font-bold text-slate-800">
                Informasi Ketua Tim
              </h3>

              <div className="rounded-xl border border-slate-100 p-4 text-sm">
                <p className="font-bold text-slate-800">
                  {selectedRegistration.leader_name}
                </p>

                <p className="mt-2 text-slate-500">
                  {selectedRegistration.leader_email}
                </p>

                <p className="mt-1 text-slate-500">
                  {selectedRegistration.leader_phone}
                </p>
              </div>

              <h3 className="pt-2 font-bold text-slate-800">
                Anggota Tim
              </h3>

              {(selectedRegistration.members || []).length === 0 ? (
                <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-400">
                  Tidak ada anggota tambahan.
                </p>
              ) : (
                selectedRegistration.members.map((member, index) => (
                  <div
                    key={`${member.email}-${index}`}
                    className="flex items-center gap-3 rounded-xl border border-slate-100 p-4"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-100 text-sm font-bold text-violet-700">
                      {index + 1}
                    </div>

                    <div>
                      <p className="text-sm font-bold text-slate-800">
                        {member.name}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {member.email}
                      </p>
                    </div>
                  </div>
                ))
              )}

              <h3 className="pt-2 font-bold text-slate-800">
                Informasi Pendaftaran
              </h3>

              <div className="rounded-xl border border-slate-100 p-4 text-sm">

                <div className="flex justify-between gap-3">
                  <span className="text-slate-500">Tanggal daftar</span>
                  <span className="font-semibold text-slate-800">
                    {formatDate(selectedRegistration.registered_at)}
                  </span>
                </div>

                <div className="mt-4 flex justify-between gap-3">
                  <span className="text-slate-500">Status</span>
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${getStatus(selectedRegistration.status).style}`}>
                    {getStatus(selectedRegistration.status).label}
                  </span>
                </div>

              </div>

            </div>

            <button
              onClick={() => setSelectedRegistration(null)}
              className="mt-6 w-full rounded-xl bg-violet-600 py-3 text-sm font-bold text-white transition hover:bg-violet-700"
            >
              Tutup Detail
            </button>

          </div>
        </div>
      )}

    </div>
  );
}
