
export interface Registration {
    id: string;
    eventId: string;
    eventTitle: string;

    // Data peserta utama / ketua tim
    fullName: string;
    email: string;
    phone: string;

    // Data tambahan
    institution?: string;
    studyProgram?: string;

    participantType: "Individu" | "Tim";
    teamName: string;

    // Daftar anggota, tidak termasuk ketua tim
    teamMembers: string[];

    fee: number;
    registrationDate: string;

    status: "Menunggu Verifikasi" | "Diterima" | "Ditolak";
}

const STORAGE_KEY = "daftarin_registrations";

// Mengambil semua data pendaftaran
export function getRegistrations(): Registration[] {
    if (typeof window === "undefined") {
        return [];
    }

    try {
        const data = localStorage.getItem(STORAGE_KEY);

        return data ? JSON.parse(data) : [];
    } catch {
        return [];
    }
}

// Menyimpan pendaftaran baru
export function saveRegistration(
    registration: Registration
): void {
    const registrations = getRegistrations();

    registrations.unshift(registration);

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(registrations)
    );
}

// Mencari pendaftaran berdasarkan ID
export function getRegistrationById(
    id: string
): Registration | undefined {
    return getRegistrations().find(
        (registration) => registration.id === id
    );
}
