
import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
    ArrowLeft,
    Pencil,
    Trophy,
    CalendarDays,
    Users,
    Wallet,
    Hash,
    Clock,
    Image as ImageIcon,
    MapPin,
    Globe,
    Building2,
    Monitor,
    CheckCircle2,
    XCircle,
    Link as LinkIcon,
} from "lucide-react";

const API_URL = (
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"
).replace(/\/+$/, "");

type Competition = {
    id: number;
    name: string;
    description: string;
    category: string;

    registration_fee: string | number;
    quota: number;

    registration_start: string | null;
    registration_end: string | null;

    event_start: string;
    event_end: string;

    location_type: "offline" | "online";

    location_name: string | null;
    location_address: string | null;
    location_city: string | null;
    location_room: string | null;

    online_platform: string | null;
    online_link: string | null;

    is_open: boolean;
    is_completed: boolean;

    created_at: string;

    header_image?: string | null;
    card_image?: string | null;
};

function getImageUrl(path?: string | null) {
    if (!path) return null;

    if (
        path.startsWith("http://") ||
        path.startsWith("https://")
    ) {
        return path;
    }

    return `${API_URL}${path.startsWith("/") ? "" : "/"}${path}`;
}

function formatDate(date?: string | null) {
    if (!date) return "-";

    const parsed = new Date(`${date}T00:00:00`);

    if (Number.isNaN(parsed.getTime())) return "-";

    return parsed.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
}

function formatRupiah(amount: string | number) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(Number(amount));
}

function InfoItem({
    icon,
    label,
    value,
}: {
    icon: React.ReactNode;
    label: string;
    value: string;
}) {
    return (
        <div className="flex items-start gap-3">
            <div className="rounded-xl bg-slate-50 p-2.5 text-slate-600">
                {icon}
            </div>

            <div className="min-w-0">
                <p className="text-xs text-slate-500">
                    {label}
                </p>

                <p className="mt-1 break-words font-bold text-slate-900">
                    {value || "-"}
                </p>
            </div>
        </div>
    );
}

function LoadingDetail() {
    return (
        <div className="mx-auto max-w-5xl px-5 py-8 sm:px-8">
            <div className="mb-6 h-10 w-32 animate-pulse rounded-xl bg-slate-200" />

            <div className="aspect-[3/1] w-full animate-pulse rounded-3xl bg-slate-200" />

            <div className="mt-7 grid gap-6 lg:grid-cols-3">
                <div className="space-y-6 lg:col-span-2">
                    <div className="h-48 animate-pulse rounded-2xl bg-slate-200" />
                    <div className="h-40 animate-pulse rounded-2xl bg-slate-200" />
                </div>

                <div className="h-64 animate-pulse rounded-2xl bg-slate-200" />
            </div>
        </div>
    );
}

async function CompetitionDetailContent({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    await connection();

    const { id } = await params;

    if (!/^\d+$/.test(id)) {
        notFound();
    }

    let response: Response;

    try {
        response = await fetch(
            `${API_URL}/api/competitions/${id}/`,
            {
                cache: "no-store",
            }
        );
    } catch (error) {
        console.error("Gagal menghubungi backend:", error);

        throw new Error(
            "Tidak dapat terhubung ke server Django. Pastikan backend berjalan."
        );
    }

    if (response.status === 404) {
        notFound();
    }

    if (!response.ok) {
        console.error(
            "API detail kompetisi error:",
            response.status,
            response.statusText
        );

        throw new Error("Gagal mengambil detail kompetisi.");
    }

    const competition: Competition = await response.json();

    const headerImage = getImageUrl(competition.header_image);
    const cardImage = getImageUrl(competition.card_image);

    const isOffline = competition.location_type === "offline";

    return (
        <div className="mx-auto max-w-5xl px-5 py-8 sm:px-8">

            {/* NAVIGASI */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

                <Link
                    href="/admin/dashboard/competitions"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
                >
                    <ArrowLeft size={17} />
                    Kembali
                </Link>

                {competition.is_completed ? (
                    <button
                        type="button"
                        disabled
                        title="Kompetisi sudah selesai dan tidak dapat diedit"
                        className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg bg-gray-300 px-4 py-2 text-sm font-semibold text-gray-500 opacity-70"
                    >
                        <Pencil size={16} />
                        Kompetisi Selesai
                    </button>
                ) : (
                    <Link
                        href={`/admin/dashboard/competitions/${competition.id}/edit`}
                        className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                        <Pencil size={16} />
                        Edit Kompetisi
                    </Link>
                )}
            </div>

            {/* HEADER BANNER */}
            <div className="relative aspect-[3/1] w-full overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-700 via-blue-700 to-emerald-600 shadow-lg">

                {headerImage ? (
                    <img
                        src={headerImage}
                        alt={`Banner ${competition.name}`}
                        className="absolute inset-0 h-full w-full object-cover"
                    />
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                        <Trophy
                            size={100}
                            className="text-white/20"
                        />
                    </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/45 to-slate-950/10" />

                <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-8">

                    <div className="mb-3 flex flex-wrap items-center gap-2">

                        <span className="rounded-full border border-white/20 bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                            {competition.category}
                        </span>

                        <span
                            className={`rounded-full px-3 py-1 text-xs font-bold ${competition.is_open
                                    ? "bg-emerald-400 text-emerald-950"
                                    : "bg-red-400 text-red-950"
                                }`}
                        >
                            {competition.is_open
                                ? "Pendaftaran Dibuka"
                                : "Pendaftaran Ditutup"}
                        </span>

                        <span
                            className={`rounded-full px-3 py-1 text-xs font-bold ${competition.is_completed
                                    ? "bg-blue-300 text-blue-950"
                                    : "bg-amber-300 text-amber-950"
                                }`}
                        >
                            {competition.is_completed
                                ? "Kompetisi Selesai"
                                : "Belum Selesai"}
                        </span>
                    </div>

                    <h1 className="max-w-2xl text-xl font-extrabold leading-tight text-white sm:text-3xl">
                        {competition.name}
                    </h1>

                    <p className="mt-2 text-xs text-white/75 sm:text-sm">
                        Detail informasi kompetisi
                    </p>
                </div>
            </div>

            {/* KONTEN */}
            <div className="mt-7 grid gap-6 lg:grid-cols-3">

                {/* KOLOM KIRI */}
                <div className="space-y-6 lg:col-span-2">

                    {/* DESKRIPSI */}
                    <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-7">

                        <div className="mb-4 flex items-center gap-3">

                            <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
                                <Trophy size={21} />
                            </div>

                            <div>
                                <h2 className="font-bold text-slate-900">
                                    Deskripsi Kompetisi
                                </h2>

                                <p className="text-xs text-slate-400">
                                    Informasi tentang perlombaan
                                </p>
                            </div>
                        </div>

                        <p className="whitespace-pre-line text-sm leading-7 text-slate-600">
                            {competition.description ||
                                "Belum ada deskripsi kompetisi."}
                        </p>
                    </section>

                    {/* JADWAL */}
                    <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-7">

                        <div className="mb-5 flex items-center gap-3">

                            <div className="rounded-xl bg-violet-50 p-2.5 text-violet-600">
                                <CalendarDays size={21} />
                            </div>

                            <div>
                                <h2 className="font-bold text-slate-900">
                                    Jadwal Kompetisi
                                </h2>

                                <p className="text-xs text-slate-400">
                                    Periode pendaftaran dan pelaksanaan
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">

                            {/* PENDAFTARAN */}
                            <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-4">

                                <p className="mb-3 text-sm font-bold text-blue-700">
                                    Periode Pendaftaran
                                </p>

                                <div className="grid gap-3 sm:grid-cols-2">

                                    <InfoItem
                                        icon={<CalendarDays size={18} />}
                                        label="Mulai Pendaftaran"
                                        value={formatDate(competition.registration_start)}
                                    />

                                    <InfoItem
                                        icon={<CalendarDays size={18} />}
                                        label="Akhir Pendaftaran"
                                        value={formatDate(competition.registration_end)}
                                    />

                                </div>
                            </div>

                            {/* PELAKSANAAN */}
                            <div className="rounded-xl border border-violet-100 bg-violet-50/50 p-4">

                                <p className="mb-3 text-sm font-bold text-violet-700">
                                    Periode Pelaksanaan
                                </p>

                                <div className="grid gap-3 sm:grid-cols-2">

                                    <InfoItem
                                        icon={<CalendarDays size={18} />}
                                        label="Mulai Kompetisi"
                                        value={formatDate(competition.event_start)}
                                    />

                                    <InfoItem
                                        icon={<CalendarDays size={18} />}
                                        label="Selesai Kompetisi"
                                        value={formatDate(competition.event_end)}
                                    />

                                </div>
                            </div>
                        </div>
                    </section>

                    {/* LOKASI */}
                    <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-7">

                        <div className="mb-5 flex items-center gap-3">

                            <div className="rounded-xl bg-orange-50 p-2.5 text-orange-600">
                                {isOffline ? (
                                    <MapPin size={21} />
                                ) : (
                                    <Globe size={21} />
                                )}
                            </div>

                            <div>
                                <h2 className="font-bold text-slate-900">
                                    Lokasi Penyelenggaraan
                                </h2>

                                <p className="text-xs text-slate-400">
                                    Informasi tempat berlangsungnya kompetisi
                                </p>
                            </div>
                        </div>

                        <div className="mb-5">
                            <span
                                className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold ${isOffline
                                        ? "bg-orange-50 text-orange-700"
                                        : "bg-blue-50 text-blue-700"
                                    }`}
                            >
                                {isOffline ? (
                                    <MapPin size={15} />
                                ) : (
                                    <Globe size={15} />
                                )}

                                {isOffline
                                    ? "Offline (Tatap Muka)"
                                    : "Online (Daring)"}
                            </span>
                        </div>

                        {isOffline ? (
                            <div className="space-y-5">

                                <InfoItem
                                    icon={<Building2 size={19} />}
                                    label="Nama Tempat / Gedung"
                                    value={competition.location_name || "-"}
                                />

                                <InfoItem
                                    icon={<MapPin size={19} />}
                                    label="Alamat Lengkap"
                                    value={competition.location_address || "-"}
                                />

                                <InfoItem
                                    icon={<Globe size={19} />}
                                    label="Kota"
                                    value={competition.location_city || "-"}
                                />

                                <InfoItem
                                    icon={<Building2 size={19} />}
                                    label="Gedung / Ruangan"
                                    value={competition.location_room || "-"}
                                />

                            </div>
                        ) : (
                            <div className="space-y-5">

                                <InfoItem
                                    icon={<Monitor size={19} />}
                                    label="Platform"
                                    value={competition.online_platform || "-"}
                                />

                                <div className="flex items-start gap-3">
                                    <div className="rounded-xl bg-slate-50 p-2.5 text-slate-600">
                                        <LinkIcon size={19} />
                                    </div>

                                    <div className="min-w-0">
                                        <p className="text-xs text-slate-500">
                                            Link Acara
                                        </p>

                                        {competition.online_link ? (
                                            <a
                                                href={competition.online_link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="mt-1 block break-all text-sm font-semibold text-blue-600 hover:underline"
                                            >
                                                {competition.online_link}
                                            </a>
                                        ) : (
                                            <p className="mt-1 font-bold text-slate-900">
                                                Belum tersedia
                                            </p>
                                        )}
                                    </div>
                                </div>

                            </div>
                        )}
                    </section>
                </div>

                {/* KOLOM KANAN */}
                <div className="space-y-6">

                    {/* INFORMASI UTAMA */}
                    <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">

                        <h2 className="mb-5 font-bold text-slate-900">
                            Informasi Kompetisi
                        </h2>

                        <div className="space-y-5">

                            <InfoItem
                                icon={<Wallet size={19} />}
                                label="Biaya Pendaftaran"
                                value={formatRupiah(competition.registration_fee)}
                            />

                            <InfoItem
                                icon={<Users size={19} />}
                                label="Kuota Peserta"
                                value={`${competition.quota} Peserta`}
                            />

                            <InfoItem
                                icon={<Hash size={19} />}
                                label="ID Kompetisi"
                                value={`#${competition.id}`}
                            />

                            <InfoItem
                                icon={<Trophy size={19} />}
                                label="Kategori"
                                value={competition.category}
                            />

                        </div>
                    </section>

                    {/* STATUS */}
                    <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">

                        <h2 className="mb-5 font-bold text-slate-900">
                            Status Kompetisi
                        </h2>

                        <div className="space-y-4">

                            <div className="flex items-center gap-3">
                                {competition.is_open ? (
                                    <CheckCircle2 className="text-emerald-500" size={21} />
                                ) : (
                                    <XCircle className="text-red-500" size={21} />
                                )}

                                <div>
                                    <p className="text-xs text-slate-500">
                                        Pendaftaran
                                    </p>

                                    <p className="text-sm font-bold text-slate-900">
                                        {competition.is_open
                                            ? "Dibuka"
                                            : "Ditutup"}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                {competition.is_completed ? (
                                    <CheckCircle2 className="text-blue-500" size={21} />
                                ) : (
                                    <Clock className="text-amber-500" size={21} />
                                )}

                                <div>
                                    <p className="text-xs text-slate-500">
                                        Penyelenggaraan
                                    </p>

                                    <p className="text-sm font-bold text-slate-900">
                                        {competition.is_completed
                                            ? "Sudah Selesai"
                                            : "Belum Selesai"}
                                    </p>
                                </div>
                            </div>

                        </div>
                    </section>

                    {/* CARD IMAGE */}
                    <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">

                        <div className="mb-4 flex items-center gap-3">

                            <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-600">
                                <ImageIcon size={20} />
                            </div>

                            <div>
                                <h2 className="font-bold text-slate-900">
                                    Card Image
                                </h2>

                                <p className="text-xs text-slate-500">
                                    Gambar kartu kompetisi
                                </p>
                            </div>
                        </div>

                        {cardImage ? (
                            <img
                                src={cardImage}
                                alt={`Card ${competition.name}`}
                                className="aspect-square w-full rounded-xl border border-slate-100 object-cover"
                            />
                        ) : (
                            <div className="flex aspect-square w-full items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50">
                                <div className="text-center text-slate-400">
                                    <ImageIcon size={35} className="mx-auto mb-2" />
                                    <p className="text-sm">
                                        Belum ada card image
                                    </p>
                                </div>
                            </div>
                        )}
                    </section>

                    {/* HEADER IMAGE INFO */}
                    <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">

                        <div className="mb-3 flex items-center gap-3">

                            <div className="rounded-xl bg-orange-50 p-2.5 text-orange-500">
                                <ImageIcon size={20} />
                            </div>

                            <div>
                                <h2 className="font-bold text-slate-900">
                                    Header Image
                                </h2>

                                <p className="text-xs text-slate-500">
                                    Banner kompetisi
                                </p>
                            </div>
                        </div>

                        <p className="text-xs leading-6 text-slate-500">
                            Digunakan sebagai banner pada halaman detail kompetisi.
                            Rasio gambar yang digunakan adalah 3:1.
                        </p>
                    </section>
                </div>
            </div>

            {/* FOOTER */}
            <div className="mt-7 flex flex-wrap items-center gap-2 rounded-xl border border-slate-100 bg-slate-50 px-5 py-4 text-xs text-slate-500">

                <Clock size={15} />

                <span>
                    Dibuat pada{" "}
                    {competition.created_at
                        ? new Date(competition.created_at).toLocaleString("id-ID")
                        : "-"}
                </span>
            </div>
        </div>
    );
}

export default function CompetitionDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    return (
        <Suspense fallback={<LoadingDetail />}>
            <CompetitionDetailContent params={params} />
        </Suspense>
    );
}
