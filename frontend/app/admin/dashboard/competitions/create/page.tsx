
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import ImageCropper from "@/components/ImageCropper";

const API_URL = (
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"
).replace(/\/+$/, "");

type LocationType = "offline" | "online";
type CropType = "card" | "header";

const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-black placeholder:text-slate-400 outline-none focus:border-emerald-500";

export default function CreateCompetitionPage() {
    const router = useRouter();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [form, setForm] = useState({
        name: "",
        category: "",

        registration_start: "",
        registration_end: "",

        event_start: "",
        event_end: "",

        registration_fee: "",
        quota: "",
        description: "",

        location_type: "offline" as LocationType,

        location_name: "",
        location_address: "",
        location_city: "",
        location_room: "",

        online_platform: "",
        online_link: "",
    });

    // State gambar
    const [cardImage, setCardImage] = useState<File | null>(null);
    const [headerImage, setHeaderImage] = useState<File | null>(null);

    const [cardPreview, setCardPreview] = useState("");
    const [headerPreview, setHeaderPreview] = useState("");

    const [cropImage, setCropImage] = useState("");
    const [cropType, setCropType] = useState<CropType | null>(null);

    // Membersihkan URL preview
    useEffect(() => {
        return () => {
            if (cardPreview.startsWith("blob:")) {
                URL.revokeObjectURL(cardPreview);
            }

            if (headerPreview.startsWith("blob:")) {
                URL.revokeObjectURL(headerPreview);
            }
        };
    }, [cardPreview, headerPreview]);

    useEffect(() => {
        return () => {
            if (cropImage.startsWith("blob:")) {
                URL.revokeObjectURL(cropImage);
            }
        };
    }, [cropImage]);

    // Mengubah data form
    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => {
        const { name, value } = e.target;

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    // Memilih gambar
    const handleImageSelect = (
        e: React.ChangeEvent<HTMLInputElement>,
        type: CropType
    ) => {
        const file = e.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            setError("File harus berupa gambar.");
            e.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError("Ukuran gambar maksimal 5 MB.");
            e.target.value = "";
            return;
        }

        setError("");

        setCropImage(URL.createObjectURL(file));
        setCropType(type);

        e.target.value = "";
    };

    // Menyimpan hasil crop
    const handleCropSave = (file: File) => {
        const preview = URL.createObjectURL(file);

        if (cropType === "card") {
            setCardImage(file);
            setCardPreview(preview);
        }

        if (cropType === "header") {
            setHeaderImage(file);
            setHeaderPreview(preview);
        }

        setCropImage("");
        setCropType(null);
    };

    // Submit form
    const handleSubmit = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        setLoading(true);
        setError("");
        setSuccess("");

        try {
            // Validasi periode pendaftaran
            if (
                form.registration_end < form.registration_start
            ) {
                throw new Error(
                    "Tanggal akhir pendaftaran tidak boleh sebelum tanggal mulai."
                );
            }

            // Validasi periode kompetisi
            if (form.event_end < form.event_start) {
                throw new Error(
                    "Tanggal selesai kompetisi tidak boleh sebelum tanggal mulai."
                );
            }

            // Pendaftaran harus selesai sebelum acara dimulai
            if (form.registration_end > form.event_start) {
                throw new Error(
                    "Tanggal akhir pendaftaran harus sebelum atau sama dengan tanggal mulai kompetisi."
                );
            }

            // Validasi kuota
            if (Number(form.quota) <= 0) {
                throw new Error("Kuota harus lebih dari 0.");
            }

            // Validasi biaya
            if (
                form.registration_fee === "" ||
                Number(form.registration_fee) < 0
            ) {
                throw new Error(
                    "Biaya pendaftaran tidak boleh kosong atau negatif."
                );
            }

            // Validasi lokasi offline
            if (form.location_type === "offline") {
                if (!form.location_name.trim()) {
                    throw new Error(
                        "Nama tempat penyelenggaraan wajib diisi."
                    );
                }
            }

            // Validasi lokasi online
            if (form.location_type === "online") {
                if (!form.online_platform.trim()) {
                    throw new Error(
                        "Platform online wajib diisi."
                    );
                }

                if (
                    form.online_link &&
                    !/^https?:\/\/.+/i.test(form.online_link)
                ) {
                    throw new Error(
                        "Link acara harus diawali http:// atau https://."
                    );
                }
            }

            // Token admin
            const token = sessionStorage.getItem("adminToken");

            if (!token) {
                router.replace("/admin/login");
                return;
            }

            // Membuat FormData
            const formData = new FormData();

            // Informasi kompetisi
            formData.append("name", form.name);
            formData.append("category", form.category);
            formData.append("description", form.description);

            formData.append(
                "registration_fee",
                form.registration_fee
            );

            formData.append(
                "quota",
                String(Number(form.quota))
            );

            // Periode pendaftaran
            formData.append(
                "registration_start",
                form.registration_start
            );

            formData.append(
                "registration_end",
                form.registration_end
            );

            // Periode penyelenggaraan
            formData.append("event_start", form.event_start);
            formData.append("event_end", form.event_end);

            // Informasi lokasi
            formData.append(
                "location_type",
                form.location_type
            );

            if (form.location_type === "offline") {
                formData.append(
                    "location_name",
                    form.location_name
                );

                formData.append(
                    "location_address",
                    form.location_address
                );

                formData.append(
                    "location_city",
                    form.location_city
                );

                formData.append(
                    "location_room",
                    form.location_room
                );

                // Kosongkan informasi online
                formData.append("online_platform", "");
                formData.append("online_link", "");
            } else {
                formData.append(
                    "online_platform",
                    form.online_platform
                );

                formData.append(
                    "online_link",
                    form.online_link
                );

                // Kosongkan informasi offline
                formData.append("location_name", "");
                formData.append("location_address", "");
                formData.append("location_city", "");
                formData.append("location_room", "");
            }

            // Status awal
            formData.append("is_open", "true");
            formData.append("is_completed", "false");

            // Gambar
            if (cardImage) {
                formData.append("card_image", cardImage);
            }

            if (headerImage) {
                formData.append("header_image", headerImage);
            }

            // Kirim ke Django
            const response = await fetch(
                `${API_URL}/api/competitions/`,
                {
                    method: "POST",
                    headers: {
                        Authorization: `Token ${token}`,
                    },
                    body: formData,
                }
            );

            const data = await response.json().catch(() => ({}));

            if (response.status === 401) {
                sessionStorage.removeItem("adminToken");
                sessionStorage.removeItem("adminUsername");
                sessionStorage.removeItem("adminRole");
                sessionStorage.removeItem("organizerId");
                sessionStorage.removeItem("organizerName");

                router.replace("/admin/login");
                return;
            }

            if (!response.ok) {
                const errorMessage =
                    data.detail ||
                    data.message ||
                    JSON.stringify(data) ||
                    "Gagal menambahkan kompetisi.";

                throw new Error(errorMessage);
            }

            setSuccess("Kompetisi berhasil ditambahkan!");

            setTimeout(() => {
                router.push("/admin/dashboard/competitions");
                router.refresh();
            }, 1000);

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

    return (
        <div className="mx-auto max-w-3xl px-5 py-8 sm:px-8">

            <Link
                href="/admin/dashboard/competitions"
                className="text-sm font-semibold text-emerald-600 hover:underline"
            >
                ← Kembali ke kompetisi
            </Link>

            <h1 className="mt-5 text-2xl font-extrabold text-slate-900">
                Buat Kompetisi
            </h1>

            <p className="mt-1 text-sm text-slate-500">
                Lengkapi informasi, periode, lokasi, dan gambar kompetisi baru.
            </p>

            <form
                onSubmit={handleSubmit}
                className="mt-7 space-y-6 rounded-2xl border border-slate-100 bg-white p-6"
            >

                {/* PESAN */}
                {error && (
                    <div className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-600">
                        {success}
                    </div>
                )}

                {/* INFORMASI KOMPETISI */}
                <div>
                    <h3 className="mb-4 text-lg font-bold text-slate-800">
                        Informasi Kompetisi
                    </h3>

                    <div className="space-y-4">
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Nama Kompetisi
                            </label>

                            <input
                                type="text"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                placeholder="Contoh: National Coding Challenge"
                                className={inputClass}
                                required
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Kategori
                            </label>

                            <input
                                type="text"
                                name="category"
                                value={form.category}
                                onChange={handleChange}
                                placeholder="Contoh: Technology"
                                className={inputClass}
                                required
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Deskripsi
                            </label>

                            <textarea
                                name="description"
                                value={form.description}
                                onChange={handleChange}
                                rows={4}
                                placeholder="Jelaskan detail kompetisi..."
                                className={inputClass}
                                required
                            />
                        </div>
                    </div>
                </div>

                <div className="border-t border-slate-100" />

                {/* CARD IMAGE */}
                <div className="space-y-3">
                    <div>
                        <label className="block text-sm font-semibold text-slate-700">
                            Card Image (1:1)
                        </label>

                        <p className="mt-1 text-sm text-slate-500">
                            Gambar persegi untuk kartu kompetisi.
                        </p>
                    </div>

                    {cardPreview ? (
                        <img
                            src={cardPreview}
                            alt="Preview card"
                            className="h-40 w-40 rounded-xl border object-cover"
                        />
                    ) : (
                        <div className="flex h-40 w-40 items-center justify-center rounded-xl border border-dashed text-sm text-slate-400">
                            Belum ada gambar
                        </div>
                    )}

                    <label className="inline-flex cursor-pointer rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                        {cardImage ? "Ganti Gambar" : "Pilih Gambar"}
                        <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) =>
                                handleImageSelect(e, "card")
                            }
                        />
                    </label>
                </div>

                <div className="border-t border-slate-100" />

                {/* HEADER IMAGE */}
                <div className="space-y-3">
                    <div>
                        <label className="block text-sm font-semibold text-slate-700">
                            Header Image (3:1)
                        </label>

                        <p className="mt-1 text-sm text-slate-500">
                            Gambar banner halaman detail kompetisi.
                        </p>
                    </div>

                    {headerPreview ? (
                        <img
                            src={headerPreview}
                            alt="Preview header"
                            className="aspect-[3/1] w-full max-w-xl rounded-xl border object-cover"
                        />
                    ) : (
                        <div className="flex aspect-[3/1] w-full max-w-xl items-center justify-center rounded-xl border border-dashed text-sm text-slate-400">
                            Belum ada gambar
                        </div>
                    )}

                    <label className="inline-flex cursor-pointer rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                        {headerImage ? "Ganti Gambar" : "Pilih Gambar"}
                        <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) =>
                                handleImageSelect(e, "header")
                            }
                        />
                    </label>
                </div>

                {/* POPUP CROP */}
                {cropImage && cropType && (
                    <ImageCropper
                        image={cropImage}
                        aspect={cropType === "card" ? 1 : 3}
                        title={
                            cropType === "card"
                                ? "Card Image (1:1)"
                                : "Header Image (3:1)"
                        }
                        onCancel={() => {
                            setCropImage("");
                            setCropType(null);
                        }}
                        onSave={handleCropSave}
                    />
                )}

                <div className="border-t border-slate-100" />

                {/* PERIODE PENDAFTARAN */}
                <div className="space-y-4">
                    <h3 className="text-lg font-bold text-slate-800">
                        Periode Pendaftaran
                    </h3>

                    <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Mulai Pendaftaran
                            </label>

                            <input
                                type="date"
                                name="registration_start"
                                value={form.registration_start}
                                onChange={handleChange}
                                max={form.registration_end || undefined}
                                className={inputClass}
                                required
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Akhir Pendaftaran
                            </label>

                            <input
                                type="date"
                                name="registration_end"
                                value={form.registration_end}
                                onChange={handleChange}
                                min={form.registration_start || undefined}
                                max={form.event_start || undefined}
                                className={inputClass}
                                required
                            />
                        </div>
                    </div>
                </div>

                {/* PERIODE PENYELENGGARAAN */}
                <div className="space-y-4">
                    <h3 className="text-lg font-bold text-slate-800">
                        Periode Penyelenggaraan
                    </h3>

                    <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Mulai Kompetisi
                            </label>

                            <input
                                type="date"
                                name="event_start"
                                value={form.event_start}
                                onChange={handleChange}
                                min={form.registration_end || undefined}
                                max={form.event_end || undefined}
                                className={inputClass}
                                required
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Selesai Kompetisi
                            </label>

                            <input
                                type="date"
                                name="event_end"
                                value={form.event_end}
                                onChange={handleChange}
                                min={form.event_start || undefined}
                                className={inputClass}
                                required
                            />
                        </div>
                    </div>
                </div>

                <div className="border-t border-slate-100" />

                {/* LOKASI KOMPETISI */}
                <div className="space-y-5">
                    <div>
                        <h3 className="text-lg font-bold text-slate-800">
                            Lokasi Penyelenggaraan
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                            Tentukan lokasi berlangsungnya kompetisi.
                        </p>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Jenis Penyelenggaraan
                        </label>

                        <select
                            name="location_type"
                            value={form.location_type}
                            onChange={handleChange}
                            className={inputClass}
                        >
                            <option value="offline">
                                Offline (Tatap Muka)
                            </option>

                            <option value="online">
                                Online (Daring)
                            </option>
                        </select>
                    </div>

                    {form.location_type === "offline" ? (
                        <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
                            <h4 className="font-semibold text-slate-800">
                                Informasi Lokasi Offline
                            </h4>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    Nama Tempat / Gedung
                                </label>

                                <input
                                    type="text"
                                    name="location_name"
                                    value={form.location_name}
                                    onChange={handleChange}
                                    placeholder="Contoh: Universitas Brawijaya"
                                    className={inputClass}
                                    required
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    Alamat Lengkap
                                </label>

                                <textarea
                                    name="location_address"
                                    value={form.location_address}
                                    onChange={handleChange}
                                    rows={3}
                                    placeholder="Masukkan alamat lokasi acara..."
                                    className={inputClass}
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    Kota
                                </label>

                                <input
                                    type="text"
                                    name="location_city"
                                    value={form.location_city}
                                    onChange={handleChange}
                                    placeholder="Contoh: Malang"
                                    className={inputClass}
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    Gedung / Ruangan
                                </label>

                                <input
                                    type="text"
                                    name="location_room"
                                    value={form.location_room}
                                    onChange={handleChange}
                                    placeholder="Contoh: Gedung A, Aula Lantai 2"
                                    className={inputClass}
                                />
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
                            <h4 className="font-semibold text-slate-800">
                                Informasi Lokasi Online
                            </h4>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    Platform
                                </label>

                                <input
                                    type="text"
                                    name="online_platform"
                                    value={form.online_platform}
                                    onChange={handleChange}
                                    placeholder="Zoom, Google Meet, Discord..."
                                    className={inputClass}
                                    required
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    Link Acara
                                </label>

                                <input
                                    type="url"
                                    name="online_link"
                                    value={form.online_link}
                                    onChange={handleChange}
                                    placeholder="https://..."
                                    className={inputClass}
                                />
                            </div>
                        </div>
                    )}
                </div>

                <div className="border-t border-slate-100" />

                {/* BIAYA DAN KUOTA */}
                <div className="space-y-4">
                    <h3 className="text-lg font-bold text-slate-800">
                        Biaya dan Kuota
                    </h3>

                    <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Biaya Pendaftaran (Rp)
                            </label>

                            <input
                                type="number"
                                name="registration_fee"
                                value={form.registration_fee}
                                onChange={handleChange}
                                placeholder="Contoh: 50000"
                                min="0"
                                className={inputClass}
                                required
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Kuota Peserta
                            </label>

                            <input
                                type="number"
                                name="quota"
                                value={form.quota}
                                onChange={handleChange}
                                placeholder="Contoh: 100"
                                min="1"
                                className={inputClass}
                                required
                            />
                        </div>
                    </div>
                </div>

                {/* STATUS AWAL */}
                <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4">
                    <h4 className="font-semibold text-emerald-800">
                        Status Awal Kompetisi
                    </h4>

                    <p className="mt-2 text-sm text-emerald-700">
                        Kompetisi baru akan dibuat dengan status:
                    </p>

                    <ul className="mt-2 list-inside list-disc text-sm text-emerald-700">
                        <li>Pendaftaran dibuka</li>
                        <li>Kompetisi belum selesai</li>
                    </ul>
                </div>

                {/* TOMBOL */}
                <div className="flex flex-col gap-3 pt-3 sm:flex-row">
                    <button
                        type="submit"
                        disabled={loading}
                        className="rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {loading
                            ? "Menyimpan..."
                            : "Simpan Kompetisi"}
                    </button>

                    <Link
                        href="/admin/dashboard/competitions"
                        className="rounded-xl border border-slate-300 px-6 py-3 text-center text-sm font-semibold text-slate-600 hover:bg-slate-50"
                    >
                        Batal
                    </Link>
                </div>

            </form>
        </div>
    );
}
