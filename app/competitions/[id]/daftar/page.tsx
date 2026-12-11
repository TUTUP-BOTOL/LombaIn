"use client";

import {
    useState,
    type FormEvent,
    type ChangeEvent,
} from "react";

import { useParams } from "next/navigation";
import Link from "next/link";

import Navbar from "@/components/Navbar";

import {
    saveRegistration,
    type Registration,
} from "@/lib/registrations";

import {
    events,
    getRegistrationStatus,
    formatDate,
    formatPrice,
} from "@/lib/events";

import {
    ArrowLeft,
    CalendarDays,
    CheckCircle2,
    UserRound,
    Users,
    Wallet,
    AlertCircle,
} from "lucide-react";

export default function FormPendaftaranPage() {
    const params = useParams();
    const id = params.id as string;

    const event = events.find(
        (item) => item.id === id
    );

    const [participantType, setParticipantType] =
        useState<"Individu" | "Tim">("Individu");


    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        phone: "",
        teamName: "",
        teamMembers: [""],
        agreement: false,
    });


    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);
    const [registrationId, setRegistrationId] = useState("");

    if (!event) {
        return (
            <main className="flex min-h-screen items-center justify-center p-5">
                <div className="glass-panel rounded-3xl p-8 text-center">
                    <h1 className="text-xl font-bold text-white">
                        Kompetisi tidak ditemukan
                    </h1>

                    <Link
                        href="/competitions"
                        className="mt-5 inline-block rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900"
                    >
                        Kembali ke Kompetisi
                    </Link>
                </div>
            </main>
        );
    }

    const registrationStatus = getRegistrationStatus(
        event.registrationOpen,
        event.registrationClose
    );

    const isRegistrationOpen =
        registrationStatus.color === "green";

    function handleChange(
        e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) {
        const { name, value, type } = e.target;

        if (type === "checkbox") {
            const target = e.target as HTMLInputElement;

            setFormData((previous) => ({
                ...previous,
                [name]: target.checked,
            }));

            return;
        }

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    }


    function handleMemberChange(index: number, value: string) {
        setFormData((previous) => ({
            ...previous,
            teamMembers: previous.teamMembers.map((member, i) =>
                i === index ? value : member
            ),
        }));
    }

    function addMember() {
        setFormData((previous) => ({
            ...previous,
            teamMembers: [...previous.teamMembers, ""],
        }));
    }

    function removeMember(index: number) {
        setFormData((previous) => ({
            ...previous,
            teamMembers: previous.teamMembers.filter(
                (_, i) => i !== index
            ),
        }));
    }



    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError("");

        if (!event) {
            setError("Kompetisi tidak ditemukan.");
            return;
        }

        if (!isRegistrationOpen) {
            setError("Pendaftaran kompetisi ini sedang tidak dibuka.");
            return;
        }

        // Validasi nama
        if (!formData.fullName.trim()) {
            setError(
                participantType === "Tim"
                    ? "Nama ketua tim wajib diisi."
                    : "Nama lengkap wajib diisi."
            );
            return;
        }

        // Validasi email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(formData.email.trim())) {
            setError("Format email tidak valid.");
            return;
        }

        // Validasi WhatsApp
        const phonePattern = /^[0-9+\-\s]{9,20}$/;

        if (!phonePattern.test(formData.phone.trim())) {
            setError("Nomor WhatsApp harus berisi 9–20 karakter.");
            return;
        }

        // Validasi nama tim
        if (
            participantType === "Tim" &&
            !formData.teamName.trim()
        ) {
            setError("Nama tim wajib diisi.");
            return;
        }

        // Validasi anggota tim
        const members = formData.teamMembers
            .map((member) => member.trim())
            .filter((member) => member !== "");

        if (participantType === "Tim" && members.length === 0) {
            setError("Minimal harus ada satu anggota tim.");
            return;
        }

        if (
            participantType === "Tim" &&
            members.length !== formData.teamMembers.length
        ) {
            setError("Lengkapi atau hapus kolom nama anggota yang kosong.");
            return;
        }

        if (!formData.agreement) {
            setError(
                "Silakan setujui syarat dan ketentuan terlebih dahulu."
            );
            return;
        }

        const registration: Registration = {
            id: `REG-${Date.now()}`,
            eventId: event.id,
            eventTitle: event.title,

            fullName: formData.fullName.trim(),
            email: formData.email.trim(),
            phone: formData.phone.trim(),

            participantType,

            teamName:
                participantType === "Tim"
                    ? formData.teamName.trim()
                    : "",

            teamMembers:
                participantType === "Tim"
                    ? members
                    : [],

            fee: event.fee,
            registrationDate: new Date().toISOString(),

            status: "Menunggu Verifikasi",
        };

        try {
            saveRegistration(registration);

            setRegistrationId(registration.id);
            setSuccess(true);
        } catch {
            setError(
                "Pendaftaran gagal disimpan. Periksa penyimpanan browser kamu."
            );
        }
    }

    // Tampilan sukses setelah pendaftaran
    if (success) {
        return (
            <main className="relative flex min-h-screen flex-col px-4 pb-28 pt-4 md:px-8 md:pb-12">

                <Navbar />

                <div className="mx-auto flex w-full max-w-xl flex-1 items-center justify-center">
                    <section className="glass-panel w-full rounded-[30px] p-7 text-center md:p-10">

                        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-emerald-300/30 bg-emerald-400/15">
                            <CheckCircle2
                                size={40}
                                className="text-emerald-200"
                            />
                        </div>

                        <h1 className="mt-6 text-2xl font-bold text-white md:text-3xl">
                            Pendaftaran Berhasil!
                        </h1>

                        <p className="mt-3 text-sm leading-7 text-white/60">
                            Pendaftaran kompetisi kamu telah tersimpan.
                            Silakan periksa riwayat pendaftaran untuk
                            melihat informasi selanjutnya.
                        </p>

                        <div className="mt-6 rounded-2xl border border-white/15 bg-white/10 p-4 text-left">
                            <p className="text-xs text-white/50">
                                Nomor Pendaftaran
                            </p>

                            <p className="mt-2 break-all font-semibold text-white">
                                {registrationId}
                            </p>

                            <div className="mt-4 border-t border-white/10 pt-4">
                                <p className="text-xs text-white/50">
                                    Kompetisi
                                </p>

                                <p className="mt-1 text-sm font-medium text-white">
                                    {event.title}
                                </p>
                            </div>

                            <div className="mt-4">
                                <p className="text-xs text-white/50">
                                    Status
                                </p>

                                <span className="mt-2 inline-block rounded-full border border-amber-300/30 bg-amber-400/15 px-3 py-1 text-xs text-amber-200">
                                    Menunggu Verifikasi
                                </span>
                            </div>
                        </div>

                        <Link
                            href="/riwayat-pendaftaran"
                            className="mt-7 flex w-full items-center justify-center rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-900 transition hover:scale-[1.02] hover:bg-slate-200"
                        >
                            Lihat Riwayat Pendaftaran
                        </Link>

                        <Link
                            href="/competitions"
                            className="mt-4 inline-block text-sm text-white/60 transition hover:text-white"
                        >
                            Kembali ke Kompetisi
                        </Link>

                    </section>
                </div>
            </main>
        );
    }

    return (
        <main className="relative min-h-screen overflow-hidden px-4 pb-28 pt-4 md:px-8 md:pb-12">

            {/* Background */}
            <div className="pointer-events-none fixed inset-0 -z-10">
                <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-slate-400/20 blur-[150px]" />
                <div className="absolute -right-40 top-40 h-[500px] w-[500px] rounded-full bg-indigo-400/10 blur-[150px]" />
            </div>

            <Navbar />

            <div className="mx-auto mt-8 max-w-[1200px]">

                {/* Back Button */}
                <Link
                    href={`/competitions/${event.id}`}
                    className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2.5 text-sm text-white/70 transition hover:bg-white/20 hover:text-white"
                >
                    <ArrowLeft size={16} />
                    Kembali ke Detail Kompetisi
                </Link>

                {/* Page Heading */}
                <div className="mb-8">
                    <p className="mb-2 text-xs uppercase tracking-[3px] text-white/40">
                        Registration Form
                    </p>

                    <h1 className="text-3xl font-bold text-white md:text-4xl">
                        Formulir Pendaftaran
                    </h1>

                    <p className="mt-3 text-sm text-white/60">
                        Lengkapi informasi berikut untuk mendaftar kompetisi.
                    </p>
                </div>

                <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">

                    {/* Registration Form */}
                    <form
                        onSubmit={handleSubmit}
                        className="space-y-6 lg:col-span-2"
                    >

                        {/* Participant Type */}
                        <section className="glass-panel rounded-3xl p-5 md:p-8">

                            <div className="mb-6 flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                                    <Users className="text-white" size={21} />
                                </div>

                                <div>
                                    <h2 className="font-semibold text-white">
                                        Jenis Peserta
                                    </h2>

                                    <p className="text-xs text-white/50">
                                        Pilih format keikutsertaan.
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">

                                <button
                                    type="button"
                                    onClick={() => setParticipantType("Individu")}
                                    className={`rounded-2xl border p-4 text-left transition-all duration-300 ${participantType === "Individu"
                                        ? "border-white/50 bg-white/20"
                                        : "border-white/15 bg-white/5 hover:bg-white/10"
                                        }`}
                                >
                                    <UserRound size={22} className="text-white" />

                                    <p className="mt-3 text-sm font-semibold text-white">
                                        Individu
                                    </p>

                                    <p className="mt-1 text-xs text-white/50">
                                        Mendaftar sendiri.
                                    </p>
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setParticipantType("Tim")}
                                    className={`rounded-2xl border p-4 text-left transition-all duration-300 ${participantType === "Tim"
                                        ? "border-white/50 bg-white/20"
                                        : "border-white/15 bg-white/5 hover:bg-white/10"
                                        }`}
                                >
                                    <Users size={22} className="text-white" />

                                    <p className="mt-3 text-sm font-semibold text-white">
                                        Tim
                                    </p>

                                    <p className="mt-1 text-xs text-white/50">
                                        Mendaftar bersama tim.
                                    </p>
                                </button>

                            </div>

                            {/* Team Name */}

                            {participantType === "Tim" && (
                                <div className="mt-6 space-y-6">

                                    {/* Nama Tim */}
                                    <div>
                                        <label className="mb-2 block text-sm text-white/75">
                                            Nama Tim *
                                        </label>

                                        <input
                                            type="text"
                                            name="teamName"
                                            value={formData.teamName}
                                            onChange={handleChange}
                                            placeholder="Masukkan nama tim"
                                            required
                                            maxLength={100}
                                            className="form-input"
                                        />
                                    </div>

                                    {/* Daftar Anggota */}
                                    <div className="border-t border-white/10 pt-6">

                                        <div className="mb-4">
                                            <h3 className="font-semibold text-white">
                                                Daftar Anggota Tim
                                            </h3>

                                            <p className="mt-1 text-xs text-white/50">
                                                Masukkan nama anggota selain ketua tim.
                                            </p>
                                        </div>

                                        <div className="space-y-4">

                                            {formData.teamMembers.map((member, index) => (
                                                <div
                                                    key={index}
                                                    className="flex items-center gap-3"
                                                >
                                                    <div className="flex-1">

                                                        <label className="mb-2 block text-sm text-white/75">
                                                            Nama Anggota {index + 1} *
                                                        </label>

                                                        <input
                                                            type="text"
                                                            value={member}
                                                            onChange={(e) =>
                                                                handleMemberChange(
                                                                    index,
                                                                    e.target.value
                                                                )
                                                            }
                                                            placeholder={`Nama anggota ${index + 1}`}
                                                            maxLength={100}
                                                            required
                                                            className="form-input"
                                                        />

                                                    </div>

                                                    {formData.teamMembers.length > 1 && (
                                                        <button
                                                            type="button"
                                                            onClick={() => removeMember(index)}
                                                            className="mt-7 rounded-xl border border-red-300/20 bg-red-400/10 px-4 py-3 text-sm text-red-200 transition hover:bg-red-400/20"
                                                        >
                                                            Hapus
                                                        </button>
                                                    )}
                                                </div>
                                            ))}

                                        </div>

                                        <button
                                            type="button"
                                            onClick={addMember}
                                            className="mt-5 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/20"
                                        >
                                            + Tambah Anggota
                                        </button>

                                    </div>
                                </div>
                            )}

                        </section>

                        {/* Personal Information */}
                        <section className="glass-panel rounded-3xl p-5 md:p-8">

                            <div className="mb-6 flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                                    <UserRound className="text-white" size={21} />
                                </div>

                                <div>
                                    <h2 className="font-semibold text-white">
                                        Data Peserta
                                    </h2>

                                    <p className="text-xs text-white/50">
                                        Masukkan informasi diri kamu.
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                                {/* Full Name */}
                                <div className="md:col-span-2">
                                    <label className="mb-2 block text-sm text-white/75">
                                        {participantType === "Tim"
                                            ? "Nama Ketua Tim *"
                                            : "Nama Lengkap *"}
                                    </label>

                                    <input
                                        type="text"
                                        name="fullName"
                                        value={formData.fullName}
                                        onChange={handleChange}
                                        placeholder="Masukkan nama lengkap"
                                        required
                                        maxLength={100}
                                        autoComplete="name"
                                        className="form-input"
                                    />
                                </div>

                                {/* Email */}
                                <div>
                                    <label className="mb-2 block text-sm text-white/75">
                                        Email *
                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="nama@email.com"
                                        required
                                        maxLength={254}
                                        autoComplete="email"
                                        className="form-input"
                                    />
                                </div>

                                {/* Phone */}
                                <div>
                                    <label className="mb-2 block text-sm text-white/75">
                                        Nomor WhatsApp *
                                    </label>

                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="08xxxxxxxxxx"
                                        required
                                        maxLength={20}
                                        autoComplete="tel"
                                        className="form-input"
                                    />
                                </div>

                                {/* Institution */}
                                <div>
                                    <label className="mb-2 block text-sm text-white/75">
                                        Email *
                                    </label>

                                    <input
                                        type="text"
                                        name="institution"
                                        onChange={handleChange}
                                        placeholder="nama@email.com"
                                        required
                                        maxLength={150}
                                        autoComplete="organization"
                                        className="form-input"
                                    />
                                </div>

                                {/* Study Program */}
                                <div>
                                    <label className="mb-2 block text-sm text-white/75">
                                        Program Studi *
                                    </label>

                                    <input
                                        type="text"
                                        name="studyProgram"
                                        onChange={handleChange}
                                        placeholder="Contoh: Teknik Informatika"
                                        required
                                        maxLength={100}
                                        className="form-input"
                                    />
                                </div>

                            </div>
                        </section>

                        {/* Agreement */}
                        <section className="glass-panel rounded-3xl p-5 md:p-8">

                            <label className="flex cursor-pointer items-start gap-3">
                                <input
                                    type="checkbox"
                                    name="agreement"
                                    checked={formData.agreement}
                                    onChange={handleChange}
                                    className="mt-1 h-4 w-4 accent-white"
                                />

                                <span className="text-sm leading-6 text-white/65">
                                    Saya menyatakan bahwa informasi yang saya
                                    berikan sudah benar dan bersedia mengikuti
                                    syarat serta ketentuan yang ditetapkan
                                    penyelenggara kompetisi.
                                </span>
                            </label>

                        </section>

                        {/* Error Message */}
                        {error && (
                            <div
                                role="alert"
                                className="flex items-start gap-3 rounded-2xl border border-red-300/30 bg-red-400/10 p-4 text-sm text-red-200"
                            >
                                <AlertCircle size={18} className="shrink-0" />
                                {error}
                            </div>
                        )}

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={!isRegistrationOpen}
                            className="w-full rounded-full bg-white px-6 py-4 text-sm font-semibold text-slate-900 shadow-xl transition duration-300 hover:scale-[1.01] hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Kirim Pendaftaran
                        </button>

                    </form>

                    {/* Event Summary */}
                    <aside className="space-y-5 lg:sticky lg:top-6">

                        <section className="glass-panel overflow-hidden rounded-3xl">

                            <div
                                className="h-48 bg-cover bg-center"
                                style={{
                                    backgroundImage: `url('${event.image}')`,
                                }}
                            />

                            <div className="p-5">

                                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs text-white/70">
                                    {event.category}
                                </span>

                                <h2 className="mt-4 text-lg font-semibold text-white">
                                    {event.title}
                                </h2>

                                <p className="mt-2 text-xs text-white/50">
                                    {event.organizer}
                                </p>

                                <div className="mt-5 space-y-4 border-t border-white/15 pt-5">

                                    <div className="flex items-center gap-3">
                                        <CalendarDays size={18} className="text-white/60" />

                                        <div>
                                            <p className="text-xs text-white/50">
                                                Tutup Pendaftaran
                                            </p>

                                            <p className="text-sm text-white">
                                                {formatDate(event.registrationClose)}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <Wallet size={18} className="text-white/60" />

                                        <div>
                                            <p className="text-xs text-white/50">
                                                Biaya Pendaftaran
                                            </p>

                                            <p className="text-sm font-semibold text-white">
                                                {formatPrice(event.fee)}
                                            </p>
                                        </div>
                                    </div>

                                </div>

                            </div>
                        </section>

                        {!isRegistrationOpen && (
                            <div className="rounded-2xl border border-amber-300/30 bg-amber-400/10 p-4 text-sm text-amber-200">
                                Pendaftaran kompetisi ini belum dapat dilakukan
                                karena masa pendaftaran tidak sedang dibuka.
                            </div>
                        )}

                    </aside>

                </div>
            </div>
        </main>
    );
}
