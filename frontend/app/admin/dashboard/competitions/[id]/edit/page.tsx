
"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import ImageCropper from "@/components/ImageCropper";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

interface Competition {
  id: number;
  name: string;
  description: string;
  category: string;
  registration_fee: string;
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

  card_image?: string | null;
  header_image?: string | null;
}

type CropType = "card" | "header";

const fieldClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-black placeholder:text-slate-400 outline-none focus:border-emerald-500";

function getImageUrl(path?: string | null) {
  if (!path) return "";

  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }

  return `${API_URL}${path.startsWith("/") ? "" : "/"}${path}`;
}

function EditCompetitionContent() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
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

    location_type: "offline" as "offline" | "online",

    location_name: "",
    location_address: "",
    location_city: "",
    location_room: "",

    online_platform: "",
    online_link: "",

    is_open: true,
    is_completed: false,
  });

  // Gambar lama dari backend
  const [cardImageUrl, setCardImageUrl] = useState("");
  const [headerImageUrl, setHeaderImageUrl] = useState("");

  // Gambar baru hasil crop
  const [cardImage, setCardImage] = useState<File | null>(null);
  const [headerImage, setHeaderImage] = useState<File | null>(null);

  // Preview gambar
  const [cardPreview, setCardPreview] = useState("");
  const [headerPreview, setHeaderPreview] = useState("");

  // State popup crop
  const [cropImage, setCropImage] = useState("");
  const [cropType, setCropType] = useState<CropType | null>(null);

  // Membersihkan URL preview sementara
  useEffect(() => {
    return () => {
      if (cardPreview.startsWith("blob:")) {
        URL.revokeObjectURL(cardPreview);
      }
    };
  }, [cardPreview]);

  useEffect(() => {
    return () => {
      if (headerPreview.startsWith("blob:")) {
        URL.revokeObjectURL(headerPreview);
      }
    };
  }, [headerPreview]);

  useEffect(() => {
    return () => {
      if (cropImage.startsWith("blob:")) {
        URL.revokeObjectURL(cropImage);
      }
    };
  }, [cropImage]);

  // Mengambil data kompetisi
  useEffect(() => {
    const fetchCompetition = async () => {
      try {
        const token = sessionStorage.getItem("adminToken");

        if (!token) {
          router.replace("/admin/login");
          return;
        }

        const response = await fetch(
          `${API_URL}/api/competitions/${id}/`,
          {
            cache: "no-store",
            headers: {
              Authorization: `Token ${token}`,
            },
          }
        );

        if (response.status === 401) {
          sessionStorage.clear();
          router.replace("/admin/login");
          return;
        }

        if (response.status === 403 || response.status === 404) {
          throw new Error(
            "Kompetisi tidak ditemukan atau akun kamu tidak memiliki akses."
          );
        }

        if (!response.ok) {
          throw new Error("Gagal mengambil data kompetisi.");
        }

        if (!response.ok) {
          throw new Error("Gagal mengambil data kompetisi.");
        }

        const data: Competition = await response.json();

        setForm({
          name: data.name,
          category: data.category,

          registration_start: data.registration_start || "",
          registration_end: data.registration_end || "",

          event_start: data.event_start,
          event_end: data.event_end,

          registration_fee: String(data.registration_fee),
          quota: String(data.quota),
          description: data.description,

          location_type: data.location_type || "offline",

          location_name: data.location_name || "",
          location_address: data.location_address || "",
          location_city: data.location_city || "",
          location_room: data.location_room || "",

          online_platform: data.online_platform || "",
          online_link: data.online_link || "",

          is_open: data.is_open,
          is_completed: data.is_completed,
        });

        // Simpan URL gambar lama
        const cardUrl = getImageUrl(data.card_image);
        const headerUrl = getImageUrl(data.header_image);

        setCardImageUrl(cardUrl);
        setHeaderImageUrl(headerUrl);

        setCardPreview(cardUrl);
        setHeaderPreview(headerUrl);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Terjadi kesalahan."
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchCompetition();
    }
  }, [id]);

  // Mengubah input form
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Memilih gambar baru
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

    // Supaya file yang sama bisa dipilih lagi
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

  // Menyimpan perubahan kompetisi
  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    // Validasi periode pendaftaran
    if (
      form.registration_start &&
      form.registration_end &&
      form.registration_end < form.registration_start
    ) {
      setError(
        "Akhir pendaftaran tidak boleh sebelum awal pendaftaran."
      );
      return;
    }

    // Validasi periode penyelenggaraan
    if (form.event_end < form.event_start) {
      setError(
        "Tanggal selesai acara tidak boleh sebelum tanggal mulai acara."
      );
      return;
    }

    // Validasi lokasi offline
    if (
      form.location_type === "offline" &&
      !form.location_name.trim()
    ) {
      setError("Nama tempat penyelenggaraan wajib diisi.");
      return;
    }

    // Validasi lokasi online
    if (
      form.location_type === "online" &&
      !form.online_platform.trim()
    ) {
      setError("Platform online wajib diisi.");
      return;
    }

    if (Number(form.quota) <= 0) {
      setError("Kuota harus lebih dari 0.");
      return;
    }

    const token = sessionStorage.getItem("adminToken");

    if (!token) {
      router.replace("/admin/login");
      return;
    }

    setSaving(true);

    try {
      const formData = new FormData();

      formData.append("name", form.name);
      formData.append("category", form.category);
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

      // Lokasi
      formData.append("location_type", form.location_type);

      formData.append("location_name", form.location_name);
      formData.append("location_address", form.location_address);
      formData.append("location_city", form.location_city);
      formData.append("location_room", form.location_room);

      // Informasi online
      formData.append("online_platform", form.online_platform);
      formData.append("online_link", form.online_link);

      // Status
      formData.append("is_open", String(form.is_open));
      formData.append("is_completed", String(form.is_completed));

      formData.append("registration_fee", form.registration_fee);
      formData.append("quota", String(Number(form.quota)));
      formData.append("description", form.description);

      // Hanya kirim gambar jika admin menggantinya
      if (cardImage) {
        formData.append("card_image", cardImage);
      }

      if (headerImage) {
        formData.append("header_image", headerImage);
      }

      const response = await fetch(
        `${API_URL}/api/competitions/${id}/`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Token ${token}`,
          },
          body: formData,
        }
      );

      const data = await response.json().catch(() => ({}));

      if (response.status === 401) {
        sessionStorage.clear();
        router.replace("/admin/login");
        return;
      }

      if (response.status === 403) {
        throw new Error(
          data.detail ||
          data.message ||
          "Akun kamu tidak memiliki izin untuk mengedit kompetisi ini."
        );
      }

      if (!response.ok) {
        throw new Error(
          data.detail ||
          data.message ||
          JSON.stringify(data) ||
          "Gagal memperbarui kompetisi."
        );
      }

      setSuccess("Kompetisi berhasil diperbarui!");

      setTimeout(() => {
        router.push(`/admin/dashboard/competitions/${id}`);
        router.refresh();
      }, 1000);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Terjadi kesalahan saat menyimpan."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-8 text-slate-600">
        Memuat data kompetisi...
      </div>
    );
  }

  if (error && !form.name) {
    return (
      <div className="p-8">
        <p className="mb-4 text-red-600">{error}</p>
        <Link
          href="/admin/dashboard/competitions"
          className="text-emerald-600 hover:underline"
        >
          Kembali ke daftar kompetisi
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8">
          <Link
            href={`/admin/dashboard/competitions/${id}`}
            className="text-sm font-medium text-emerald-600 hover:underline"
          >
            ← Kembali ke Detail Kompetisi
          </Link>

          <h1 className="mt-4 text-3xl font-bold text-slate-900">
            Edit Kompetisi
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Perbarui informasi dan gambar kompetisi di bawah ini.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"
        >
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
                alt="Card Image"
                className="h-40 w-40 rounded-xl border border-slate-200 object-cover"
              />
            ) : (
              <div className="flex h-40 w-40 items-center justify-center rounded-xl border border-dashed border-slate-300 text-sm text-slate-400">
                Belum ada gambar
              </div>
            )}

            <label className="inline-flex cursor-pointer rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
              {cardImage ? "Ganti Gambar Lagi" : "Ganti Gambar"}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleImageSelect(e, "card")}
              />
            </label>

            {cardImage && (
              <p className="text-xs text-emerald-600">
                Gambar baru siap disimpan.
              </p>
            )}
          </div>

          <div className="border-t border-slate-100" />

          {/* HEADER IMAGE */}
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-semibold text-slate-700">
                Header Image (3:1)
              </label>
              <p className="mt-1 text-sm text-slate-500">
                Gambar banner untuk halaman detail kompetisi.
              </p>
            </div>

            {headerPreview ? (
              <img
                src={headerPreview}
                alt="Header Image"
                className="aspect-[3/1] w-full max-w-xl rounded-xl border border-slate-200 object-cover"
              />
            ) : (
              <div className="flex aspect-[3/1] w-full max-w-xl items-center justify-center rounded-xl border border-dashed border-slate-300 text-sm text-slate-400">
                Belum ada gambar
              </div>
            )}

            <label className="inline-flex cursor-pointer rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
              {headerImage ? "Ganti Gambar Lagi" : "Ganti Gambar"}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleImageSelect(e, "header")}
              />
            </label>

            {headerImage && (
              <p className="text-xs text-emerald-600">
                Gambar baru siap disimpan.
              </p>
            )}
          </div>

          <div className="border-t border-slate-100" />

          {/* NAMA */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Nama Kompetisi
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className={fieldClass}
            />
          </div>

          {/* KATEGORI */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Kategori
            </label>
            <input
              type="text"
              name="category"
              value={form.category}
              onChange={handleChange}
              required
              className={fieldClass}
            />
          </div>

          {/* PERIODE PENDAFTARAN */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-800">
              Periode Pendaftaran
            </h3>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Pendaftaran Dibuka
                </label>

                <input
                  type="date"
                  name="registration_start"
                  value={form.registration_start}
                  onChange={handleChange}
                  className={fieldClass}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Pendaftaran Ditutup
                </label>

                <input
                  type="date"
                  name="registration_end"
                  value={form.registration_end}
                  onChange={handleChange}
                  className={fieldClass}
                />
              </div>
            </div>
          </div>

          {/* PERIODE PENYELENGGARAAN */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-800">
              Periode Penyelenggaraan
            </h3>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Tanggal Mulai Acara
                </label>

                <input
                  type="date"
                  name="event_start"
                  value={form.event_start}
                  onChange={handleChange}
                  required
                  className={fieldClass}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Tanggal Selesai Acara
                </label>

                <input
                  type="date"
                  name="event_end"
                  value={form.event_end}
                  onChange={handleChange}
                  required
                  className={fieldClass}
                />
              </div>
            </div>
          </div>

          {/* BIAYA DAN KUOTA */}
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Biaya Pendaftaran (Rp)
              </label>
              <input
                type="number"
                name="registration_fee"
                value={form.registration_fee}
                onChange={handleChange}
                min="0"
                required
                className={fieldClass}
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
                min="1"
                required
                className={fieldClass}
              />
            </div>
          </div>

          {/* DESKRIPSI */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Deskripsi
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={5}
              required
              className={fieldClass}
            />
          </div>


          {/* LOKASI KOMPETISI */}
          <div className="space-y-5">
            <div>
              <h3 className="text-lg font-bold text-slate-800">
                Lokasi Penyelenggaraan
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Tentukan apakah kompetisi diselenggarakan secara offline atau online.
              </p>
            </div>

            {/* JENIS LOKASI */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Jenis Penyelenggaraan
              </label>

              <select
                name="location_type"
                value={form.location_type}
                onChange={handleChange}
                className={fieldClass}
              >
                <option value="offline">Offline (Tatap Muka)</option>
                <option value="online">Online (Daring)</option>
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
                    className={fieldClass}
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
                    placeholder="Masukkan alamat lengkap lokasi acara"
                    className={fieldClass}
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
                    className={fieldClass}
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
                    className={fieldClass}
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
                    placeholder="Contoh: Zoom, Google Meet, Discord"
                    className={fieldClass}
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
                    className={fieldClass}
                  />
                </div>
              </div>
            )}
          </div>


          {/* STATUS */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Status Pendaftaran
            </label>
            <select
              name="is_open"
              value={String(form.is_open)}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  is_open: e.target.value === "true",
                }))
              }
              className={fieldClass}
            >
              <option value="true">Dibuka</option>
              <option value="false">Ditutup</option>
            </select>
          </div>

          {/* STATUS PENYELESAIAN */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Status Penyelenggaraan
            </label>

            <select
              name="is_completed"
              value={String(form.is_completed)}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  is_completed: e.target.value === "true",
                }))
              }
              className={fieldClass}
            >
              <option value="false">Belum Selesai</option>
              <option value="true">Sudah Selesai</option>
            </select>
          </div>

          {/* PESAN */}
          {error && (
            <div className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
              {error}
            </div>
          )}

          {success && (
            <div className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700">
              {success}
            </div>
          )}

          {/* TOMBOL */}
          <div className="flex flex-col gap-3 pt-4 sm:flex-row">
            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? "Menyimpan..." : "Simpan Perubahan"}
            </button>

            <Link
              href={`/admin/dashboard/competitions/${id}`}
              className="rounded-xl border border-slate-300 px-6 py-3 text-center font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              Batal
            </Link>
          </div>
        </form>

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
      </div>
    </div>
  );
}

export default function EditCompetitionPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-slate-600">
          Memuat halaman edit...
        </div>
      }
    >
      <EditCompetitionContent />
    </Suspense>
  );
}
